const services=require('./services.cjs'),assets=require('./media.cjs')
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),{execFile,spawn}=require('node:child_process'),{pipeline}=require('node:stream/promises')
const run=require('node:util').promisify(execFile), root=path.resolve(__dirname,'..'), base=path.join(root,process.env.STUDIO_TEST==='1'?'checks/studio-test':'projects/local/studio')
process.chdir(root)
fs.mkdirSync(base,{recursive:true})
const port=Number(process.env.STUDIO_PORT||47273),host='127.0.0.1:'+port,origin='http://'+host
const uid=()=>crypto.randomBytes(12).toString('hex'),busy=new Set()
const fail=m=>{throw Error(m)}, read=f=>JSON.parse(fs.readFileSync(f)), save=(f,o)=>{fs.writeFileSync(f+'.tmp',JSON.stringify(o,null,2));fs.renameSync(f+'.tmp',f)}
const cmd=async(bin,...args)=>(await run(bin,args.map(String),{maxBuffer:16e6})).stdout
function media(req,res,f,type){
 const size=fs.statSync(f).size,m=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'')
 const start=m?+m[1]:0,end=m&&m[2]?Math.min(size-1,+m[2]):size-1
 if(start>end){res.writeHead(416);res.end();return}
 res.writeHead(m?206:200,{'Content-Type':type,'Accept-Ranges':'bytes','Content-Length':end-start+1,...(m?{'Content-Range':'bytes '+start+'-'+end+'/'+size}:{})})
 const stream=fs.createReadStream(f,{start,end});res.on('close',()=>stream.destroy());stream.on('error',()=>res.destroy());stream.pipe(res)
}
async function upload(req,d,key){
 const len=Number(req.headers['content-length'])
 if(!(len>0&&len<fs.statfsSync(d).bavail*fs.statfsSync(d).bsize-200e6))fail('Empty file or insufficient free space.')
 const f=d+'/media/'+key
 await pipeline(req,fs.createWriteStream(f,{flags:'wx'}))
 const probe=JSON.parse(await cmd('ffprobe','-v','error','-protocol_whitelist','file','-format_whitelist','mov,matroska,webm,avi','-show_streams','-of','json',f))
 if(!probe.streams.some(x=>x.codec_type==='video'))fail('Select a video file.')
}
async function prepare(d,opts){
 const ref=fs.existsSync(d+'/media/reference')
 const raw=d+'/review'
 if(!fs.existsSync(raw+'/plan.json')){
 const folder=d+'/prep-'+uid()
 await cmd('./director','prepare',d+'/media/raw',folder,'--brief',String(opts.name).slice(0,100)+' reel with captions',...(opts.speech?['--transcribe']:[]))
 fs.renameSync(folder,raw)
 }
 const plan=read(raw+'/plan.json'),duration=plan.duration
 let cuts=[],length=0
 if(ref){
 const file=d+'/reference.mp4'
 await cmd('ffmpeg','-nostdin','-v','error','-y','-i',d+'/media/reference','-vf','scale=720:720:force_original_aspect_ratio=decrease:force_divisible_by=2,setsar=1','-an','-c:v','libx264','-pix_fmt','yuv420p','-preset','veryfast','-movflags','+faststart',file)
 length=Number(await cmd('ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',file))
 const {stderr}=await run('ffmpeg',['-hide_banner','-i',file,'-vf',"scale=160:-2,select='gt(scene,0.32)',showinfo",'-an','-f','null','-'],{maxBuffer:12e6})
 for(const m of stderr.matchAll(/pts_time:([\d.]+)/g))if(+m[1]-(cuts.at(-1)||0)>.4&&length- +m[1]>.4)cuts.push(+m[1])
 }
 let times=[0]
 const cues=plan.cues.filter(c=>c.text)
 if(opts.pace&&cuts.length){
 for(const t of cuts)if(t*duration/length-times.at(-1)>.35&&duration-t*duration/length>.35)times.push(t*duration/length)
 }else if(cues.length>1){
 for(const c of cues.slice(1))if(c.start-times.at(-1)>.25&&duration-c.start>.25)times.push(c.start)
 }else for(let i=1,n=Math.ceil(duration/5.05);i<n;i++)times.push(duration*i/n)
 times.push(duration)
 const words=fs.existsSync(raw+'/transcripts/words.json')?read(raw+'/transcripts/words.json'):[]
 const scenes=times.slice(0,-1).map((t,i)=>{
 const end=times[i+1],ws=words.filter(w=>w.s>=t&&w.s<end)
 return {start:t,end,text:ws.map(w=>w.w).join(' '),zoom:false,y:72,note:'',ok:false,on:ws[0]?.s??t,off:Math.min(end,ws.at(-1)?.e??end)}
 })
 const analysis=ref?JSON.parse(await cmd(services.py,'studio/analyze.py',d+'/reference.mp4')):null
 return {engine:2,words,analysis,assets:[],mode:opts.mode==='paid'?'paid':'free',rights:opts.rights===true?'User confirmed':'Unconfirmed',name:String(opts.name||'Untitled edit').slice(0,100),duration,width:plan.width,height:plan.height,length,cuts,scenes,revision:1,approved:false,output:null}
}
function validate(s,duration,p){
 if(!Array.isArray(s)||!s.length)fail('Add at least one scene.')
 for(const c of s){
 services.validate(c,p)
 if(![c.start,c.end,c.y,c.on,c.off].every(Number.isFinite)||c.start<0||c.end>duration+.001||c.end-c.start<.04||c.y<10||c.y>90||c.on<c.start||c.off>c.end||c.on>=c.off||typeof c.zoom!=='boolean'||typeof c.ok!=='boolean'||typeof c.text!=='string'||typeof c.note!=='string')fail('Check the scene and caption times. Each caption must fit its scene.')
 }
}
async function render(d,p){
 const job=d+'/exports/'+uid()
 fs.mkdirSync(job);save(job+'/approved.json',p)
 validate(p.scenes,p.duration,p)
 const all=p.scenes.every((s,i)=>s.start===(i?p.scenes[i-1].end:0))&&p.scenes.at(-1).end===p.duration
 let renderDir=d+'/review'
 if(!all){
 renderDir=job+'/assembly'
 await cmd('./director','prepare',d+'/review/preview.mp4',renderDir,'--keep',p.scenes.map(c=>c.start.toFixed(6)+'-'+c.end.toFixed(6)).join(','))
 }
 save(job+'/rights.json',services.report(p))
 await cmd(process.env.STUDIO_NODE,'studio/render.cjs',job,await assets.broll(job,renderDir+'/preview.mp4',p,d,cmd),d+'/media')
 await assets.mix(job,p,d,cmd)
 return path.basename(job)
}
async function handle(req,res){
 const url=new URL(req.url,origin),send=o=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(o))}
 if(req.headers.host!==host||req.headers.origin&&req.headers.origin!==origin)fail('Use the local studio address.')
 res.setHeader('Cache-Control','no-store');res.setHeader('X-Frame-Options','DENY');res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('Content-Security-Policy',"default-src 'self'; img-src 'self' blob: data:; media-src 'self' blob:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'")
 if(url.pathname==='/land.json')return send(require('./land.json'))
 if(url.pathname==='/favicon.ico'){res.writeHead(204);res.end();return}
 if(url.pathname==='/providers')return send(services.settings())
 const extra=['skills.js','run.js','outputs.js','graphics.js','workbench.js','lab-bundle.js']
 if(extra.includes(url.pathname.slice(1)))return media(req,res,path.join(__dirname,url.pathname.slice(1)),'application/javascript')
 if(url.pathname==='/lab'){
 res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; connect-src 'self' blob: data:; img-src 'self' blob: data:; object-src 'none'")
 return media(req,res,path.join(__dirname,'lab.html'),'text/html')
 }
 const file={'/presets.js':'presets.js','/library.js':'library.js','/':'index.html','/studio.js':'studio.js','/studio.css':'studio.css'}[url.pathname]
 if(file)return media(req,res,path.join(__dirname,file),file.endsWith('js')?'application/javascript':file.endsWith('css')?'text/css':'text/html')
 if(req.method==='GET'&&url.pathname==='/projects'){
 const list=[]
 for(const id of fs.readdirSync(base).filter(n=>/^[a-f0-9]{24}$/.test(n))){
 const f=base+'/'+id+'/state.json'
 if(fs.existsSync(f))list.push({id,name:read(f).name,date:fs.statSync(f).mtimeMs})}
 return send(list.sort((a,b)=>b.date-a.date))
 }
 if(req.method==='POST'&&req.headers['x-studio']!=='1')fail('Invalid request')
 if(req.method==='POST'&&url.pathname==='/demo'){
 const id=uid(),d=base+'/'+id
 fs.mkdirSync(d+'/media',{recursive:true});fs.mkdirSync(d+'/exports')
 for(const [key,file] of [['raw','Balloon flight'],['reference','Pacing reference']])
 fs.copyFileSync(root+'/Studio samples/'+file+'.mp4',d+'/media/'+key)
 const state=await prepare(d,{name:'First Light · Free mode walkthrough',pace:true,speech:false,mode:'free'})
 const recipe=read(root+'/assets/first-light.json')
 if(state.scenes.length!==3||Math.abs(state.cuts[0]-2.5)>.05||Math.abs(state.cuts[1]-6)>.05)
 throw Error('Sample timing mismatch. Check your FFmpeg build.')
 state.scenes.forEach((c,i)=>Object.assign(c,recipe[i],{ok:false}))
 validate(state.scenes,state.duration,state)
 save(d+'/state.json',state)
 return send({id})
 }
 if(req.method==='POST'&&url.pathname==='/new'){
 const id=uid();fs.mkdirSync(base+'/'+id+'/media',{recursive:true});fs.mkdirSync(base+'/'+id+'/exports');return send({id})
 }
 const match=url.pathname.match(/^\/([a-f0-9]{24})\/([a-z]+)$/)
 if(!match)fail('Unknown project.')
 const [,id,action]=match,d=base+'/'+id,f=d+'/state.json'
 if(req.method==='GET'){
 const p=read(f)
 if(action==='rights')return send(services.report(p))
 if(action==='timeline')return send(await assets.timeline(p,d))
 if(action==='asset'){
 const a=(p.assets||[]).find(a=>a.id===url.searchParams.get('id'))
 if(!a)fail('Missing asset')
 if(a.type==='video')return media(req,res,d+'/media/'+a.id+'.mp4','video/mp4')
 return media(req,res,d+'/media/'+a.id+(a.type==='image'?'.png':'.m4a'),a.type==='image'?'image/png':'audio/mp4')
 }
 if(action==='state')return send(p.engine===2?p:{...p,approved:false,mode:'free'})
 if(action==='raw')return media(req,res,d+'/review/preview.mp4','video/mp4')
 if(action==='reference'&&p.length)return media(req,res,d+'/reference.mp4','video/mp4')
 if(action==='output'&&p.output)return media(req,res,d+'/exports/'+p.output+'/final.mp4','video/mp4')
 fail('Video unavailable.')
 }
 if(req.method!=='POST'||busy.has(id))fail('Project busy. Try again shortly.')
 busy.add(id)
 try{
 if(action==='raw'||action==='reference'){if(fs.existsSync(f))fail('Project already created.');await upload(req,d,action);return send({ok:true})}
 if(action==='asset'){
 const p=read(f)
 if(p.revision!==Number(req.headers['x-revision']))fail('Reload this project first.')
 await assets.add(req,d,p,cmd,uid)
 p.revision++;save(f,p);return send(p.engine===2?p:{...p,approved:false})
 }
 if(Number(req.headers['content-length'])>5e6)fail('Plan too large.')
 let body='';req.setEncoding('utf8');for await(const part of req)body+=part
 const data=JSON.parse(body)
 if(action==='prepare'&&!fs.existsSync(f)){const state=await prepare(d,data);save(f,state);return send(state)}
 const p=read(f)
 if(p.revision!==data.revision)fail('This edit changed in another tab. Reload the saved version.')
 if(action==='suggest'){
 const result=await services.suggest(p,data)
 if(data.provider==='openai'){
 ;(p.requests??=[]).push({provider:'OpenAI preset suggestion',scene:data.scene+1,time:new Date().toISOString()})
 save(f,p)
 }
 return send(result)
 }
 if(action==='transcribe'){
 const result=await services.transcribe(p,data,d)
 ;(p.requests??=[]).push({provider:data.provider,scene:data.scene+1,time:new Date().toISOString()})
 save(f,p);return send(result)
 }
 if(action==='cutout'){
 const a=p.assets?.find(a=>a.type==='image'&&a.id===data.image&&a.cleared)
 if(!a)fail('Select a cleared still first.')
 const key=uid()
 await cmd(services.py,'studio/cutout.py',d+'/media/'+a.id+'.png',d+'/media/'+key+'.png')
 p.assets.push({...a,id:key,name:'Cutout · '+a.name})
 }
 else if(action==='mode'){
 if(!['paid','free'].includes(data.mode))fail('Invalid mode')
 p.mode=data.mode
 }
 else if(action==='save'){validate(data.scenes,p.duration,p);p.scale=data.scale===2?2:1;p.scenes=data.scenes;p.approved=false;p.output=null}
 else if(action==='approve'&&p.scenes.every(c=>c.ok)){
 if(data.rights!==true)fail('Confirm rights for this project first.')
 p.rights='User confirmed';p.engine=2
 p.approved=true
 }
 else if(action==='render'&&p.engine===2&&p.approved&&p.scenes.every(c=>c.ok))p.output=await render(d,p)
 else fail('Approve each scene and the full storyboard first.')
 p.revision++;save(f,p);send(p.engine===2?p:{...p,approved:false})
 }finally{busy.delete(id)}
}
const open=()=>spawn('open',[origin],{stdio:'ignore'})
const app=http.createServer((req,res)=>handle(req,res).catch(e=>{
 console.error(e.message.slice(-900))
 if(!res.headersSent){res.writeHead(400,{'Content-Type':'application/json'});res.end(JSON.stringify({error:e.stderr?.trim().slice(-280)||e.message.slice(0,240)}))}
}))
app.on('error',e=>{if(e.code==='EADDRINUSE'&&process.argv.includes('--open'))open();else throw e})
app.listen(port,'127.0.0.1',()=>{console.log(origin);if(process.argv.includes('--open'))open()})
