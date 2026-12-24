import {Document,NodeIO} from '@gltf-transform/core'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,statSync} from 'node:fs'
import assert from 'node:assert/strict'
import RAPIER from '@dimforge/rapier3d-compat'
const d=new Document(),buffer=d.createBuffer(),io=new NodeIO()
const positions=d.createAccessor().setType('VEC3').setArray(new Float32Array([0,0,0,0,1,0,1,0,0])).setBuffer(buffer)
const mesh=d.createMesh().addPrimitive(d.createPrimitive().setAttribute('POSITION',positions))
d.createScene().addChild(d.createNode().setMesh(mesh))
const dir=mkdtempSync('checks/glb-')
await io.write(dir+'/a.glb',d)
execFileSync('./director',['optimize',dir+'/a.glb',dir+'/b.glb'],{stdio:'inherit'})
assert(statSync(dir+'/b.glb').size<=statSync(dir+'/a.glb').size)
const out=await io.read(dir+'/b.glb')
assert.equal(out.getRoot().listMeshes()[0].listPrimitives()[0].getAttribute('POSITION').getCount(),3)
await RAPIER.init()
const world=new RAPIER.World({x:0,y:-9.81,z:0})
world.createCollider(RAPIER.ColliderDesc.cuboid(4,.1,4))
const body=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(0,2,0))
world.createCollider(RAPIER.ColliderDesc.ball(.45).setRestitution(.8),body)
let hit=false,bounced=false
for(let i=0;i<150;i++){world.step();if(body.translation().y<.6)hit=true;if(hit&&body.linvel().y>1)bounced=true}
assert(bounced);world.free()
console.log('PASS GLB roundtrip and rigid-body collision')
