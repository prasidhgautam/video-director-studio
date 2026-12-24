// Shared by the browser monitor and the offline renderer.
const SkillGraphics=(()=>{
let land=typeof module==='undefined'?null:require('./land.json')
const allowed=typeof module==='undefined'?SkillEngine.custom:require('./run.js').custom
function validate(g){
 if(g==null)return true
 if(!allowed.includes(g.id)||JSON.stringify(g).length>500000)return false
 const d=g.data,finite=x=>Number.isFinite(x)&&Math.abs(x)<=1e6
 switch(g.id){
 case 'particle-system':return Number.isInteger(d)&&d>0&&d<=250
 case 'countdown-video':case 'animation-principles':case 'generative-illustration':case 'javascript-animation':return finite(d)
 case 'chart-animation':return Array.isArray(d)&&d.length<=8&&d.length>0&&d.every(a=>Array.isArray(a)&&a.length===3&&typeof a[0]==='string'&&a.slice(1).every(finite))
 case 'isometric-animation':case 'audiogram':case 'manim':case 'map-animation':return Array.isArray(d)&&d.length>0&&d.every(finite)&&(!['manim','map-animation'].includes(g.id)||d.length===(g.id==='manim'?3:4))
 default:return Array.isArray(d)&&d.length>0&&d.length<=40&&d.every(s=>typeof s==='string'&&s.length<=2000)
 }
}
function draw(x,c,q){
 if(!c.graphic)return
 const {id,data:d}=c.graphic,w=x.canvas.width,h=x.canvas.height,u=Math.min(w,h)/100,A=c.color||'#c2f67b',B='#161e2b',W='#fff',tau=Math.PI*2
 const l=Math.min(1,q*1.25),e=l*l*(3-2*l),each=(n,f)=>{for(let i=0;i<n;i++)f(i)}
 if(id==='ascii-animation'){
 const pixels=x.getImageData(0,0,w,h).data
 x.save();x.fillStyle=B;x.fillRect(0,0,w,h);x.fillStyle=A;x.font=(w/56)+'px monospace';x.textBaseline='top'
 for(let y=0;y<h;y+=Math.ceil(w/60))for(let z=0;z<w;z+=Math.ceil(w/85)){
 const i=4*(y*w+z),b=(pixels[i]*.3+pixels[i+1]*.59+pixels[i+2]*.11)/256
 x.fillText(d[0][Math.floor(b*d[0].length)]||' ',z,y)}
 x.restore();return
 }
 x.save();x.translate(w/2,h/2);x.scale(u,u)
 function box(a,b,s,r,col=B){x.fillStyle=col;x.fillRect(a,b,s,r)}
 function circle(a,b,r,col=A){x.fillStyle=col;x.beginPath();x.arc(a,b,r,0,tau);x.fill()}
 function txt(s,a,b,size=5,col=W,max=80){x.fillStyle=col;x.textAlign='center';x.textBaseline='middle';x.font='bold '+size+'px Arial';x.fillText(s,a,b,max)}
 function path(pts,col=A,width=.7,fill=false){x.beginPath();for(const p of pts)x.lineTo(...p);x.strokeStyle=x.fillStyle=col;x.lineWidth=width;fill?x.fill():x.stroke()}
 function panel(){box(-45,-33,90,66,'#10151dee')}
 switch(id){
 case 'countdown-video':circle(0,0,23,B);txt(String(Math.ceil((1-q)*d)),0,0,22,A,37);x.strokeStyle=A;x.lineWidth=2;x.beginPath();x.arc(0,0,23,-tau/4,tau*(.75-q));x.stroke();break
 case 'text-message-animation':{
 const n=Math.min(d.length,Math.floor(q*d.length)+1),start=Math.max(0,n-5)
 for(let j=start;j<n;j++){const y=(j-start)*14-28,a=j%2?8:-8;box(a-32,y-5,64,11,j%2?A:B);txt(d[j],a,y,4,j%2?B:W,60)}break}
 case 'animation-principles':{const y=-20*Math.abs(Math.sin(q*Math.PI*4))*(1-q)*d/5;box(-36,18,72,.8);circle(-33+66*e,13+y,5);break}
 case 'generative-illustration':panel();circle(14,5-18*e,10,A);each(5,j=>{const pts=[[-45,33]];each(91,k=>pts.push([k-45,2+5*j+Math.sin(d+j+k*.13+q*j)*5]));path([...pts,[45,33]],['#ffe1ac','#fba775','#b05a69','#663650','#302346'][j],0,true)});break
 case 'chart-animation':{
 panel();const max=Math.max(1,...d.flatMap(r=>r.slice(1))),bars=d.map(([s,a,b])=>[s,a+(b-a)*e]).sort((a,b)=>b[1]-a[1])
 bars.forEach(([s,v],j)=>{const y=-27+(j+.5)*54/d.length;txt(s,-30,y,3.7,W,24);box(-16,y-2,47*v/max,4,A);txt(v.toFixed(1),37,y,3,W,11)});break}
 case 'diagram-animation':{const n=Math.min(5,d.length);panel();each(n,j=>{if(q*n<j)return;const y=(j-(n-1)/2)*12;if(j)path([[0,y-8],[0,y-4]]);box(-24,y-4,48,8,A);txt(d[j],0,y,4,B,45)});break}
 case 'isometric-animation':{const n=Math.min(6,d.length),m=Math.max(1,...d);each(n,j=>{const a=(j-(n-1)/2)*14,y=18,z=38*e*d[j]/m;path([[a-7,y-z],[a,y+4-z],[a,y+4],[a-7,y]],'#377775',1,true);path([[a+7,y-z],[a,y+4-z],[a,y+4],[a+7,y]],'#22445a',1,true);path([[a-7,y-z],[a,y-4-z],[a+7,y-z],[a,y+4-z]],A,1,true)});break}
 case 'whiteboard-animation':box(-45,-34,90,68,'#fff9ec');d.slice(0,5).forEach((s,i)=>{const r=Math.min(1,Math.max(0,q*Math.min(d.length,5)-i));if(r){txt(s.slice(0,Math.ceil(s.length*r)),0,i*12-24,5,B);path([[-27,i*12-20],[-27+54*r,i*12-20]],'#de782b')}});break
 case 'map-animation':{panel();if(land)for(const polygon of land)path(polygon.map(([a,b])=>[a*.23,-b*.23]),'#587985',1,true)
 const [y,a,Y,b]=d;const p=[a*.23,-y*.23],r=[b*.23,-Y*.23]
 const pts=[];each(Math.floor(q*80)+1,k=>{const t=k/80;pts.push([p[0]+(r[0]-p[0])*t,p[1]+(r[1]-p[1])*t-8*Math.sin(t*Math.PI)])});path(pts);circle(...p,1);circle(...pts.at(-1),1.6,W);break}
 case 'manim':{panel();path([[-40,0],[40,0]],W,.2);path([[0,-20],[0,20]],W,.2)
 const points=Array.from({length:151},(_,j)=>{const v=j/25-3;return [v*12,d[0]*v*v+d[1]*v+d[2]]}),m=Math.max(1,...points.map(k=>Math.abs(k[1])))
 path(points.slice(0,1+Math.round(e*150)).map(([a,b])=>[a,-18*b/m]));txt('y = '+d[0]+'x² + '+d[1]+'x + '+d[2],0,26,5);break}
 case 'audiogram':box(-44,-12,88,24,B);each(80,k=>{const v=Math.max(.4,9*d[Math.floor(k*d.length/80)]);box(k*1.05-42,-v,.8,2*v,k/80<=q?A:W)});break
 case 'glassmorphism':box(-41,-12,82,24,'#222b435e');box(-41,-12,82,.6,'#ffffffaa');path([[-41+81*q,-11],[-45+81*q,11]],'#ffffff33',3);txt(d[0],0,0,7);break
 case 'javascript-animation':circle(30*Math.cos(tau*d*q),30*Math.sin(tau*d*q),5);break
 case 'lottie-animation':x.globalAlpha=e;circle(0,0,22.5);break
 case 'svg-animation':x.lineWidth=1.6;x.strokeStyle=A;x.setLineDash([120]);x.lineDashOffset=120*(1-q);x.beginPath();x.moveTo(-36,12);x.quadraticCurveTo(-16,-20,0,0);x.quadraticCurveTo(16,20,36,-12);x.stroke();break
 case 'particle-system':each(d,j=>circle((j*.61803%1-.5)*w/u,(.5-(j*.372+q*(.5+j%4*.25))%1)*h/u,.3+j%5*.17,j%2?A:W));break
 case 'shader-glsl':each(46,j=>{const k=.5+.5*Math.cos(32*(45-j)/90-q*6);circle(0,0,46-j,'rgb('+Math.round(33+k*138)+','+Math.round(56+k*128)+',184)')});break
 }
 x.restore()
}
return {draw,validate,setLand:data=>land=data}
})()
if(typeof module!=='undefined')module.exports=SkillGraphics
