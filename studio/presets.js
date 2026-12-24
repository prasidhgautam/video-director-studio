// Original Studio recipes. Each family uses named combinations of motion, shape and layout.
const StudioFX=(()=>{
const graphics=typeof module==='undefined'?SkillGraphics:require('./graphics')
const catalog=[],categories={}
const inks=['#c2f67b','#ff936e','#b2adff','#6ee4ea','#ffda70']
function set(group,slot,forms,moves){
 const rows=forms.split('|'),cols=moves.split('|')
 categories[group]=[]
 rows.forEach((form,i)=>cols.forEach((move,j)=>{
 const item={id:slot+'-'+i+j,group,slot,i,j,name:form+' · '+move,color:inks[(i+2*j)%5]}
 categories[group].push(item);catalog.push(item)
 }))
}
set('Captions','caption','Pill|Marker|Underline|Outline|Ribbon','Lift|Bounce|Type|Word focus')
set('Motion graphics','motion','Orbit|Compass|Equalizer|Crosshair|Fan','Trace|Bloom|Glide|Twist|Pulse')
set('Opening hooks','hook','Headline|Question|Countdown|Spotlight','Snap|Cascade|Tilt|Punch|Slide')
set('Transitions','transition','Curtain|Iris|Blinds|Diagonal|Tiles','Ink|Flash|Accent|Duotone|Spectrum')
set('Lower thirds','lower','Byline|Nameplate|Ticker|Bracket|Monogram','Wipe|Rise|Swing')
set('Kinetic type','type','Stack|Stretch|Arc|Echo|Flip','Float|Rush|Bounce|Reveal')
set('Product showcases','product','Viewfinder|Pedestal|Halo|Price tag|Feature pin','Dawn|Drift|Spin')
set('Infographics','chart','Gauge|Bars|Dot matrix|Trend|Progress','Grow|Spring|Steps')
set('Calls to action','cta','Capsule|Arrow|Ticket|Outline|Flag','Blink|Nudge|Pop')
set('Logo reveals','logo','Seal|Square|Diamond|Rings|Shutter','Scale|Turn')
set('Backgrounds','background','Starfield|Grid|Waves|Rays|Bubbles','Still drift|Flow|Surge')
set('Camera','camera','Push|Pull|Truck|Rise|Roll','Linear|Smooth|Ease out')
set('Colour grades','grade','Honey|Glacier|Rose|Silver|Forest','Soft|Classic|Deep')
const index=Object.fromEntries(catalog.map(a=>[a.id,a]))
const clamp=x=>Math.max(0,Math.min(1,x)),tau=2*Math.PI
function valid(c){
 if(c.fx===undefined)c={...c,fx:{}}
 return !!c.fx&&Object.entries(c.fx).every(([slot,id])=>typeof id==='string'&&index[id]?.slot===slot)
 &&(!c.color||/^#[a-fA-F0-9]{6}$/.test(c.color))&&['Arial','Georgia','Courier New',undefined].includes(c.font)
 &&(c.title===undefined||typeof c.title==='string'&&c.title.length<=100)
 &&(c.speed===undefined||[.5,1,1.5,2].includes(c.speed))
 &&(c.value===undefined||Number.isFinite(c.value)&&c.value>=0&&c.value<=100)
}
function draw(ctx,source,c,time,picture){
 const w=ctx.canvas.width,h=ctx.canvas.height,u=Math.min(w,h)/100,fx=c.fx||{}
 const t=Math.max(0,time-c.start),q=clamp(t/(c.end-c.start)),z=t*(c.speed||1)
 const accent=a=>c.color||a.color,ink='#10131b',white='#ffffff',font=c.font||'Arial'
 function rect(x,y,b,d,color,r=0){
 ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,b,d,r);ctx.fill()
 }
 function ring(x,y,r,color,size=0,portion=1){
 ctx.beginPath();ctx.arc(x,y,r,-tau/4,tau*(portion-.25))
 if(size){ctx.lineWidth=size;ctx.strokeStyle=color;ctx.stroke()}else{ctx.fillStyle=color;ctx.fill()}
 }
 function line(x,y,X,Y,color,b=1){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.strokeStyle=color;ctx.lineWidth=b;ctx.stroke()}
 function text(s,x,y,size,col=white,limit=87,outline=false){
 ctx.font='bold '+size+'px "'+font+'"';ctx.textAlign='center';ctx.textBaseline='middle'
 if(outline){ctx.lineWidth=.8;ctx.lineJoin='round';ctx.strokeStyle=ink;ctx.strokeText(s,x,y,limit)}
 ctx.fillStyle=col;ctx.fillText(s,x,y,limit)
 }
 const each=(n,f)=>{for(let k=0;k<n;k++)f(k)}
 ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h)
 ctx.save();ctx.translate(w/2,h/2)
 if(fx.camera){
 const {i,j}=index[fx.camera],v=[q,q*q*(3-2*q),1-(1-q)**3][j],a=1+[.25*v,.25*(1-v),.24,.22,.3][i]
 if(i===4)ctx.rotate((v-.5)*.16)
 ctx.translate(i===2?w*.2*(v-.5):0,i===3?h*.18*(v-.5):0);ctx.scale(a,a)
 }
 if(c.zoom)ctx.scale(1.11111,1.11111)
 if(source){
 const ratio=Math.max(w/source.videoWidth,h/source.videoHeight)
 if(source.videoWidth)ctx.drawImage(source,-source.videoWidth*ratio/2,-source.videoHeight*ratio/2,source.videoWidth*ratio,source.videoHeight*ratio)
 else ctx.drawImage(source,-w/2,-h/2,w,h)
 }
 else{const g=ctx.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,'#1d3740');g.addColorStop(1,'#944b38');rect(-w/2,-h/2,w,h,g);each(6,k=>ring((k-3)*w/5,0,h*.21,'#fff4',2))}
 ctx.restore()
 if(fx.grade){
 const {i,j}=index[fx.grade],col=['#ffac50','#71baff','#ff7898','#bbbbbb','#7ee6a9'][i]
 ctx.save();ctx.globalCompositeOperation=i===3?'saturation':'soft-light';ctx.globalAlpha=[.35,.65,1][j];rect(0,0,w,h,col)
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=.07+j*.045;rect(0,0,w,h,col);ctx.restore()
 }
 graphics.draw(ctx,c,q)
 ctx.translate(w/2,h/2);ctx.scale(u,u)
 const W=w/u,H=h/u,label=(c.title||c.text||'').trim(),value=(c.value??72)/100
 for(const slot of ['background','image','motion','product','chart','logo','hook','type','lower','cta','caption','transition']){
 if(slot==='image'){
 if(picture){
 const scale=Math.min(80/picture.width,66/picture.height)*(fx.logo?.length?clamp(z*2.5):fx.product?(.85+.15*(1-(1-clamp(z/.5))**3)):1)
 ctx.drawImage(picture,-scale*picture.width/2,-scale*picture.height/2,scale*picture.width,scale*picture.height)
 }continue}
 const a=index[fx[slot]]||(slot==='caption'?{i:-1,j:0,color:white}:null)
 if(!a)continue
 const {i,j}=a,A=accent(a),p=clamp(z/(.36+j*.09)),e=1-(1-p)**3,b=1-Math.cos(p*5)*Math.exp(-5*p)*(1-p),sin=Math.sin,cos=Math.cos
 ctx.save()
 switch(slot){
 case 'caption':{
 if(!c.text||time<c.on||time>=c.off)break
 const f=clamp((time-c.on)/(c.off-c.on)),s=clamp((time-c.on)*5*(c.speed||1)),words=c.text.trim().split(/\s+/)
 let str=j===2?c.text.slice(0,Math.ceil(c.text.length*clamp(f*1.5))):j===3?words[Math.min(words.length-1,Math.floor(f*words.length))]:c.text
 ctx.translate(0,H*(c.y/100-.5)+(i>=0&&j===0?5*(1-s)**2:0))
 if(j===1){const k=1-.28*cos(6*s)*(1-s);ctx.scale(k,k)}
 const rows=str.split('\n'),size=Math.min(6,16/rows.length),rh=size*1.25
 ctx.font='bold '+size+'px "'+font+'"'
 rows.forEach((row,n)=>{
 const y=(n-(rows.length-1)/2)*rh,L=Math.min(W*.88,ctx.measureText(row).width)+5
 if(i<=1||i===4)rect(-L/2,y-rh/2,L,rh,i===1?A:'#090c12cf',i===0?rh/2:.5)
 if(i===2)rect(-L/2,y+rh*.44,L,.6,A)
 if(i===4)rect(-L/2,y-rh/2,1.2,rh,A)
 text(row,0,y,size,i===1?ink:i===3||i===0?A:white,W*.88,i===2||i===3)
 });break}
 case 'transition':{
 const v=1-clamp(z/Math.min(.7,(c.end-c.start)*.8))
 if(!v)break
 const color=k=>[ink,white,A,k%2?ink:A,inks[k%5]][j]
 if(i===0)each(2,k=>rect(k?W/2-W*v/2:-W/2,-H/2,W*v/2,H,color(k)))
 if(i===1)each(4,k=>ring(0,0,Math.hypot(W,H)*v*(.52-.1*k),color(k)))
 if(i===2)each(9,k=>rect(-W/2,H*(k/9-.5),W*v,H/9+.1,color(k)))
 if(i===3){ctx.rotate(.45);const d=Math.hypot(W,H);each(5,k=>rect(-d/2,-d/2+k*d/5,d*v,d/5+.1,color(k)))}
 if(i===4)each(36,k=>rect(W*(k%6/6-.5),H*(Math.floor(k/6)/6-.5),W*v/6+.1,H*v/6+.1,color(k)))
 break}
 case 'background':{
 const m=z*[.25,1,2.5][j];ctx.globalAlpha=.38
 if(i===1)each(36,k=>{const x=(k-18)*10+m*3%10;line(x,-H/2,x,H/2,A,.25);line(-W/2,x,W/2,x,A,.25)})
 else if(i===2)each(10,k=>{for(let x=-W/2;x<W/2;x+=2){const y=X=>H*.23+k*2+sin(X*.06+m+k*.3)*6;line(x,y(x),x+2,y(x+2),A,.45)}})
 else if(i===3){ctx.rotate(m*.3);each(27,()=>{rect(0,0,W+H,1,A);ctx.rotate(tau/27)})}
 else each(45,k=>ring(W*((k*.618)%1-.5),H*(.5-(k*.283+m*.044)%1),i===0?.45+k%3*.25:2+k%7,A,i===4?.5:0))
 break}
 case 'motion':{
 ctx.translate(j===2?(e-1)*65:0,-H*.17)
 if(j===3)ctx.rotate(tau*e)
 const k=j===1?b:j===4?1+.14*sin(z*5):1;ctx.scale(k,k)
 ctx.rotate(z*.3);const n=[8,4,15,4,18][i]
 each(Math.ceil(n*(j===0?p:1)),l=>{
 ctx.save();if(i!==2)ctx.rotate(l*tau/n)
 if(i===0)ring(20,0,1+l*.22,A)
 if(i===1){line(0,0,20,0,A,.7);ring(20,0,2,white)}
 if(i===2){const v=3+9*(1+sin(l*.7+z*4));rect(l*3-22,-v/2,2,v,l%2?A:white,1)}
 if(i===3){line(12,0,21,0,A);ring(0,0,16,white,.3)}
 if(i===4)rect(5,0,9+l*.85,1.4,A)
 ctx.restore()});break}
 case 'hook':{
 ctx.translate(j===4?(e-1)*90:0,-H*.23+(j===1?(e-1)*15:0))
 if(j===2)ctx.rotate(-.09-(1-e)*.32)
 const k=j===0?b:j===3?1+.6*(1-e):1;ctx.scale(k,k)
 if(i===0)rect(-44,-7,88,14,ink,2)
 if(i===1)text('?',32,-7,23,A)
 if(i===2){ring(0,0,13,ink);ring(0,0,13,A,1,1-q)}
 if(i===3)ring(0,0,24,A)
 text(i===2?String(Math.max(1,Math.ceil(3*(1-q)))):label,0,0,i===2?14:10,i===3?ink:white,84,i!==3)
 break}
 case 'lower':{
 ctx.translate(-W*.43,H*.34+12*(j===1?1-e:0))
 if(j===2)ctx.rotate((e-1)*.3)
 if(j===0){ctx.beginPath();ctx.rect(-2,-11,90*e,22);ctx.clip()}
 if(i!==3)rect(0,-6,76,12,i===1?A:ink,i===4?6:0)
 if(i===0)rect(0,-6,1,12,A)
 if(i===2)rect(0,5,76*q,1,A)
 if(i===3)each(2,k=>rect(k*76,-5,1,10,A))
 if(i===4){ring(6,0,5,A);text(label[0]||'',6,0,6,ink)}
 text(label,i===4?43:38,0,5,i===1?ink:white,i===4?59:70,i===3);break}
 case 'type':{
 const words=label.split(/\s+/).slice(0,6)
 words.forEach((word,k)=>{
 const a=clamp(z*3-k*.2),d=(k-(words.length-1)/2)
 ctx.save();ctx.translate(j===1?-80*(1-a)**3:0,d*10+(j===0?10*(1-a):0))
 if(j===2)ctx.scale(b,b)
 if(j===3)ctx.globalAlpha=a
 if(i===1)ctx.scale(1+a*.5,.8)
 if(i===2){ctx.rotate(d*.14);ctx.translate(9*cos(d),0)}
 if(i===3)text(word,1,1,10,A,58)
 if(i===4)ctx.scale(1,cos((1-a)*Math.PI))
 text(word,0,0,10,k%2?A:white,i===1?55:83,true);ctx.restore()});break}
 case 'product':{
 ctx.save();if(j===1)ctx.translate(0,3*sin(z*3));if(j===2)ctx.rotate((1-e)*tau);if(!j)ctx.globalAlpha=e
 if(i===0)each(4,()=>{line(32,32,32,23,A);line(32,32,23,32,A);ctx.rotate(tau/4)})
 if(i===1){ctx.save();ctx.scale(1,.18);ring(0,140,32,A);ctx.restore()}
 if(i===2)each(3,k=>ring(0,0,32+k*2+sin(z*3),A,.6))
 if(i===3){ring(28,-22,11,A);text(Math.round(value*100)+'%',28,-22,6,ink,18)}
 if(i===4){ring(4,3,2,A);line(4,3,24,-18,A);line(24,-18,41,-18,A)}
 text(label,0,38,6,white,84,true);ctx.restore();break}
 case 'chart':{
 const v=value*[e,b,Math.floor(p*8)/8][j]
 rect(-38,-31,76,62,'#10131bdb',4)
 if(i===0)ring(0,-6,16,A,3,v)
 if(i===1)each(6,k=>rect(-29+k*10,9,7,-v*(k+1)*5,A))
 if(i===2)each(100,k=>ring((k%10-4.5)*4,(Math.floor(k/10)-5)*3,1.15,k<v*100?A:'#475064'))
 if(i===3)each(6,k=>line(-30+k*10,8-v*k*5,-20+k*10,8-v*(k+1)*5,A,1+k*.35))
 if(i===4){rect(-28,0,56,4,'#39404b',2);rect(-28,0,56*v,4,A,2)}
 text(Math.round(v*100)+'%',0,i===0?-6:15,7,white,50,true);text(label,0,24,4,A,65);break}
 case 'cta':{
 ctx.translate(j===1?3*sin(5*z):0,H*.26)
 if(j===2)ctx.scale(b,b)
 if(!j)ctx.globalAlpha=.8+.2*cos(z*6)
 rect(-33,-7,66,14,A,i===0?7:1)
 if(i===3)rect(-32,-6,64,12,ink,1)
 if(i===1)text('→',26,0,9,ink)
 if(i===2)each(2,k=>ring(k?33:-33,0,2,ink))
 if(i===4)rect(-33,-7,3,19,white)
 text(label,i===1?-4:0,6,i===3?white:ink,49);break}
 case 'logo':{
 if(!j)ctx.scale(b,b)
 if(j===1)ctx.rotate(tau*e)
 if(j===2){ctx.beginPath();ctx.rect(-36,-36,72*e,72);ctx.clip()}
 if(i===0)ring(0,0,22,A,2)
 if(i===1||i===2){ctx.save();if(i===2)ctx.rotate(tau/8);ctx.strokeStyle=A;ctx.lineWidth=1.4;ctx.strokeRect(-21,-21,42,42);ctx.restore()}
 if(i===3)each(3,k=>ring(0,0,21+k*3,A,.7,e))
 if(i===4)each(12,()=>{rect(21,0,6,1,A);ctx.rotate(tau/12)})
 if(!picture)text(label,0,0,11,white,38,true);break}
 }
 ctx.restore()
 }
 ctx.restore()
}
return {catalog,categories,index,draw,valid}
})()
if(typeof module!=='undefined')module.exports=StudioFX
