'use strict'
const $=id=>document.getElementById(id),v=$('video'),r=$('ref'), sec=x=>x.toFixed(2)+'s',fmt=t=>Math.floor(t/60)+':'+(t%60).toFixed(2).padStart(5,'0')
let id=location.hash.slice(1),p,index=0,compare=false,loop=false,playing=false,saves=Promise.resolve(),dirty=false,serial=0,historyList=[],timer,thumbSerial=0
const scene=()=>p.scenes[index],total=()=>p.scenes.reduce((a,c)=>a+c.end-c.start,0),offset=i=>p.scenes.slice(0,i).reduce((a,c)=>a+c.end-c.start,0)
function error(e){$('error').hidden=false;$('error').textContent=e.message||String(e)}
async function api(route,data){
 const response=await fetch(route,data===undefined?{}:{method:'POST',headers:{'X-Studio':'1'},body:data instanceof File?data:JSON.stringify(data)})
 const json=await response.json();if(!response.ok)throw Error(json.error);return json
}
async function wait(label,task){
 $('error').hidden=true;$('status').textContent=label;$('working').hidden=false
 try{await task()}catch(e){error(e)}finally{$('working').hidden=true}
}
function question(title,description,action){
 stop();$('question').textContent=title;$('description').textContent=description
 $('cancel').onclick=()=>$('dialog').close()
 $('confirm').onclick=()=>{$('dialog').close();action()};$('dialog').showModal()
}
function drop(zone,input){
 const box=$(zone),file=$(input)
 file.onchange=()=>{const f=file.files[0];if(!f)return
 box.classList.add('ready');box.querySelector('span').textContent=f.name;box.querySelector('small').textContent=(f.size/1048576).toFixed(1)+' MB · CLICK TO REPLACE'
 if(input==='refFile')$('pace').disabled=false
 else if(!$('title').value)$('title').value=f.name.replace(/\.[^.]+$/,'')}
 box.ondragover=e=>{e.preventDefault();box.classList.add('over')}
 box.ondragleave=()=>box.classList.remove('over')
 box.ondrop=e=>{e.preventDefault();box.classList.remove('over');file.files=e.dataTransfer.files;file.onchange()}
}
drop('dropRaw','rawFile');drop('dropRef','refFile')
$('form').onsubmit=e=>{
 e.preventDefault()
 const raw=$('rawFile').files[0],ref=$('refFile').files[0]
 if(!raw)return error(Error('Choose raw footage first.'))
 wait('Copying footage to your project',async()=>{
  id=(await api('/new',{})).id
  await api('/'+id+'/raw',raw)
  if(ref){$('status').textContent='Adding reference reel';await api('/'+id+'/reference',ref)}
  $('status').textContent='Building your storyboard'
  p=await api('/'+id+'/prepare',{name:$('title').value,speech:$('speech').checked,pace:$('pace').checked,mode:$('mode').value})
  history.replaceState(null,'','#'+id);openEdit()
 })
}
$('home').onclick=async()=>{if(p){stop();await flush();if(dirty)return}history.replaceState(null,'','/');location.reload()}
window.onbeforeunload=e=>{if(dirty){e.preventDefault();e.returnValue=''}}
async function init(){
 if(/^[a-f0-9]{24}$/.test(id)){p=await api('/'+id+'/state');openEdit();return}
 $('home').hidden=true
 const recent=await api('/projects')
 if(recent.length)$('recents').innerHTML='<h3>Recent projects</h3>'
 for(const item of recent){
 const b=document.createElement('button');b.className='recent';b.textContent=item.name
 const when=document.createElement('small');when.textContent=new Date(item.date).toLocaleString()+'  ↗';b.append(when)
 b.onclick=()=>{location.hash=item.id;location.reload()};$('recents').append(b)}
}
function openEdit(){
 $('home').hidden=false;$('setup').hidden=true;$('editor').hidden=false;$('render').hidden=false
 $('name').textContent=p.name;$('size').textContent=p.width+' × '+p.height
 $('saved').textContent='Saved locally'
 setupLibrary();v.src='/'+id+'/raw'
 v.onloadedmetadata=()=>{select(0);resize();thumbnails()}
 v.onended=()=>{if(playing)requestAnimationFrame(()=>{if(playing&&v.ended)stop()})}
 v.onerror=()=>error(Error('Could not load this preview. Reopen the project from Projects.'))
 compare=!!p.length;$('compare').disabled=!compare
 if(compare){r.src='/'+id+'/reference';$('refSeek').max=p.length;r.onloadedmetadata=()=>{resize();sync(true)}}
 $('refStats').textContent=p.length?p.cuts.length+' reference cuts · '+sec(p.length):'Source time in seconds'
 view();redraw();fill();new ResizeObserver(resize).observe($('screens'))
}
function resize(){
 const area=$('screens'),h=area.clientHeight
 $('stage').style.width=(h-35)*p.width/p.height+'px'
 if(r.videoWidth)r.style.width=(h-89)*r.videoWidth/r.videoHeight+'px'
 paint()
}
function view(){
 $('left').hidden=!compare;$('single').classList.toggle('active',!compare);$('compare').classList.toggle('active',compare)
 if(!compare)r.pause();resize();sync(true)
}
$('compare').onclick=()=>{compare=true;view()}
$('single').onclick=()=>{compare=false;view()}
function sync(force=false){
 if(!compare||!r.readyState||!$('link').checked)return
 const rate=p.length/total()
 if(playing&&rate>=.25&&rate<=4){r.playbackRate=rate;if(r.paused&&!r.ended)r.play().catch(()=>{})}else r.pause()
 const t=Math.max(0,Math.min(p.length,(offset(index)+v.currentTime-scene().start)*p.length/total()))
 if(force||Math.abs(r.currentTime-t)>.12)r.currentTime=t
 $('refSeek').value=t
}
$('link').onchange=()=>{r.pause();sync(true)}
$('refSeek').oninput=()=>{r.pause();$('link').checked=false;r.currentTime=+$('refSeek').value}
function stop(){playing=false;mixAudio.pause();cutVideo.pause();v.pause();r.pause();$('play').textContent='▶ Play'}
function play(){
 if(v.currentTime>=scene().end-.015)v.currentTime=scene().start
 playing=true;$('play').textContent='Ⅱ Pause'
 v.play().then(tick).catch(e=>{if(playing){stop();error(e)}})
}
function tick(){
 if(!playing)return
 if(v.currentTime>=scene().end-.012||v.ended){
 if(loop||index+1<p.scenes.length){if(!loop)index++;v.currentTime=scene().start;fill();mark();if(v.paused)v.play().catch(error)}
 else{stop();paint();return}}
 paint();requestAnimationFrame(tick)
}
v.onseeked=()=>{paint();sync(true)}
$('play').onclick=()=>playing?stop():play()
$('loop').onclick=()=>{loop=!loop;$('loop').classList.toggle('active',loop)}
$('seek').oninput=()=>{
 let t=+$('seek').value,i=0;stop()
 while(i<p.scenes.length-1&&t>=p.scenes[i].end-p.scenes[i].start){t-=p.scenes[i].end-p.scenes[i].start;i++}
 select(i,p.scenes[i].start+t)
}
function paint(){
 const c=scene(),t=v.currentTime,at=Math.min(total(),offset(index)+Math.max(0,t-c.start))
 $('clock').textContent=fmt(at)+' / '+fmt(total());$('seek').value=at
 compose(c,t)
 $('split').disabled=t-c.start<.12||c.end-t<.12
 sync()
}
function select(i,t=p.scenes[i].start){stop();index=i;v.currentTime=t;fill();mark();paint()}
function fill(){
 const c=scene();fillOptions(c);$('sceneTitle').textContent='Scene '+(index+1)
 for(const k of ['start','end','on','off','text','note','y'])$(k).value=typeof c[k]==='number'?+c[k].toFixed(3):c[k]
 $('zoom').checked=c.zoom;$('percent').value=c.y+'%'
 controls()
}
function controls(){
 const count=p.scenes.filter(c=>c.ok).length,n=p.scenes.length
 $('count').textContent=count+' / '+n+' ready';$('progress').max=n;$('progress').value=count
 $('render').disabled=!p.approved||dirty
 $('ok').textContent=scene().ok?'Reopen scene':'Approve scene ✓'
 $('approve').disabled=count!==n||p.approved||dirty;$('approve').textContent=p.approved?'Storyboard approved ✓':'Approve storyboard'
 $('decision').textContent=p.approved?'Ready to render. Any change reopens review.':count===n?'All scenes reviewed. Confirm the sequence before rendering.':'Review each scene to unlock storyboard approval.'
 $('download').hidden=!p.output
 $('undo').disabled=!historyList.length;$('up').disabled=index===0;$('down').disabled=index===n-1;$('remove').disabled=n===1
 $('seek').max=total()
}
function mark(){
 ;[...$('scenes').children].forEach((b,i)=>b.classList.toggle('active',index===i))
 const b=$('scenes').children[index];if(b)b.scrollIntoView({block:'nearest'})
}
function redraw(){
 const list=$('scenes'),canvases=new Map([...list.querySelectorAll('canvas')].map(c=>[c.dataset.time,c]))
 list.replaceChildren()
 p.scenes.forEach((c,i)=>{
 const b=document.createElement('button');b.className='scene'
 b.innerHTML='<canvas width="78" height="112"></canvas><div><b></b><span></span><small></small></div><em></em>'
 b.onclick=()=>select(i);b.querySelector('b').textContent='Scene '+String(i+1).padStart(2,'0')
 b.querySelector('span').textContent=c.text||c.note||'No caption'
 b.querySelector('small').textContent=sec(c.start)+' – '+sec(c.end)
 b.querySelector('em').textContent=c.ok?'✓':''
 let canvas=b.querySelector('canvas');canvas.dataset.time=c.start
 const prev=canvases.get(String(c.start));if(prev?.dataset.done){canvas.getContext('2d').drawImage(prev,0,0);canvas.dataset.done='1'}
 list.append(b)})
 mark();controls();paint();scheduleThumb()
}
let thumbTimer,thumb
function scheduleThumb(){clearTimeout(thumbTimer);thumbTimer=setTimeout(thumbnails,350)}
async function thumbnails(){
 if(!v.readyState){v.addEventListener('loadeddata',scheduleThumb,{once:true});return}
 const seq=++thumbSerial
 if(!thumb){thumb=document.createElement('video');thumb.muted=true;thumb.preload='auto';thumb.src=v.src}
 for(const canvas of $('scenes').querySelectorAll('canvas:not([data-done])')){
 if(seq!==thumbSerial)return
 const t=Math.min(v.duration-.01,+canvas.dataset.time+.015)
 if(thumb.readyState<2||Math.abs(t-thumb.currentTime)>.001)await new Promise(resolve=>{thumb.onseeked=resolve;thumb.currentTime=t;setTimeout(resolve,2000)})
 if(!thumb.videoWidth)continue
 let scale=Math.max(78/thumb.videoWidth,112/thumb.videoHeight),w=thumb.videoWidth*scale,h=thumb.videoHeight*scale
 canvas.getContext('2d').drawImage(thumb,(78-w)/2,(112-h)/2,w,h);canvas.dataset.done='1'
 }}
function remember(){historyList.push([structuredClone(p.scenes),index]);if(historyList.length>60)historyList.shift()}
function changed(){
 dirty=true;serial++;p.approved=false;p.output=null;$('saved').textContent='Saving…'
 redraw();clearTimeout(timer);timer=setTimeout(flush,400)
}
function flush(){
 clearTimeout(timer)
 if(!dirty)return saves
 const current=serial,scenes=structuredClone(p.scenes)
 saves=saves.then(async()=>{
 if(!dirty||current!==serial)return
 const result=await api('/'+id+'/save',{revision:p.revision,scenes,scale:p.scale||1})
 p.revision=result.revision
 if(current===serial){dirty=false;$('saved').textContent='Saved locally';controls()}
 }).catch(e=>{$('saved').textContent='Not saved';error(e)})
 return saves
}
for(const key of ['start','end','on','off','text','note','zoom','y']){
 const input=$(key)
 input[['text','note','y'].includes(key)?'oninput':'onchange']=()=>{
 const c=scene(),old=structuredClone(c);stop();remember()
 c[key]=key==='zoom'?input.checked:['text','note'].includes(key)?input.value:input.valueAsNumber
 if(key==='start'||key==='end'){
 c.on=old.on===old.start?c.start:Math.max(c.start,old.on)
 c.off=old.off===old.end?c.end:Math.min(c.end,old.off)
 if(c.on>=c.off){c.on=c.start;c.off=c.end}}
 if(!(c.start>=0&&c.end<=p.duration+.001&&c.end-c.start>=.04&&c.on>=c.start&&c.off<=c.end&&c.off>c.on)){
 Object.assign(c,old);historyList.pop();fill();return error(Error('Use valid source times and keep the caption inside the scene.'))}
 $('error').hidden=true;c.ok=false
 if(['start','end','on','off'].includes(key))fill()
 $('percent').value=c.y+'%'
 if(key!=='note'&&(v.currentTime<c.on||v.currentTime>=c.off))v.currentTime=c.on
 changed()
 }}
$('undo').onclick=()=>{stop();[p.scenes,index]=historyList.pop();changed();select(index)}
$('ok').onclick=()=>{stop();remember();const c=scene();c.ok=!c.ok;changed()
 if(c.ok){const next=p.scenes.findIndex((s,i)=>i>index&&!s.ok);if(next>=0)select(next);else if(p.scenes.some(c=>!c.ok)) select(p.scenes.findIndex(c=>!c.ok))}}
function move(delta){stop();remember();const c=p.scenes.splice(index,1)[0];index+=delta;c.ok=false;p.scenes.splice(index,0,c);changed();select(index)}
$('up').onclick=()=>move(-1);$('down').onclick=()=>move(1)
$('remove').onclick=()=>{stop();remember();p.scenes.splice(index,1);index=Math.min(index,p.scenes.length-1);changed();select(index)}
$('split').onclick=()=>{
 stop();const c=scene(),t=+v.currentTime.toFixed(3);if(t-c.start<.1||c.end-t<.1)return
 remember()
 const parts=[[c.start,t],[t,c.end]].map(([start,end])=>{
 const on=Math.max(c.on,start),off=Math.min(c.off,end)
 return {...c,start,end,soundOffset:(c.soundOffset||0)+start-c.start,on:on<off?on:start,off:on<off?off:end,text:on<off?c.text:'',ok:false}})
 p.scenes.splice(index,1,...parts);changed();select(index+1)
}
function commit(action,label){
 wait(label,async()=>{await flush();if(dirty)throw Error('Save your changes first.')
 p=await api('/'+id+'/'+action,{revision:p.revision,rights:action==='approve'});controls()
 if(action==='render')$('download').click()})
}
$('approve').onclick=()=>question('Approve this storyboard?',p.scenes.length+' scenes · '+sec(total())+'. Confirm you have rights to the source and selected assets for this use. Edits reopen approval.',()=>commit('approve','Saving approval'))
$('render').onclick=()=>question('Render the approved edit?',p.width*(p.scale||1)+' × '+p.height*(p.scale||1)+' MP4 with your cuts, captions and framing. Reference video and notes are excluded.',()=>commit('render','Rendering and checking MP4'))
$('download').onclick=()=>{const a=document.createElement('a');a.href='/'+id+'/output';a.download=p.name+'.mp4';a.click()}


$('demo').onclick=()=>wait('Building the First Light sample',async()=>{
 const sample=await api('/demo',{})
 id=sample.id
 p=await api('/'+id+'/state')
 history.replaceState(null,'','#'+id);openEdit()
})
