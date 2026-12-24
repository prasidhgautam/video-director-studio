const SkillEngine=(()=>{
const library=typeof module==='undefined'?DirectorSkills:require('./skills')
const custom='countdown-video text-message-animation animation-principles generative-illustration chart-animation diagram-animation isometric-animation whiteboard-animation map-animation manim audiogram ascii-animation glassmorphism javascript-animation lottie-animation svg-animation particle-system shader-glsl'.split(' ')
const requireThat=(ok,msg)=>{if(!ok)throw Error(msg)}
const numeric=(str,n,min=0,max=1000000)=>{
 const a=str.split(',').map(v=>v.trim()?Number(v):NaN)
 requireThat((!n||a.length===n)&&a.every(x=>Number.isFinite(x)&&x>=min&&x<=max),'Check the numeric inputs and ranges.');return a
}
const hex=s=>/^#[a-f0-9]{6}$/i.test(s)
function lum(s){
 const a=s.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
 return .2126*a[0]+.7152*a[1]+.0722*a[2]
}
function run(id,raw,p,i=0,variant=0){
 requireThat(Object.hasOwn(library.groups,id),'Unknown skill')
 const a=library.groups[id],c=p.scenes[i],d=c.end-c.start,t=String(raw).trim(),lines=t.split(/\r?\n/).filter(Boolean)
 requireThat(t.length&&t.length<=2000&&lines.length<=40,'Enter up to 40 lines and 2000 characters.')
 const color=c.color||'#c2f67b',fps=p.scenes.some(s=>s.highRate)?60:30
 let plan={name:a.title,source:[c.start,c.end]},parts=null,file=null,details=null
 const fx=style=>Object.fromEntries(style.split(' ').filter(Boolean).map(k=>[k.split('-')[0],k]))
 const patch={fx:{...c.fx,...fx(a.style)}}
 const attachment=(ext,content)=>file={ext,content:typeof content==='string'?content:JSON.stringify(content,null,2)}
 const rows=(points)=>{requireThat(points.length<=40&&points.every((v,k)=>v>=0&&v<d&&(k===0||v-points[k-1]>=.04)&&d-v>=.04),'Too many cuts for this interval.')
 return points.map((v,k)=>{
 const start=c.start+v,end=k===points.length-1?c.end:c.start+points[k+1]
 return {...c,start,end,on:start,off:end,ok:false,soundOffset:(c.soundOffset||0)+v,fx:{...c.fx}}
 })}
 const split=n=>rows(Array.from({length:n},(_,j)=>j*d/n))
 const audio=p.assets?.find(a=>a.id===c.sound)
 const nums=(n,min,max)=>numeric(t,n,min,max)
 if(a.category==='3D lab')return {plan:{...plan,preview:'3D lab',label:t},lab:true}
 if(a.category==='Story & campaigns'&&!['talking-head-b-roll','testimonial-video'].includes(id)){
 const photos=p.assets?.filter(x=>x.type==='image')||[]
 if(id==='photo-slideshow')requireThat(photos.length,'Import project images first.')
 const n=id==='photo-slideshow'?photos.length:lines.length
 parts=split(n)
 const styles={
 'short-form-video':['hook-04','caption-00','cta-02'],'youtube-intro-outro':['logo-00','cta-11'],
 'photo-slideshow':['camera-01','camera-11'],'product-demo-video':['product-40','product-01','product-21'],
 'ad-creative-video':['hook-00','lower-11','cta-12'],'promo-video':['hook-01','lower-10','cta-01'],
 'launch-video':['type-02','logo-31','cta-11'],'testimonial-video':['lower-00'],
 'repo-launch-video':['type-01','lower-11'],'presentation-video':['lower-10 transition-02'],
 'explainer-video':['type-03','lower-01','caption-00'],'wrapped-video':['background-01 type-22','background-11 type-02'],
 'slideshow':['type-00 transition-12'],'talking-head':['caption-00']
 }[id]
 parts.forEach((s,k)=>{
 const [text,note]=(lines[k]||'').split('|')
 const style=styles[id==='photo-slideshow'?k%2:Math.min(k,styles.length-1)]
 s.fx={...fx(style)};s.title='';s.text=''
 if(s.fx.caption||id==='photo-slideshow')s.text=text.trim();else s.title=text.trim().slice(0,100)
 if(note)s.note=note.trim()
 if(id==='photo-slideshow')s.art=photos[k].id
 if(id==='talking-head')s.zoom=!!(k%2)
 })
 if(id==='ad-creative-video')plan.alternate=[...lines.slice(1,2),lines[0],...lines.slice(2)]
 }
 switch(id){
 case 'creative-brief':plan={...plan,audience:lines[0],problem:lines[1],takeaway:lines[2],action:lines[3],seconds:p.duration,frame:[p.width,p.height],rights:p.rights};break
 case 'brand-motion-guidelines':requireThat(!lines[1]||hex(lines[1]),'Use a six-digit hex colour.');patch.color=lines[1]||color;Object.assign(plan,{brand:lines[0],accent:patch.color,font:c.font||'Arial',speed:c.speed||1,safeMargin:'10%',entrySeconds:.35/(c.speed||1)});break
 case 'client-revisions':plan.tickets=lines.map((task,j)=>({number:j+1,task,status:'Open',source:c.start}));break
 case 'motion-pricing':{const [hours,rate,expenses,risk]=nums(4);Object.assign(plan,{hours,rate,expenses,risk,total:Math.round((hours*rate+expenses)*(100+risk))/100});break}
 case 'video-delivery-specs':{const target=nums(3,1),actual=[p.width*(p.scale||1),p.height*(p.scale||1),fps];Object.assign(plan,{target,actual,mismatches:['width','height','fps'].filter((k,j)=>target[j]!==actual[j]),format:'H.264 SDR MP4'});break}
 case 'ffmpeg-skill':plan.keep=p.scenes.map(s=>s.start+'-'+s.end).join(',');plan.dimensions=[p.width,p.height];break
 case 'reverse-any-video':requireThat(p.length,'Add a reference reel during import.');parts=rows([0,...p.cuts.map(v=>v*d/p.length)]);parts.forEach((s,j)=>s.note=lines[0]+' '+(j+1));plan.reference=p.cuts;break
 case 'style-sampling':requireThat(p.analysis?.colors?.length,'Reference palette unavailable.');patch.color=[...p.analysis.colors].sort((x,y)=>lum(y)-lum(x))[0];patch.fx.camera=({horizontal:'camera-21',vertical:'camera-31',zoom:'camera-01'})[p.analysis.movement]||'camera-11';plan.analysis=p.analysis;break
 case 'figma':{const o=JSON.parse(t);requireThat(hex(o.accent)&&['Arial','Georgia','Courier New'].includes(o.font)&&[.5,1,1.5,2].includes(o.speed),'Check accent, font and speed tokens.');Object.assign(patch,{font:o.font,speed:o.speed,color:o.accent});break}
 case 'motion-art-direction':patch.fx.grade=({cool:'grade-11',warm:'grade-01'})[lines[1]]||'grade-30';plan.direction=lines;plan.safeArea='Keep lower 10% clear.';break
 case 'shot-composition':patch.y=nums(1,0,100)[0]>50?26:74;break
 case 'color-motion':{const pair=t.split(',').map(s=>s.trim());requireThat(pair.length===2&&pair.every(hex),'Enter two hex colours.');const [hi,lo]=pair.map(lum).sort((x,y)=>y-x);plan.contrast=+((hi+.05)/(lo+.05)).toFixed(2);patch.color=pair[0];break}
 case 'testimonial-video':patch.text=lines[0];patch.title=lines.slice(1).join(' · ').slice(0,100);patch.y=40;break
 case 'talking-head-b-roll':{
 const clips=p.assets?.filter(x=>x.type==='video')||[]
 requireThat(clips.length,'Import a video cutaway first.')
 const times=(p.words||[]).filter(w=>w.s>=c.start&&w.s<c.end-.1&&lines.some(l=>w.w.toLowerCase().includes(l.toLowerCase()))).map(w=>w.s-c.start)
 const starts=[0];for(const v of times)if(v-starts.at(-1)>.15)starts.push(v)
 parts=rows(starts);parts.forEach((s,k)=>{if(!times.length||times.some(t=>Math.abs(t+c.start-s.start)<.15))s.broll=clips[k%clips.length].id
 if(times.length)s.text=p.words.filter(w=>w.s>=s.start&&w.s<s.end).map(w=>w.w).join(' ')})
 plan.matches=times.length;plan.fallback=times.length?'':'Whole scene insert';break}
 case 'captions':case 'caption-animation':patch.text=t;break
 case 'kinetic-typography':case 'logo-animation':case 'micro-interaction':case 'after-effects':case 'remotion-video':patch.title=lines[0].slice(0,100);break
 case 'lower-thirds':patch.title=lines.join(' · ').slice(0,100);break
 case 'motion-design':patch.speed=({slow:.5,medium:1,fast:2})[t]||1;break
 case 'hop-studio-motion':{const variants=['lower-11','motion-12 type-03','type-22','background-21 type-00','hook-04','product-00','cta-20','type-31 transition-12']
 parts=split(lines.length);parts.forEach((s,j)=>Object.assign(s,{title:lines[j].slice(0,100),text:'',fx:fx(variants[variant])}));break}
 case 'animated-infographic':patch.value=numeric(lines[0],1,0,100)[0];patch.title=(lines[1]||'').slice(0,100);break
 case 'speech':plan.words=t.split(/\s+/).length;plan.secondsAt150WPM=plan.words*.4;plan.fits=plan.secondsAt150WPM<=d;plan.script=t;break
 case 'soundtrack':{let x=0;plan.cues=p.scenes.map(s=>{const at=x;x+=s.end-s.start;return {at,end:x,audio:p.assets?.find(a=>a.id===s.sound)?.name||'Source only',volume:s.volume??.5,offset:s.soundOffset||0}});break}
 case 'beat-sync-editing':{
 requireThat(audio?.beats?.length,'Attach audio with detectable peaks first.')
 const spacing=nums(1,.1,60)[0],points=[0]
 for(const time of audio.beats){const v=time-(c.soundOffset||0);if(v-points.at(-1)>=spacing&&v<d-.1&&points.length<40)points.push(v)}
 parts=rows(points);plan.beats=points;break}
 case '60fps-animation':patch.highRate=true;plan.frameBudgetMs=16.67;plan.frameCount=Math.round(d*60);break
 case 'accessible-animation':Object.assign(patch,{fx:{},zoom:false,graphic:null,highRate:false});break
 case 'page-transition-animation':patch.title=lines[0].slice(0,100);break
 }
 if(custom.includes(id)){
 let data=lines
 if(id==='countdown-video')data=Math.floor(nums(1,1,999)[0])
 if(id==='animation-principles')data=nums(1,1,10)[0]
 if(id==='generative-illustration')data=nums(1)[0]
 if(id==='javascript-animation')data=nums(1,1,30)[0]
 if(id==='particle-system')data=Math.round(nums(1,1,250)[0])
 if(id==='chart-animation')data=lines.slice(0,8).map(row=>{let [label,...v]=row.split(',');return [label,...numeric(v.join(','),2)]})
 if(id==='isometric-animation')data=nums().slice(0,6)
 if(id==='manim')data=nums(3,-100,100)
 if(id==='map-animation'){data=nums(4,-180,180);requireThat(Math.abs(data[0])<=90&&Math.abs(data[2])<=90,'Latitude must be within ±90.')}
 if(id==='audiogram'){requireThat(audio?.wave?.length,'Attach a newly imported audio file first.');data=audio.wave.slice(Math.floor((c.soundOffset||0)*20),Math.ceil(((c.soundOffset||0)+d)*20));requireThat(data.length,'Audio ends before this interval.')}
 patch.graphic={id,data}
 }
 if(id==='remotion-video')plan.frames=p.scenes.map(s=>({sourceFrame:Math.round(s.start*fps),frames:Math.round((s.end-s.start)*fps),caption:s.text,effects:s.fx||{}}))
 if(parts)plan.sequence=parts.map(s=>[s.start,s.end,s.title||s.text])
 else plan.changes=patch
 const outputs=typeof module==='undefined'?SkillExports:require('./outputs.js')
 file=outputs.make(id,lines,color,p,c)||file
 if(!file)attachment('json',plan)
 return {plan,parts,patch,file}
}
return {run,custom}
})()
if(typeof module!=='undefined')module.exports=SkillEngine
