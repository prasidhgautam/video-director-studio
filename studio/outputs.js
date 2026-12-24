const SkillExports=(()=>{
const fragment='uniform float time; varying vec2 vUv; void main(){ vec2 p=vUv-.5; float k=.5+.5*cos(32.*length(p)-time*3.); gl_FragColor=vec4(.13+.54*k,.22+.5*k,.72,1.); }'
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function make(id,lines,color,p,c){
 const seconds=c.end-c.start,title=esc(lines[0]),file=(ext,content)=>({ext,content})
 const page=body=>file('html','<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Director preview</title><style>body{background:#121820;color:white;font: bold 5vw system-ui;margin:0;text-align:center}main{height:100vh;display:grid;place-items:center}button{padding:.6em 1em;border:0;border-radius:1em;background:'+color+';font-size:.5em;cursor:pointer;transition:transform .2s}button:hover{transform:scale(1.1)}button:active{transform:scale(.92)}@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}</style>'+body)
 switch(id){
 case 'shader-glsl':return file('frag',fragment)
 case 'slideshow':case 'page-transition-animation':return page('<main>'+lines.map(s=>'<section hidden>'+esc(s)+'</section>').join('')+'<div><button onclick="go(-1)">←</button> <button onclick="go(1)">→</button></div></main><script>let i=0,a=document.querySelectorAll("section");function go(n){a[i].hidden=true;i=(i+n+a.length)%a.length;a[i].hidden=false;if(!matchMedia("(prefers-reduced-motion:reduce)").matches)a[i].animate([{opacity:0,transform:"translateX(8vw)"},{opacity:1,transform:"none"}],400)}go(0);onkeydown=e=>{if(e.key==="ArrowRight")go(1);if(e.key==="ArrowLeft")go(-1)}</script>')
 case 'gsap-web':return page('<main style="position:sticky;top:0"><div>'+title+'</div></main><div style="height:180vh"></div><script>let x=document.querySelector("main div");if(!matchMedia("(prefers-reduced-motion:reduce)").matches){let a=x.animate([{transform:"translateY(30vh)",opacity:.25},{transform:"translateY(-20vh)",opacity:1}],1000);a.pause();onscroll=()=>a.currentTime=1000*scrollY/(document.body.scrollHeight-innerHeight)}</script>')
 case 'micro-interaction':return page('<main><button aria-pressed="false" onclick="this.setAttribute(\'aria-pressed\',this.getAttribute(\'aria-pressed\')!==\'true\')">'+title+'</button></main><style>[aria-pressed=true]::after{content:" ✓"}</style>')
 case 'javascript-animation':return page('<main><canvas width="600" height="600" style="width:70vmin"></canvas></main><script>let x=document.querySelector("canvas").getContext("2d");function draw(t){x.clearRect(0,0,600,600);let a=t*'+(Number(lines[0])*Math.PI*2/(seconds*1000))+';x.fillStyle="'+color+'";x.beginPath();x.arc(300+210*Math.cos(a),300+210*Math.sin(a),35,0,7);x.fill();if(!matchMedia("(prefers-reduced-motion:reduce)").matches)requestAnimationFrame(draw)}draw(0)</script>')
 case 'after-effects':return file('jsx','(function(){if(!app.project)app.newProject();app.beginUndoGroup("Studio titles");try{var comp=app.project.items.addComp("Director",'+[p.width,p.height,1,seconds,30].join(',')+');var layer=comp.layers.addText('+JSON.stringify(lines[0])+');var opacity=layer.property("ADBE Transform Group").property("ADBE Opacity");opacity.setValueAtTime(0,0);opacity.setValueAtTime('+Math.min(seconds/2,.45)+',100);}finally{app.endUndoGroup();}})();')
 case 'svg-animation':return file('svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200"><path d="M20 160 Q120 0 200 100 T380 40" fill="none" stroke="'+color+'" stroke-width="8" stroke-dasharray="560"><animate attributeName="stroke-dashoffset" from="560" to="0" dur="'+seconds+'s" fill="freeze"/></path></svg>')
 case 'lottie-animation':{
 const op=Math.ceil(seconds*30),k=v=>({a:0,k:v})
 return file('json',JSON.stringify({v:'5.9.0',fr:30,ip:0,op,w:400,h:400,assets:[],layers:[{ty:4,ind:1,ip:0,op,st:0,sr:1,ks:{a:k([0,0,0]),s:k([100,100,100]),p:k([200,200,0]),r:k(0),o:{a:1,k:[{t:0,s:[0],e:[100],i:{x:[.5],y:[1]},o:{x:[.5],y:[0]}},{t:op-1,s:[100]}]}},shapes:[{ty:'el',d:1,p:k([0,0]),s:k([180,180])},{ty:'fl',o:k(100),c:k([...color.slice(1).match(/../g).map(v=>parseInt(v,16)/255),1]),r:1}]}]}))}
 }
}
return {make,fragment}
})()
if(typeof module!=='undefined')module.exports=SkillExports
