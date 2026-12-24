const fs=require('node:fs'), {list,groups}=require('./skills'),reviews=require('../scripts/skill-checks.json')
const assert=require('node:assert/strict')
assert.equal(list.length,73)
const verify=process.argv.includes('--check')
function write(file,s){
 if(verify)assert.equal(fs.readFileSync(file,'utf8'),s,file+' needs regeneration')
 else fs.writeFileSync(file,s)
}
let guide='# Standalone skills\n\nEach entry is a local workflow in the master skill. Select a scene and open **73 skills**. Replace the example input before applying it. A plan, scene change, file or interactive lab opens according to the task. The original names identify compatible tasks. The last column states important differences.\n'
const index=[]
for(const category of new Set(list.map(a=>a.category))){
 guide+='\n## '+category+'\n\n| Skill | Operation | Scope |\n|---|---|---|\n'
 for(const a of list.filter(x=>x.category===category)){
 const {id,title,help,limit,example}=a
 assert(reviews[id])
 let output=category==='3D lab'?'Open 3D lab from the workbench. Use the shared lab for preview and exchange.':category==='Story & campaigns'||['reverse-any-video','beat-sync-editing','hop-studio-motion'].includes(id)?'Review the proposed shot times and captions. Applying a sequence replaces the selected source interval. Undo restores it.':'Check the live result panel. Save the generated file or apply the available scene settings. Planning records do not add visual effects.'
 const path='skills/'+id
 if(!verify)fs.mkdirSync(path,{recursive:true})
 const summary=title+' in Video Director. '+help
 const info=['---','name: '+id,'description: '+JSON.stringify(summary),'---','','# '+title,'',help,'','## Run locally','','Select a scene in the standalone Studio, open the skill workbench and choose **'+title+'**. '+output,'','Example input','','```text',example,'```','','Use the bundle root for CLI previews. Replace FILE with the project state path. The command reads the project without changing approvals.','','```bash','./director skill '+id+' FILE 1','```','','## Review','',reviews[id],limit?'\n'+limit:'','Leave approval to the reviewer. See the [master workflow](../../SKILL.md) for handoff.',''].join('\n')
 write(path+'/SKILL.md',info)
 guide+='| ['+id+'](../'+path+'/SKILL.md) | '+help.replaceAll('|',' / ')+' | '+(limit||title)+' |\n'
 index.push({id,title,category,limit})
 }
}
write('references/skills.md',guide)
write('references/skills.json',JSON.stringify(index,null,2)+'\n')
console.log('73 local manuals matched their handlers')
