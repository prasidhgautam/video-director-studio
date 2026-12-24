import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {STLExporter} from 'three/addons/exporters/STLExporter.js'
import {OBJExporter} from 'three/addons/exporters/OBJExporter.js'
import {USDZExporter} from 'three/addons/exporters/USDZExporter.js'
import * as R from '@dimforge/rapier3d-compat'
import React from 'react'
import {createRoot} from 'react-dom/client'
import {Canvas,useFrame} from '@react-three/fiber'
import './outputs.js'
const $=id=>document.getElementById(id),view=$('viewport'),note=t=>$('notice').textContent=t
const query=new URLSearchParams(location.search)
const canvas=document.createElement('canvas'),root=document.createElement('div')
view.append(canvas,root);root.style.height='100%'
const renderer=new T.WebGLRenderer({canvas,antialias:true})
renderer.xr.enabled=true
const controlsScene=new T.Scene(),camera=new T.PerspectiveCamera(43,1,.05,200)
camera.position.set(0,1,6)
const controls=new OrbitControls(camera,canvas)
controls.enableDamping=true
function resize(){const w=view.clientWidth,h=view.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()}
new ResizeObserver(resize).observe(view);resize()
controlsScene.background=new T.Color(0x111729)
const key=new T.DirectionalLight(0xffefc9,4)
key.position.set(4,5,4)
const material=new T.MeshStandardMaterial({color:0x8fe0b2,metalness:.28,roughness:.26})
let object=new T.Mesh(new T.TorusKnotGeometry(.88,.26,160,20),material)
const ball=new T.Mesh(new T.SphereGeometry(.45),material),floor=new T.GridHelper(12,24,0x548690,0x223953)
floor.position.y=-1.5
const field=new T.Mesh(new T.PlaneGeometry(4,4),new T.ShaderMaterial({uniforms:{time:{value:0}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:require('./outputs.js').fragment}))
controlsScene.add(key,new T.HemisphereLight(0xdbebff,0x354a74,2),object,ball,floor,field)
let mode='orbit',world,body,acc=0,last=0,times=[],sound,listener
function Box(){
 const ref=React.useRef()
 useFrame((_,dt)=>{ref.current.rotation.y+=dt;ref.current.rotation.x+=dt*.4})
 return React.createElement('mesh',{ref},React.createElement('icosahedronGeometry',{args:[1.7,0]}),React.createElement('meshNormalMaterial'))
}
const react=createRoot(root)
function select(m){
 mode=m;root.hidden=m!=='react';canvas.hidden=!root.hidden
 react.render(m==='react'?React.createElement(Canvas,null,React.createElement(Box)):null)
 object.visible=m==='orbit';field.visible=m==='field';ball.visible=m==='physics'
 $('anchor').hidden=m!=='orbit';floor.visible=m!=='field'
 if(m==='react')$('stats').textContent='React Three Fiber · useFrame'
}
for(const m of ['orbit','react','field'])$(m).onclick=()=>select(m)
$('physics').onclick=async()=>{
 if(!world){
 await R.init();world=new R.World({x:0,y:-9.81,z:0});world.timestep=1/60
 world.createCollider(R.ColliderDesc.cuboid(6,.1,6).setTranslation(0,-1.6,0))
 body=world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(0,1.6,0))
 world.createCollider(R.ColliderDesc.ball(.45).setRestitution(.83),body)
 }
 body.setTranslation({x:0,y:1.6,z:0},true);body.setLinvel({x:0,y:0,z:0},true);select('physics')
}
$('anchor').textContent=query.get('label')||'Object'
renderer.setAnimationLoop(ms=>{
 const dt=Math.max(0,Math.min(.1,(ms-last)/1000));last=ms
 if(mode==='react')return
 if(!renderer.xr.isPresenting)controls.update()
 field.material.uniforms.time.value=ms*.001
 object.rotation.y+=dt*.5
 if(mode==='physics'){
 acc+=dt;while(acc>=1/60){world.step();acc-=1/60}ball.position.copy(body.translation())
 }
 renderer.render(controlsScene,camera)
 const pos=new T.Vector3(.8,.9,0).applyMatrix4(object.matrixWorld).project(camera)
 $('anchor').style.left=(pos.x+1)*50+'%';$('anchor').style.top=(1-pos.y)*50+'%'
 times.push(dt*1000);if(times.length>60)times.shift()
 const info=renderer.info
 $('stats').textContent=mode+' · '+info.render.calls+' calls · '+info.render.triangles+' triangles · '+info.memory.textures+' textures · '+(times.reduce((a,b)=>a+b,0)/times.length).toFixed(1)+' ms/frame'
})
$('xr').onclick=async()=>{
 try{if(!await navigator.xr?.isSessionSupported('immersive-vr'))return note('Immersive VR unavailable on this device.')
 select('orbit');await renderer.xr.setSession(await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor']}))}
 catch(e){note(e.message)}
}
$('audio').onclick=async()=>{
 try{
 const f=$('soundFile').files[0];if(!f)return note('Choose an authorized local audio file.')
 if(!listener){listener=new T.AudioListener();camera.add(listener)}
 await listener.context.resume()
 if(sound?.isPlaying){sound.pause();return}
 if(!sound){sound=new T.PositionalAudio(listener);sound.setRefDistance(2);sound.position.x=1.5;object.add(sound);sound.setBuffer(await listener.context.decodeAudioData(await f.arrayBuffer()))}
 sound.play()
 }catch(e){note(e.message)}
}
$('soundFile').onchange=()=>{if(sound){sound.stop();sound.removeFromParent();sound=null}}
$('model').onchange=async()=>{
 try{
 const f=$('model').files[0];if(!f)return
 const data=await f.arrayBuffer(),dv=new DataView(data)
 if(dv.getUint32(0,true)!==0x46546c67)throw Error('Choose a GLB file')
 const json=JSON.parse(new TextDecoder().decode(new Uint8Array(data,20,dv.getUint32(12,true))))
 if([...(json.buffers||[]),...(json.images||[])].some(x=>x.uri))throw Error('Embed all buffers and images.')
 const asset=await new GLTFLoader().parseAsync(data,'')
 if(sound){sound.removeFromParent();asset.scene.add(sound)}
 object.removeFromParent();object=asset.scene;controlsScene.add(object)
 const bounds=new T.Box3().setFromObject(object)
 controls.target.copy(bounds.getCenter(new T.Vector3()))
 camera.position.copy(controls.target).add(new T.Vector3(0,0,bounds.getSize(new T.Vector3()).length()*1.55))
 select('orbit');note('Loaded '+f.name)
 }catch(e){note(e.message)}
}
$('export').onclick=async()=>{
 try{
 const type=$('format').value
 const attached=sound?.parent===object
 if(attached)object.remove(sound)
 const copy=object.clone()
 if(attached)object.add(sound)
 copy.visible=true;copy.updateMatrixWorld()
 const bytes=type==='GLB'?await new GLTFExporter().parseAsync(copy,{binary:true}):type==='OBJ'?new OBJExporter().parse(copy):type==='STL'?new STLExporter().parse(copy,{binary:true}):await new USDZExporter().parseAsync(copy)
 const link=document.createElement('a');link.download='director.'+type.toLowerCase();link.href=URL.createObjectURL(new Blob([bytes]));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);note('Exported '+type)
 }catch(e){note(e.message)}
}
select('orbit')
if(query.get('skill')==='threejs-react-three-fiber')select('react')
if(query.get('skill')==='shader-glsl')select('field')
if(query.get('skill')==='threejs-physics')$('physics').click()
$('capture').onclick=()=>{
 try{
 const surface=mode==='react'?root.querySelector('canvas'):canvas
 const stream=surface.captureStream(30),parts=[]
 const recorder=new MediaRecorder(stream,{mimeType:'video/webm'})
 recorder.ondataavailable=e=>parts.push(e.data)
 recorder.onstop=()=>{
 stream.getTracks().forEach(t=>t.stop())
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(parts,{type:'video/webm'}));a.download='director-3d.webm';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 $('capture').disabled=false;note('Import the muted WebM under Project media in the editor. Review it as a cutaway.')
 }
 recorder.start();$('capture').disabled=true;note('Capturing five seconds. Keep this tab visible.')
 setTimeout(()=>recorder.stop(),5000)
 }catch(e){note(e.message)}
}
