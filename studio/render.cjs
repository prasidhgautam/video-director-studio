// Isolate native Canvas and stream bounded raw frames between decoder and encoder.
const {createCanvas,ImageData,loadImage}=require('@napi-rs/canvas')
const {spawn}=require('node:child_process'),fs=require('node:fs'),{once}=require('node:events')
const FX=require('./presets')
async function render(){
 const [job,source,media]=process.argv.slice(2)
 const p=JSON.parse(fs.readFileSync(job+'/approved.json'))
 const {width:w,height:h}=p, scale=p.scale===2?2:1,canvas=createCanvas(w*scale,h*scale),ctx=canvas.getContext('2d')
 const src=createCanvas(w,h),sc=src.getContext('2d')
 const images=new Map()
 for(const c of p.scenes)if(c.art&&!images.has(c.art))images.set(c.art,await loadImage(media+'/'+c.art+'.png'))
 const fps=p.scenes.some(c=>c.highRate)?60:30, rate=['-f','rawvideo','-pix_fmt','rgba'],frame=Buffer.alloc(w*h*4)
 const processes=[]
 function pipe(args){
 const proc=spawn('ffmpeg',['-nostdin','-v','error',...args],{stdio:['pipe','pipe','inherit']})
 processes.push(proc);proc.done=once(proc,'close');return proc
 }
 const dec=pipe(['-i',source,'-vf','fps='+fps,'-an',...rate,'-'])
 const enc=pipe([...rate,'-s',w*scale+'x'+h*scale,'-r',fps,'-i','-','-i',source,'-map','0:v','-map','1:a?','-c:a','copy','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart',job+'/picture.mp4'])
 enc.stdin.on('error',()=>dec.kill())
 let used=0,n=0,k=0,start=0
 try{
 for await(const chunk of dec.stdout){
 let pos=0
 while(pos<chunk.length){
 const len=Math.min(chunk.length-pos,frame.length-used)
 chunk.copy(frame,used,pos,pos+len);pos+=len;used+=len
 if(used!==frame.length)continue
 used=0
 let c=p.scenes[k],t=n++/fps
 while(k+1<p.scenes.length&&t>=start+c.end-c.start-1e-7){start+=c.end-c.start;c=p.scenes[++k]}
 sc.putImageData(new ImageData(new Uint8ClampedArray(frame.buffer,frame.byteOffset,frame.length),w,h),0,0)
 FX.draw(ctx,src,c,t-start+c.start,images.get(c.art))
 if(!enc.stdin.write(Buffer.from(canvas.data())))await once(enc.stdin,'drain')
 }}
 enc.stdin.end()
 if((await dec.done)[0]!==0||(await enc.done)[0]!==0||used||!n)throw Error('Failed to encode frames')
 }finally{for(const proc of processes)if(proc.exitCode==null)proc.kill()}
}
render().catch(e=>{console.error(e);process.exitCode=1})
