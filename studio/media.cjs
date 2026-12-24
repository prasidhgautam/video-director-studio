const fs=require('node:fs'),{pipeline}=require('node:stream/promises'),{execFile}=require('node:child_process')
const {py}=require('./services.cjs')
async function add(req,d,p,cmd,uid){
 const type=req.headers['x-kind'],id=uid(),file=d+'/media/'+id
 if(!['image','audio','pdf','video'].includes(type)||req.headers['x-rights']!=='cleared'||!(Number(req.headers['content-length'])<=100e6))throw Error('Use a rights-cleared file under 100 MB.')
 const name=decodeURIComponent(req.headers['x-name']||'Asset').slice(0,120)
 await pipeline(req,fs.createWriteStream(file,{flags:'wx'}))
 const args=['-v','error','-protocol_whitelist','file','-format_whitelist','png_pipe,jpeg_pipe,webp_pipe,mp3,wav,aac,mov,flac,matroska,webm,ogg','-i',file]
 if(type==='video')await cmd('ffmpeg',...args,'-an','-vf','scale=trunc(iw/2)*2:trunc(ih/2)*2,setsar=1','-c:v','libx264','-pix_fmt','yuv420p','-crf','16',file+'.mp4')
 else if(type==='audio')await cmd('ffmpeg',...args,'-vn','-t','1800','-c:a','aac',file+'.m4a')
 else if(type==='pdf')await cmd(py,'-c','import sys,pypdfium2 as pdf; p=pdf.PdfDocument(sys.argv[1])[0];p.render(scale=min(3,2048/max(p.get_size()))).to_pil().save(sys.argv[1]+".png")',file)
 else await cmd('ffmpeg',...args,'-vf','scale=2048:2048:force_original_aspect_ratio=decrease','-frames:v','1',file+'.png')
 const item={id,name,type:type==='pdf'?'image':type,cleared:true}
 if(type==='audio')Object.assign(item,JSON.parse(await cmd(py,'studio/beats.py',file+'.m4a')))
 ;(p.assets??=[]).push(item)
 return item
}
function timeline(p,d){
 return new Promise((resolve,reject)=>{
 const proc=execFile(py,['studio/timeline.py',require('node:url').pathToFileURL(d+'/media/raw').href],{maxBuffer:16e6},(err,out)=>err?reject(err):resolve(JSON.parse(out)))
 proc.stdin.end(JSON.stringify(p))
 })
}
async function mix(job,p,d,cmd){
 const video=job+'/picture.mp4',out=job+'/final.mp4',args=[],parts=[],inputs=[]
 let pos=0
 for(const c of p.scenes){
 if(c.sound){
 args.push('-i',d+'/media/'+c.sound+'.m4a')
 const i=inputs.length+1
 parts.push('['+i+':a]atrim=start='+(c.soundOffset||0)+':duration='+(c.end-c.start)+',asetpts=PTS-STARTPTS,volume='+(c.volume??.5)+',adelay='+Math.round(pos*1000)+':all=1[a'+i+']')
 inputs.push('[a'+i+']')
 }
 pos+=c.end-c.start
 }
 if(!inputs.length)fs.renameSync(video,out)
 else{
 const hasAudio=(await cmd('ffprobe','-v','error','-select_streams','a','-show_entries','stream=index','-of','csv=p=0',video)).trim()
 parts.push((hasAudio?'[0:a]':'')+inputs.join('')+'amix=inputs='+(inputs.length+Number(!!hasAudio))+':normalize=0,alimiter=limit=0.95:level=0:latency=1,apad,atrim=duration='+pos+'[mix]')
 await cmd('ffmpeg','-v','error','-i',video,...args,'-filter_complex',parts.join(';'),'-map','0:v','-map','[mix]','-c:v','copy','-c:a','aac','-movflags','+faststart',out)
 }
 await cmd('ffmpeg','-v','error','-xerror','-i',out,'-f','null','-')
 const probe=JSON.parse(await cmd('ffprobe','-v','error','-show_streams','-show_format','-of','json',out))
 const stream=probe.streams.find(x=>x.codec_type==='video')
 if(stream.width!==p.width*(p.scale||1)||stream.height!==p.height*(p.scale||1)||Math.abs(probe.format.duration-pos)>.15+.04*p.scenes.length)throw Error('Output duration or dimensions failed verification.')
}
module.exports={add,timeline,mix}
// Replace only the picture, leaving dialogue and the approved scene timings intact.
module.exports.broll=async function(job,source,p,d,cmd){
 const args=[],graph=[]
 let t=0,k=0
 for(const c of p.scenes){
 const duration=c.end-c.start
 if(c.broll){
 args.push('-i',d+'/media/'+c.broll+'.mp4')
 graph.push('['+(k+1)+':v]scale='+p.width+':'+p.height+':force_original_aspect_ratio=increase,crop='+p.width+':'+p.height+',setsar=1,tpad=stop_mode=clone:stop_duration='+duration+',trim=duration='+duration+',setpts=PTS-STARTPTS+'+t+'/TB[b'+k+']')
 graph.push((k?'[v'+k+']':'[0:v]')+'[b'+k+']overlay=eof_action=pass:enable=\'gte(t,'+t+')*lt(t,'+(t+duration)+')\'[v'+(k+1)+']')
 k++
 }
 t+=duration
 }
 if(!k)return source
 const out=job+'/broll.mp4'
 await cmd('ffmpeg','-v','error','-i',source,...args,'-filter_complex',graph.join(';'),'-map','[v'+k+']','-map','0:a?','-c:v','libx264','-crf','16','-c:a','copy',out)
 return out
}
