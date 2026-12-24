const {spawn,execFileSync}=require('node:child_process')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const {once}=require('node:events')
async function test(){
 const port=process.env.TEST_PORT||'47391'
 const origin='http://127.0.0.1:'+port
 const server=spawn(process.execPath,['studio/server.cjs'],{env:{...process.env,STUDIO_TEST:'1',STUDIO_PORT:port,OPENAI_API_KEY:'',ELEVENLABS_API_KEY:''},stdio:['ignore','pipe','inherit']})
 const timeout=setTimeout(()=>server.kill(),120000)
 try {
  const start=await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('Server failed to start')})])
  assert(String(start[0]).includes(origin))
  async function post(path,data={},expected=200){
   const res=await fetch(origin+'/'+path,{method:'POST',headers:{'X-Studio':'1'},body:Buffer.isBuffer(data)?data:JSON.stringify(data)})
   const result=await res.json()
   assert.equal(res.status,expected,JSON.stringify(result))
   return result
  }
  const get=async path=>(await fetch(origin+'/'+path)).json()
  assert((await (await fetch(origin)).text()).includes('Try First Light'))
  const {id}=await post('demo')
  const demo=await get(id+'/state')
  assert.equal(demo.mode,'free')
  assert(!demo.approved&&demo.scenes.every(c=>!c.ok))
  assert.deepEqual(demo.cuts,[2.5,6])
  assert.equal(demo.scenes[2].fx.camera,'camera-11')
  await post(id+'/render',demo,400)
  await post(id+'/transcribe',{revision:1,provider:'scribe',scene:0,consent:'send-scene-audio'},400)
  const report=await get(id+'/rights');assert.equal(report.availablePresets,225);assert(!('library' in report))
  assert.equal((await get(id+'/timeline')).tracks.children[0].children.length,3)
  // Exercise approval and export only on a separate synthetic test project.
  const k=(await post('new')).id+'/'
  const video=execFileSync('ffmpeg',['-v','error','-f','lavfi','-i','testsrc2=size=160x240:rate=30:duration=2','-c:v','libx264','-movflags','frag_keyframe+empty_moov','-f','mp4','-'])
  await post(k+'raw',video)
  let p=await post(k+'prepare',{name:'Release test'})
  p.scenes=[1,0].map(n=>({start:n,end:n+1,on:n,off:n+1,ok:true,zoom:false,text:'Test',note:'',y:70,fx:{caption:'caption-20'}}))
  const workbench=require('../studio/run')
  const result=workbench.run('chart-animation','A,1,4\nB,3,2',p,0)
  Object.assign(p.scenes[0],result.patch,{lastSkill:'chart-animation',highRate:true})
  await post(k+'save',{...p,scenes:[{...p.scenes[0],lastSkill:'external-script'}]},400)
  p=await post(k+'save',p)
  const report2=await get(k+'rights')
  assert.equal(report2.fps,60)
  assert.equal(report2.skills[0],'chart-animation')
  await post(k+'approve',p,400)
  p=await post(k+'approve',{...p,rights:true})
  p=await post(k+'render',p)
  assert(p.output)
  assert((await fetch(origin+'/'+k+'output')).ok)
  p=await post(k+'save',p)
  assert(!p.approved&&!p.output)
  console.log('PASS demo, free gate, rights, OTIO, consent, reordered export and invalidation')
 }finally{clearTimeout(timeout);server.kill()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
