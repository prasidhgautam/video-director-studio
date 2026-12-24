'use strict'
const canvas=$('composite'),mixAudio=new Audio(),pictures=new Map(),fx=StudioFX
const cutVideo=document.createElement('video')
cutVideo.muted=true;cutVideo.playsInline=true
cutVideo.onloadeddata=paint;cutVideo.onseeked=()=>{if(!playing)paint()}
let providers={},hover=null,recorder
function assetURL(key){return '/'+id+'/asset?id='+key}
function compose(c,t){
 if(v.readyState<2)return
 if(c.art&&!pictures.has(c.art)){
 const img=new Image();pictures.set(c.art,img);img.onload=paint;img.src=assetURL(c.art)
 }
 const pic=pictures.get(c.art)
 if(c.broll){
 if(cutVideo.dataset.key!==c.broll){cutVideo.dataset.key=c.broll;cutVideo.src=assetURL(c.broll)}
 const target=Math.min(Math.max(0,t-c.start),Math.max(0,cutVideo.duration-.04))
 if(Math.abs(cutVideo.currentTime-target)>(playing?.14:.025))cutVideo.currentTime=target
 if(playing&&cutVideo.paused&&!cutVideo.ended)cutVideo.play().catch(()=>{})
 }else cutVideo.pause()
 fx.draw(canvas.getContext('2d'),c.broll&&cutVideo.readyState>=2?cutVideo:v,c,t,pic?.naturalWidth?pic:null)
 if(!playing||!c.sound){mixAudio.pause();return}
 if(mixAudio.dataset.key!==c.sound){mixAudio.dataset.key=c.sound;mixAudio.src=assetURL(c.sound)}
 mixAudio.volume=c.volume??.5
 const local=t-c.start+(c.soundOffset||0)
 if(Math.abs(mixAudio.currentTime-local)>.1)mixAudio.currentTime=Math.max(0,local)
 if(mixAudio.paused&&!(local>=mixAudio.duration))mixAudio.play().catch(()=>{})
}
function edit(props){
 stop();remember();Object.assign(scene(),props,{ok:false});changed();fill()
}
function toggle(item){
 const next={...scene().fx}
 if(next[item.slot]===item.id)delete next[item.slot];else next[item.slot]=item.id
 edit({fx:next})
}
function fillOptions(c){
 $('clearGraphic').hidden=!c.graphic&&!c.highRate; $('skillOpen').textContent=c.lastSkill?'Skills · '+c.lastSkill:'73 skills · Open workbench'
 $('layers').replaceChildren()
 for(const key of Object.values(c.fx||{})){
 const item=fx.index[key],b=document.createElement('button');b.textContent=item.name+' ×';b.onclick=()=>toggle(item);$('layers').append(b)
 }
 $('graphic').value=c.title||'';$('accent').value=c.color||'#c2f67b'
 $('font').value=c.font||'Arial';$('speed').value=c.speed||1;$('value').value=c.value??72;$('volume').value=c.volume??.5
 for(const field of ['sound','art','broll']){
 $(field).replaceChildren(new Option('None',''))
 for(const a of p.assets||[])if(a.type===(field==='art'?'image':field==='broll'?'video':'audio'))$(field).add(new Option(a.name,a.id))
 $(field).value=c[field]||''
 }
}
for(const [key,field] of Object.entries({broll:'broll',graphic:'title',accent:'color',font:'font',speed:'speed',value:'value',art:'art',sound:'sound',volume:'volume'})){
 $(key).onchange=()=>{if(!$(key).checkValidity())return fillOptions(scene())
 edit({[field]:['speed','volume','value'].includes(field)?Number($(key).value):$(key).value})}
}
$('defaultColor').onclick=()=>edit({color:null})
for(const [name,list] of Object.entries(fx.categories))$('family').add(new Option(name+'  ·  '+list.length,name))
function gallery(){
 hover=null
 const query=$('search').value.toLowerCase().trim(),list=query?fx.catalog.filter(a=>(a.name+' '+a.group).toLowerCase().includes(query)):fx.categories[$('family').value]
 $('tiles').replaceChildren()
 if(!list.length)$('tiles').textContent='No matching presets'
 for(const a of list){
 const b=document.createElement('button'),tile=document.createElement('canvas')
 tile.width=320;tile.height=216
 const sample={start:0,end:2,on:0,off:2,text:'Make it yours',title:({logo:'VD',cta:'Start now',chart:'Growth',product:'Collection',lower:'Alex Rivera',hook:'What if?',type:'In motion'})[a.slot],y:65,fx:{[a.slot]:a.id}}
 if(sample.title)sample.text=''
 const draw=t=>fx.draw(tile.getContext('2d'),$('footageTiles').checked&&v.readyState>=2?v:null,sample,t)
 const still=()=>draw(a.slot==='transition'?.26:.63)
 still();b.append(tile,a.name);b.title=a.group
 b.classList.toggle('active',scene().fx?.[a.slot]===a.id)
 b.onclick=()=>{toggle(a);for(const n of $('tiles').children)n.classList.toggle('active',Object.values(scene().fx||{}).includes(n.dataset.id))}
 b.dataset.id=a.id
 b.onmouseenter=()=>{hover=b;const start=performance.now();function tick(t){if(hover===b&&$('library').open){draw((t-start)/1000%2);requestAnimationFrame(tick)}}requestAnimationFrame(tick)}
 b.onmouseleave=()=>{hover=null;still()}
 $('tiles').append(b)
 }
}
$('browse').onclick=()=>{stop();gallery();$('library').showModal()}
$('closeLibrary').onclick=()=>$('library').close()
$('family').onchange=()=>{$('search').value='';gallery()}
$('search').oninput=gallery;$('footageTiles').onchange=gallery
function modeView(){
 const paid=$('mode').value==='paid'
 $('mode').classList.toggle('paid',paid);$('paidTools').hidden=!paid
 const available=providers[$('provider').value]
 $('smart').disabled=!providers.whisper;$('transcribe').disabled=!available
 $('keyState').textContent=available?'Confirm each upload before billing.':'Missing '+($('provider').value==='scribe'?'ELEVENLABS_API_KEY':'OPENAI_API_KEY')+' on server'
}
$('provider').onchange=modeView
$('mode').onchange=()=>{
 modeView();if(!p)return
 stop()
 wait('Switching processing mode',async()=>{
 try{await flush();if(dirty)throw Error('Save your changes first.')
 p=await api('/'+id+'/mode',{mode:$('mode').value,revision:p.revision})}
 finally{$('mode').value=p.mode||'free';modeView()}
 })
}
$('transcribe').onclick=()=>{
 const provider=$('provider').value,c=scene()
 question('Send this scene’s audio?',sec(c.end-c.start)+' of raw audio will be uploaded to '+$('provider').selectedOptions[0].text+'. Your API account will be charged. Only continue with permission to share.',()=>wait('Transcribing selected audio',async()=>{
 await flush();if(dirty)throw Error('Save edits first.')
 const result=await api('/'+id+'/transcribe',{provider,scene:index,consent:'send-scene-audio',revision:p.revision})
 question('Replace this caption?',result.text,()=>edit({text:result.text,on:c.start,off:c.end}))
 }))
}
function setupLibrary(){
 $('scale').value=p.scale||1;canvas.width=p.width;canvas.height=p.height;v.onloadeddata=paint
 $('mode').value=p.mode||'free';modeView()
 api('/providers').then(o=>{providers=o;modeView()}).catch(error)
 const a=p.analysis
 if(a){
 $('insights').hidden=false
 $('insights').textContent='Estimated '+a.movement+' motion · '+(p.length/(p.cuts.length+1)).toFixed(1)+'s / shot · contrast '+a.contrast+' · most detail in '+a.detail+' third. Accent '
 for(const color of a.colors){const b=document.createElement('button');b.style.background=color;b.title=color;b.setAttribute('aria-label','Use '+color);b.onclick=()=>edit({color});$('insights').append(b)}
 }
}
function importAsset(file){
 question('Add cleared media?',file.name+' · Confirm you have permission for this use, including any required commercial rights.',()=>wait('Saving media on this Mac',async()=>{
 await flush();if(dirty)throw Error('Save changes first.')
 let type=file.type.startsWith('video/')?'video':file.type.startsWith('audio/')?'audio':file.type==='application/pdf'?'pdf':'image',body=file
 if(file.type==='image/svg+xml'){
 const im=new Image(),url=URL.createObjectURL(file)
 try{im.src=url;await im.decode();const el=document.createElement('canvas');el.width=1536;el.height=Math.min(4096,Math.round(1536*im.height/im.width));el.getContext('2d').drawImage(im,0,0,el.width,el.height);body=await new Promise(r=>el.toBlob(r))}finally{URL.revokeObjectURL(url)}
 }
 const response=await fetch('/'+id+'/asset',{method:'POST',headers:{'X-Studio':'1','X-Revision':String(p.revision),'X-Rights':'cleared','X-Name':encodeURIComponent(file.name),'X-Kind':type},body})
 const state=await response.json();if(!response.ok)throw Error(state.error)
 p=state;edit({[type==='audio'?'sound':type==='video'?'broll':'art']:p.assets.at(-1).id})
 }))
}
$('assetFile').onchange=()=>{const file=$('assetFile').files[0];if(file)importAsset(file);$('assetFile').value=''}
$('record').onclick=async()=>{
 if(recorder?.state==='recording'){recorder.stop();return}
 stop();let stream
 try{
 stream=await navigator.mediaDevices.getUserMedia({audio:true})
 recorder=new MediaRecorder(stream);const parts=[]
 recorder.ondataavailable=e=>parts.push(e.data)
 recorder.onstop=()=>{stream.getTracks().forEach(track=>track.stop());$('record').textContent='Record voiceover';importAsset(new File(parts,['Voice '+new Date().toLocaleTimeString()],{type:recorder.mimeType}))}
 recorder.start();$('record').textContent='Stop recording'
 }catch(e){stream?.getTracks().forEach(t=>t.stop());error(e)}
}
for(const key of ['rights','timeline'])$(key).onclick=()=>wait('Preparing download',async()=>{
 await flush();if(dirty)throw Error('Save changes first.')
 const result=await api('/'+id+'/'+key),a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(result,null,2)],{type:'application/json'}))
 a.download=p.name+(key==='rights'?'-rights.json':'.otio');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
})
$('cutout').onclick=()=>wait('Isolating foreground',async()=>{
 stop();await flush();if(dirty||!scene().art)throw Error('Select a saved overlay first.')
 p=await api('/'+id+'/cutout',{revision:p.revision,image:scene().art})
 edit({art:p.assets.at(-1).id})
})
$('scale').onchange=()=>{p.scale=+$('scale').value;changed()}
function suggest(provider){
 wait('Choosing a treatment',async()=>{
 await flush();if(dirty)throw Error('Save your changes first.')
 const {fx:choice}=await api('/'+id+'/suggest',{revision:p.revision,provider,scene:index,consent:provider==='local'?'':'send-caption'})
 question('Add these presets?',Object.values(choice).map(k=>fx.index[k].group+' — '+fx.index[k].name).join(' · '),()=>edit({fx:{...scene().fx,...choice}}))
 })
}
$('suggest').onclick=()=>suggest('local')
$('smart').onclick=()=>question('Send caption and title to OpenAI?', 'GPT-4.1 mini will receive the selected caption, graphic title, scene duration and preset list. This uses your paid API account.',()=>suggest('openai'))

$('map').onclick=()=>wait('Creating map locally',async()=>{
 stop()
 const polygons=await api('/land.json'),el=document.createElement('canvas')
 el.width=1600;el.height=800
 const ctx=el.getContext('2d')
 ctx.fillStyle='#101923ee';ctx.fillRect(0,0,1600,800)
 ctx.fillStyle=scene().color||'#c2f67b'
 for(const polygon of polygons){
 ctx.beginPath()
 for(const [lon,lat] of polygon)ctx.lineTo((lon+180)*1600/360,(90-lat)*800/180)
 ctx.closePath();ctx.fill()
 }
 const x=+$('lon').value,y=+$('lat').value
 if(!$('lon').checkValidity()||!$('lat').checkValidity())throw Error('Use valid coordinates.')
 if($('lon').value&&$('lat').value){
 ctx.beginPath();ctx.arc((x+180)*1600/360,(90-y)*800/180,14,0,2*Math.PI);ctx.fillStyle='#ff5938';ctx.fill();ctx.strokeStyle='white';ctx.lineWidth=5;ctx.stroke()
 }
 const blob=await new Promise(resolve=>el.toBlob(resolve))
 importAsset(new File([blob],'Natural Earth · world.png',{type:'image/png'}))
})
$('beat').onclick=()=>{
 const c=scene(),times=p.assets?.find(a=>a.id===c.sound)?.beats||[]
 const t=times.map(n=>n-(c.soundOffset||0)).find(n=>n+c.start>v.currentTime+.025&&n+c.start<c.end)
 if(t===undefined)return error(Error('No later audio peaks found in this scene.'))
 stop();v.currentTime=c.start+t
}
init().catch(error)
