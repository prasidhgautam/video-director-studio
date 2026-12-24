const fx=require('../studio/presets'),C=require('../studio/node_modules/@napi-rs/canvas'),assert=require('node:assert/strict'),crypto=require('node:crypto'),fs=require('node:fs')
const {execFileSync:exec}=require('node:child_process')
const canvas=C.createCanvas(240,320),ctx=canvas.getContext('2d'),hashes=new Map()
const job=fs.mkdtempSync('checks/presets-'),scenes=[]
assert.deepEqual(Object.values(fx.categories).map(l=>l.length),[20,25,20,25,15,20,15,15,15,10,15,15,15])
for(const a of fx.catalog){
 const c={start:scenes.length,end:scenes.length+1,text:'Change your mind',y:71,on:scenes.length,off:scenes.length+1,fx:{[a.slot]:a.id},ok:true}
 assert(fx.valid(c))
 const hash=crypto.createHash('sha256')
 for(const time of [.065,.18,.29,.45,.77,.9]){
 fx.draw(ctx,null,c,c.start+time)
 hash.update(canvas.data())
 }
 const key=hash.digest('hex')
 if(hashes.has(key))throw Error(a.id+' duplicate of '+hashes.get(key))
 hashes.set(key,a.id);scenes.push(c)
}
console.log(hashes.size,'distinct multi-frame signatures')
assert(!fx.valid({fx:{caption:'captions'}}))
const plan={width:240,height:320,scenes,approved:true}
fs.writeFileSync(job+'/approved.json',JSON.stringify(plan))
exec('ffmpeg',['-v','error','-f','lavfi','-i','testsrc2=size=240x320:rate=30:duration=225','-c:v','libx264','-preset','ultrafast',job+'/source.mp4'])
exec(process.execPath,['studio/render.cjs',job,job+'/source.mp4',job],{stdio:'inherit'})
const frames=exec('ffprobe',['-v','error','-count_frames','-select_streams','v','-show_entries','stream=nb_read_frames','-of','csv=p=0',job+'/picture.mp4'])
assert.equal(+frames,6750)
console.log(job,Number(frames),'frames decoded')
