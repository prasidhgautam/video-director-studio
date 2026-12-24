'use strict'
const skillList=$('skillList'),desk=$('desk'),skillInput=$('skillInput')
let draft
function refreshSkills(){
 const needle=$('findSkill').value.toLowerCase()
 const items=DirectorSkills.list.filter(a=>(a.id+' '+a.title+' '+a.category).toLowerCase().includes(needle))
 skillList.replaceChildren()
 for(const cat of new Set(items.map(a=>a.category))){
 const group=document.createElement('optgroup');group.label=cat
 for(const a of items.filter(a=>a.category===cat))group.append(new Option(a.title,a.id))
 skillList.append(group)
 }
 if(items.length)skillList.selectedIndex=0
 $('skillCount').textContent=items.length+' of 73'
 chooseSkill()
}
function chooseSkill(){
 const a=DirectorSkills.groups[skillList.value]
 $('skillPanel').hidden=!a
 if(!a)return
 $('skillTitle').textContent=a.title;$('skillCode').textContent=a.id
 $('skillHelp').textContent=a.help;$('skillLimit').textContent=a.limit
 const c=scene()
 skillInput.value=c.lastSkill===a.id?c.skillInput:a.example
 $('variation').hidden=a.id!=='hop-studio-motion'
 $('labLink').hidden=a.category!=='3D lab'&&a.id!=='shader-glsl'
 $('optimizeHint').hidden=a.id!=='threejs-asset-pipeline'
 $('ffmpegHint').hidden=a.id!=='ffmpeg-skill'
 previewSkill()
}
function previewSkill(){
 draft=null
 $('skillApply').disabled=true;$('skillSave').disabled=true
 try{
 draft=SkillEngine.run(skillList.value,skillInput.value,p,index,+$('variation').value)
 $('skillOutput').textContent=JSON.stringify(draft.plan,null,2)
 $('skillApply').disabled=!!draft.lab
 $('skillApply').textContent=draft.parts?'Replace scene with '+draft.parts.length+' shots':JSON.stringify(draft.patch)===JSON.stringify({fx:scene().fx||{}})?'Save inputs to scene':'Apply to scene'
 $('skillSave').disabled=!draft.file
 $('skillSave').textContent=draft.file?'Save .'+draft.file.ext:'Save'
 }catch(e){$('skillOutput').textContent=e.message}
}
$('skillOpen').onclick=()=>{stop();if(!skillList.length)refreshSkills();else chooseSkill();desk.showModal()}
$('skillClose').onclick=()=>desk.close()
$('findSkill').oninput=refreshSkills;skillList.onchange=chooseSkill;skillInput.oninput=previewSkill
$('variation').onchange=previewSkill
$('skillApply').onclick=()=>{
 if(!draft)return
 const fields={lastSkill:skillList.value,skillInput:skillInput.value,ok:false}
 desk.close()
 if(draft.parts){
 stop();remember();p.scenes.splice(index,1,...draft.parts.map(s=>({...s,...fields})));changed();select(index)
 }else edit({...draft.patch,...fields})
}
$('skillSave').onclick=()=>{
 if(!draft?.file)return
 const a=document.createElement('a')
 a.download=skillList.value+'.'+draft.file.ext
 a.href=URL.createObjectURL(new Blob([draft.file.content],{type:'application/octet-stream'}));a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),4000)
}
$('labLink').onclick=()=>window.open('/lab?skill='+encodeURIComponent(skillList.value)+'&label='+encodeURIComponent(skillList.value==='threejs-labels'?skillInput.value:'Object'),'_blank','noopener')
$('clearGraphic').onclick=()=>edit({graphic:null,highRate:false,lastSkill:'',skillInput:''})
api('/land.json').then(data=>{SkillGraphics.setLand(data);if(p&&v.readyState>=2)paint()}).catch(error)
