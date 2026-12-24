const fs=require('node:fs')
const {list,groups}=require('./skills')
const {run}=require('./run')
const [cmd,id,filename,scene='1',text,dest]=process.argv.slice(2)
function main(){
 if(cmd==='skills'){
  if(id){if(!Object.hasOwn(groups,id))throw Error('Unknown skill');console.log(JSON.stringify(groups[id],null,2))}
  else for(const a of list)console.log(a.id+'\t'+a.title)
  return
 }
 if(!Object.hasOwn(groups,id)||!filename)throw Error('Usage: ./director skill ID state.json [scene-number] [input-text] [new-output-file]')
 const p=JSON.parse(fs.readFileSync(filename,'utf8'))
 if(!p.scenes[Number(scene)-1])throw Error('Select a scene starting at 1')
 const result=run(id,text??groups[id].example,p,Number(scene)-1)
 if(dest&&result.file)fs.writeFileSync(dest,result.file.content,{flag:'wx'})
 console.log(JSON.stringify(result.plan,null,2))
}
try{main()}catch(e){console.error(e.message);process.exitCode=1}
