const fs=require('node:fs'),assert=require('node:assert/strict'),{execFileSync:exec}=require('node:child_process')
const {list,groups}=require('../studio/skills'),engine=require('../studio/run'),fx=require('../studio/presets'),svc=require('../studio/services.cjs')
const C=require('../studio/node_modules/@napi-rs/canvas'),canvas=C.createCanvas(180,320),ctx=canvas.getContext('2d')
const folder=fs.mkdtempSync('checks/skills-')
const src={start:0,end:9,text:'Flight',on:0,off:9,note:'',zoom:false,ok:false,y:72,sound:'aud',fx:{}}
const p={scenes:[src],assets:[{id:'aud',type:'audio',wave:[.08,.31,.22,.01,.58],beats:[1,3,7],cleared:true},{id:'one',type:'image',cleared:true},{id:'two',type:'image',cleared:true},{id:'vid',type:'video',cleared:true}],words:[{s:2,w:'flight'},{s:5,w:'ridge'}],mode:'free',analysis:{colors:['#002244','#f0fa00'],movement:'horizontal'},cuts:[2.5,6],duration:9,length:9,width:180,height:320}
assert.equal(list.length,73)
assert.equal(new Set(list.map(a=>a.id)).size,73)
const results={},visual=[]
for(const a of list){
 const r=engine.run(a.id,a.example,p)
 results[a.id]=r
 assert.equal(r.plan.name,a.title)
 if(r.lab){assert.equal(a.category,'3D lab');continue}
 assert(r.file.content)
 if(r.file.ext==='json')JSON.parse(r.file.content)
 else if(r.file.ext==='html')assert.match(r.file.content,/<!doctype html>/)
 const scenes=r.parts||[{...src,...r.patch}]
 assert.equal(scenes[0].start,0);assert.equal(scenes.at(-1).end,9)
 for(const [i,c] of scenes.entries()){
  if(i)assert.equal(c.start,scenes[i-1].end)
  assert(c.end>c.start&&c.ok===false)
  svc.validate(c,p)
  for(const t of [.05,.54,.98])fx.draw(ctx,null,c,c.start+(c.end-c.start)*t,c.art||a.id==='product-demo-video'?C.createCanvas(20,20):null)
 }
 if(scenes[0].graphic||Object.keys(scenes[0].fx).length)visual.push(scenes[0])
}
assert.deepEqual(results['reverse-any-video'].parts.map(s=>s.start),[0,2.5,6])
assert.equal(results['motion-pricing'].plan.total,462)
assert.equal(engine.run('color-motion','#000000,#ffffff',p).plan.contrast,21)
assert.deepEqual(results['beat-sync-editing'].parts.map(c=>c.soundOffset),[0,1,3,7])
assert.equal(results['talking-head-b-roll'].parts[1].broll,'vid')
assert.equal(results['60fps-animation'].patch.highRate,true)
assert.throws(()=>engine.run('chart-animation','oops',p))
assert.throws(()=>engine.run('map-animation','91,0,0,0',p))
assert.throws(()=>engine.run('not-a-skill','',p))
assert.equal(new Set(Array.from({length:8},(_,i)=>JSON.stringify(engine.run('hop-studio-motion','One\nTwo',p,0,i).parts[0].fx))).size,8)
const checkScenes=visual.map((s,i)=>({...s,art:null,sound:null,broll:null,start:i*.25,end:(i+1)*.25,on:i*.25,off:(i+1)*.25,highRate:true}))
fs.writeFileSync(folder+'/approved.json',JSON.stringify({width:180,height:320,scenes:checkScenes}))
exec('ffmpeg',['-v','error','-f','lavfi','-i','testsrc2=size=180x320:rate=60:duration='+visual.length/4,'-c:v','libx264',folder+'/source.mp4'])
exec(process.execPath,['studio/render.cjs',folder,folder+'/source.mp4',folder],{stdio:'inherit'})
const frames=JSON.parse(exec('ffprobe',['-v','error','-show_streams','-of','json',folder+'/picture.mp4'])).streams[0]
assert.equal(frames.r_frame_rate,'60/1');assert.equal(+frames.nb_frames,visual.length*15)
exec('ffmpeg',['-v','error','-xerror','-i',folder+'/picture.mp4','-f','null','-'])
console.log('PASS',list.length,'skill requests,',visual.length,'visual recipes,',frames.nb_frames,'frames at 60 fps')
