const {createCanvas}=require('../studio/node_modules/@napi-rs/canvas'),{spawnSync}=require('child_process')
const c=createCanvas(360,640),g=c.getContext('2d')
function ellipse(x,y,w,h,col){g.fillStyle=col;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill()}
function balloon(x,y,s){
g.save();g.translate(x,y);g.scale(s,s)
g.strokeStyle='#442337';g.lineWidth=1
for(let i of [-1,1]){g.beginPath();g.moveTo(i*20,36);g.lineTo(i*7,69);g.stroke()}
g.fillStyle='#60313a';g.fillRect(-8,65,16,10)
for(let j=4;j>=1;j--){
let w=j*13;g.fillStyle=['','#f34c26','#ffcb79','#d93724','#ffe4ab'][j]
g.beginPath();g.moveTo(0,-60);g.bezierCurveTo(w*1.45,-60,w*1.26,17,w*.18,54);g.lineTo(-w*.18,54);g.bezierCurveTo(-w*1.26,17,-w*1.45,-60,0,-60);g.fill()
}
g.fillStyle='#452335';g.fillRect(-10,53,20,4);g.restore()}
for(const ref of [false,true]){
let frames=[]
for(let f=0;f<216;f++){
let t=f/24,i=ref?(t<2.5?0:t<6?1:2):0
const colors=(ref?[['#07102a','#142652','#244267'],['#ad3723','#ff7947','#ffcc77'],['#061b26','#08424e','#29726f']]:[['#316aab','#ffac8f','#ffdf98']])[i]
let sky=g.createLinearGradient(0,0,0,460);colors.forEach((x,j)=>sky.addColorStop(j/2,x));g.fillStyle=sky;g.fillRect(0,0,360,640)
ellipse(266,310-t*3,54,54,'#fff3bf')
for(let j=0;j<16;j++)ellipse((j*182.7+t*2)%550-75,50+(j*57)%225,40+j*2,1+j%3,'#fff6dd45')
for(let j=0;j<6;j++){
g.fillStyle=['#dc9480','#bf7370','#90536a','#623f60','#343252','#181e36'][j]
g.beginPath();g.moveTo(0,640)
for(let x=0;x<=360;x++){
let a=x+t*(j+1)*3+j*82
g.lineTo(x,350+j*45+36*Math.sin(a*.018)+13*Math.sin(a*.045)+4*Math.cos(a*.12)+1.6*Math.sin(a*.7))}
g.lineTo(360,640);g.fill()}
balloon(282-t*4,265-t*6,.31);balloon(54+t*3,315-t*8,.2)
balloon(110+t*11,268-t*14+4*Math.sin(t),ref?[.55,1.62,.78][i]:1+t*.035)
if(ref){g.textAlign='center';g.fillStyle='#fff';g.font='bold 32px Arial';g.fillText(['DAWN','DRIFT','DUSK'][i],180,480);g.fillRect(135,496,90,2)}
frames.push(c.toBuffer('image/jpeg',92))
}
let r=spawnSync('ffmpeg',['-y','-v','error','-f','image2pipe','-framerate','24','-i','-','-an','-c:v','libx264','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart','Studio samples/'+(ref?'Pacing reference':'Balloon flight')+'.mp4'],{input:Buffer.concat(frames)})
if(r.status)throw Error(String(r.stderr))
}
