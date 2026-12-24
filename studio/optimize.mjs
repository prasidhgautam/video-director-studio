import {NodeIO} from '@gltf-transform/core'
import {ALL_EXTENSIONS} from '@gltf-transform/extensions'
import {dedup,prune,weld} from '@gltf-transform/functions'
import {readFile,writeFile} from 'node:fs/promises'
const [source,destination]=process.argv.slice(2)
if(!source||!destination)throw Error('Use ./director optimize input.glb output.glb')
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS)
const input=await readFile(source)
const doc=await io.readBinary(input)
if(doc.getRoot().listExtensionsRequired().length)throw Error('Use a self-contained GLB with no required extensions.')
await doc.transform(dedup(),weld(),prune())
const data=await io.writeBinary(doc)
await io.readBinary(data)
const best=data.length<input.length?data:input
await writeFile(destination,best,{flag:'wx'})
console.log(input.length,'bytes to',best.length,'bytes',best===input?'(retained original)':'(optimized)')
