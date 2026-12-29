const land=$('#land'),ctx=land.getContext('2d'),night=()=>document.body.classList.contains('night')
const motion=matchMedia('(prefers-reduced-motion:no-preference)')
function surface(el,c){
 const d=Math.min(devicePixelRatio,2)
 el.width=el.clientWidth*d;el.height=el.clientHeight*d;c.setTransform(d,0,0,d,0,0)
}
function star(c,x,y,r,color){
 c.fillStyle=color;c.beginPath()
 for(let i=0;i<8;i++){let a=i*Math.PI/4,k=i%2?r*.17:r;c.lineTo(x+Math.sin(a)*k*.78,y+Math.cos(a)*k)}
 c.fill()
}
const folds=Array.from({length:5},()=>({x:0,y:0,weight:0}))
let lastPaint=0,pointer=null,playing=false,prevTime=0
function paint(now=0){
 if(typeof now!=='number'){surface(land,ctx);now=performance.now()}
 ctx.clearRect(0,0,land.clientWidth,land.clientHeight)
 const w=land.clientWidth,h=land.clientHeight,n=night(),c=ctx
 let seed=28
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const count=180
 for(let layer=0;layer<5;layer++){
 const grad=c.createLinearGradient(0,0,w,0)
 const colors=['#8d9dfb','#86fff1','#fff9dc','#ffb6ce','#be9fff','#7bddea','#ffffff','#ffd198']
 for(let i=0;i<15;i++)grad.addColorStop(i/14,colors[(i+layer)%8])
 function wave(u,v){
 let x=u*6.28,edge=Math.pow(Math.abs(2*u-1),2)
 return h*(.835+layer*.042-edge*(.47-layer*.019)+.073*Math.sin(x*1.63+layer*1.3)+.048*Math.sin(x*2.7+layer*.5)+v*(.17+.13*Math.cos(x*2+layer))+.04*Math.sin(x*3+v*4+layer)*v)
 }
 const fold=folds[layer]
 const offsets=Array.from({length:count+1},(_,i)=>{
  const u=i/count,x=u*w,base=wave(u,.3)
  const dx=x-fold.x,dy=base-fold.y
  const influence=fold.weight*Math.exp(-(dx*dx+dy*dy)/115000)
  return [influence*dx*.19*Math.sin(Math.PI*u),influence*(48*Math.tanh(dy/115)+12*Math.sin(now*.0016+layer*.55+u*7))]
 })
 c.strokeStyle=grad
 for(let j=0;j<55;j++){
 const v=j/54;c.beginPath()
 for(let i=0;i<=count;i++){
  const u=i/count,[dx,dy]=offsets[i]
  c.lineTo(u*w+dx,wave(u,v)+dy*(1-v*.65)+Math.sin(u*9+layer+now*.00072+v*2)*10)
 }
 c.lineWidth=5;c.globalAlpha=Math.min(1,v*10)*(.11+.26*Math.pow(Math.cos(v*8+layer),8))*(1-v);c.stroke()
 }
 }
 for(let i=0;i<350;i++){
 let x=rand(),y=rand()
 if(x>.22&&x<.78&&y<.7)continue
 c.globalAlpha=.25+rand()*.75
 c.beginPath();c.arc(x*w,y*h,.4+rand()*1.65,0,Math.PI*2);c.fillStyle=i%3||n?'white':'#baacdf';c.fill()
 }
 c.globalAlpha=1
 if(n){
  const unit=w<700?2:3
  c.save();c.translate(Math.round(w*.865),Math.round(h*.095))
  c.fillStyle='#fff3c0'
  ;['   ####','  ###',' ##',' ##','##','##','##       #',' ##     ##','  #######','   #####'].forEach((line,y)=>[...line].forEach((k,x)=>{if(k==='#')c.fillRect(x*unit,y*unit,unit,unit)}))
  for(const [x,y] of [[-7,8],[14,1],[-20,-3],[16,16]])c.fillRect(x*unit,y*unit,unit,unit)
  c.restore()
 }
}
new ResizeObserver(paint).observe(land)
const modeButton=$('#time')
function applyTheme(enabled){
 document.body.classList.toggle('night',enabled)
 modeButton.setAttribute('aria-pressed',String(enabled))
 modeButton.setAttribute('aria-label',enabled?'Switch to pearl mode':'Switch to night mode')
 modeButton.textContent=enabled?'☀  Pearl mode':'☾  Night mode'
 paint(performance.now())
}
modeButton.onclick=()=>{
 applyTheme(!night())
 try{localStorage.setItem('nunu-theme',night()?'night':'pearl')}catch{}
}
try{applyTheme(localStorage.getItem('nunu-theme')==='night')}catch{applyTheme(false)}
const canvas=$('#jelly'),c=canvas.getContext('2d')
function resize(){surface(canvas,c)}
resize();addEventListener('resize',resize)
const cap=new Path2D('M-26 5 Q-29 -5 -20 -9 Q-18 -17 -10 -16 Q0 -25 10 -16 Q18 -17 20 -9 Q29 -5 26 5 Q24 13 16 9 Q10 16 5 11 Q0 16 -5 11 Q-10 16 -16 9 Q-24 13 -26 5')
function cloud(b,t,shy=0){
 b.save()
 b.scale(1-shy*.13,1-shy*.24)
 const g=b.createRadialGradient(-4,-8,1,0,1,27)
 g.addColorStop(0,'#fffafb');g.addColorStop(.46,'#d0ebff');g.addColorStop(.76,'#b1a0e7');g.addColorStop(1,'#75a8d8')
 b.fillStyle=g;b.fill(cap)
 b.save();b.clip(cap)
 for(let i=-3;i<=3;i++){
  b.beginPath();b.moveTo(0,12);b.quadraticCurveTo(i*8,-6,i*10,-20);b.lineTo(i*10+6,-20);b.quadraticCurveTo(i*8+3,-5,0,12)
  b.fillStyle='#ffffff65';b.fill()
 }
 b.restore()
 for(let k of [-1,1]){
  b.fillStyle='#feb3d0';b.beginPath();b.ellipse(k*13,5,3,1.8,0,0,7);b.fill()
  b.fillStyle='#51467d';b.beginPath();b.ellipse(k*8,2,1.8,shy>.43?.55:2.55,0,0,7);b.fill()
 }
 b.beginPath();b.moveTo(-2,5);b.quadraticCurveTo(0,8,2,5);b.strokeStyle='#66538e';b.lineWidth=1.3;b.stroke()
 for(let i=0;i<7;i++)star(b,Math.sin(i*4.6)*16,Math.cos(i*2)*4-9,1.8+1.6*Math.sin(t*2+i*4),'white')
 star(b,-10,-10,4+Math.sin(t*2),'white')
 b.restore()
}
const spine=Array.from({length:28},()=>({x:0,y:0}))
function swim(t,dt,dark,ink){
 const head=spine[0],pulse=Math.sin(t*1.65),ease=1-Math.exp(-dt/52)
 head.x+=(x+18-head.x)*ease
 head.y+=(y+23-head.y)*ease
 for(let i=1;i<spine.length;i++){
  const p=spine[i],prev=spine[i-1],u=i/27
  let dx=p.x-prev.x,dy=p.y-prev.y
  const pull=1-Math.exp(-dt/32)
  dx+=(Math.sin(t-u*6)*u*1.3-dx)*pull
  dy+=(2.3-dy)*pull
  const limit=Math.min(1,6/Math.hypot(dx,dy))
  p.x=prev.x+dx*limit;p.y=prev.y+dy*limit
 }
 c.save()
 const scale=(hot?1.04:.93)+pulse*.075
 for(let i=-4;i<=4;i++){
  const len=27-Math.round(7*Math.abs(Math.sin(i*2)))
  const ribbon=new Path2D()
  for(const side of [-1,1]){
   for(let k=0;k<=len;k++){
    const j=side<0?k:len-k,u=j/len,p=spine[j],a=t-u*8+i*.8
    const width=(1-u*u)*(.4+Math.abs(Math.sin(a*1.6))*2.7)
    ribbon.lineTo(p.x+i*2.4*scale*(1-.33*u)+u*Math.sin(a)*10+side*width,p.y+3+4*u*Math.cos(a))
   }
  }
  const end=spine[len],g=c.createLinearGradient(head.x,head.y,end.x,end.y)
  g.addColorStop(0,['#af9af884','#72dade83','#ffbbe996'][(i+6)%3])
  g.addColorStop(.55,'#acbcff39');g.addColorStop(1,'#f3ffff00')
  c.fillStyle=g;c.fill(ribbon)
 }
 c.globalAlpha=1;c.translate(head.x,head.y)
 c.rotate(Math.max(-.55,Math.min(.55,(x+18-head.x)*.012)))
 c.scale(scale*.63,.65-pulse*.06)
 cloud(c,t)
 c.restore()
 c.save();c.translate(x,y);c.scale(2,2)
 c.shadowColor='#9079fa';c.shadowBlur=10+2*Math.sin(t*2)
 const r=9+1.3*Math.sin(t*2)
 star(c,0,0,r+1.8,'white');c.shadowBlur=0
 star(c,0,0,r,'#59429f');star(c,0,0,r*.5,'#fff9d8')
 star(c,10,-8,2.8+Math.sin(t*2),'#ac8aed')
 star(c,-9,7,2.5-Math.sin(t*2),'#88bdeb')
 c.restore()
}
let x=0,y=0,hot=false,active=false,visible=false,points=[],last=0
const haze=['#7685ef','#bf85fb','#5cdedf'].map(color=>{
 const tile=document.createElement('canvas');tile.width=tile.height=96
 const brush=tile.getContext('2d'),fog=brush.createRadialGradient(48,48,0,48,48,48)
 fog.addColorStop(0,color);fog.addColorStop(.45,color+'85');fog.addColorStop(1,color+'00')
 brush.fillStyle=fog;brush.fillRect(0,0,96,96);return tile
})
// Render the broad, soft dust at lower resolution, keeping the star and ribbons sharp.
const dustWidth=5
const mist=document.createElement('canvas').getContext('2d')
function frame(now){
 const t=now*.003,dt=Math.min(40,now-last);last=now
 c.clearRect(0,0,innerWidth,innerHeight)
 points=points.filter(p=>now-p.time<1150)
 if(!motion.matches||(!visible&&!points.length)){active=false;return}
 const dark=night(),ink=dark?'#dffaff':'#644f9f'
 c.lineCap='round'
 // Advect a translucent plume along the pointer history.
 for(const p of points){
 let u=(now-p.time)/1150
 p.x+=dt*.055*Math.cos(p.y*.023+t+u*3)
 p.y+=dt*(.044*Math.sin(p.x*.021-t)-.052)
 }
 const mw=Math.ceil(innerWidth/3),mh=Math.ceil(innerHeight/3)
 if(mist.canvas.width!==mw||mist.canvas.height!==mh){
  mist.canvas.width=mw;mist.canvas.height=mh
  mist.setTransform(mw/innerWidth,0,0,mh/innerHeight,0,0)
 }
 mist.clearRect(0,0,innerWidth,innerHeight)
 points.forEach((p,i)=>{
 const a=(now-p.time)/1150
 if(i%3!==0&&i!==points.length-1)return
 for(let l=0;l<3;l++){
 const r=(15+65*a)*dustWidth,phase=a*13+t+l*2
 mist.globalAlpha=.13*(1-a)**2
 mist.drawImage(haze[l],p.x-r+Math.cos(phase)*a*40*dustWidth,p.y-r+Math.sin(phase)*a*40*dustWidth,r*2,r*2)
 }
 })
 if(points.length){
  c.globalAlpha=.48
  c.drawImage(mist.canvas,0,0,innerWidth,innerHeight)
 }
 for(let k=0;k<12;k++){
 c.beginPath()
 for(let i=0;i<points.length;i++){
 let p=points[i],age=(now-p.time)/1150,r=age*30*dustWidth
 let px=p.x+r*Math.sin(age*9+t+k*.16),py=p.y+r*Math.cos(age*7-t+k*.19)
 if(!i){c.moveTo(px,py);continue}
 c.lineTo(px,py)
 if(i%5===0||i===points.length-1){
 c.globalAlpha=(1-age)**2*(k<3?.018:.085)
 c.strokeStyle=[dark?'#72dfff':'#6c8fee','#b27bff',dark?'#ffd5ed':'#47c7c3'][k%3]
 c.lineWidth=(k<3?9+age*28:1+age*3)*dustWidth;c.stroke();c.beginPath();c.moveTo(px,py)
 }
 }}
 c.globalAlpha=1
 if(visible)swim(t,dt,dark,ink)
 requestAnimationFrame(frame)
}
addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||!motion.matches)return
 x=e.clientX;y=e.clientY;hot=!!e.target.closest('a,button,summary,input')
 let p=points.at(-1)
 if(!visible||!p||Math.hypot(x-p.x,y-p.y)>2)points.push({x,y,time:performance.now()})
 if(points.length>160)points.shift()
 if(!visible)for(const [i,p] of spine.entries()){p.x=x+18;p.y=y+23+i*2.3}
 visible=true
 if(!active){active=true;requestAnimationFrame(frame)}
})
document.documentElement.onmouseleave=()=>visible=false
window.addEventListener('blur',()=>visible=false)

const modal=document.querySelector('dialog')
new MutationObserver(()=>{(modal.open?modal:document.body).append(canvas);resize()}).observe(modal,{attributes:true,attributeFilter:['open']})
// Size the highlight to the actual label, independent of the control's hit area.
function markLabels(parent){
 for(const control of parent.querySelectorAll('a,button,summary')){
  for(const node of [...control.childNodes]){
   if(node.nodeType!==3||!node.textContent.trim())continue
   const label=document.createElement('span')
   label.className='word';node.replaceWith(label);label.append(node)
  }
 }
}
markLabels(document)
for(const el of [document.querySelector('#reader'),document.querySelector('#log'),document.querySelector('#time')]){
 new MutationObserver(()=>markLabels(el===document.querySelector('#time')?el.parentNode:el)).observe(el,{childList:true})
}
const sea=$('#shoal'),brush=sea.getContext('2d')
const swimmers=[[.09,.34,.78],[.22,.7,.87],[.49,.84,.68],[.79,.19,.69],[.9,.55,.91]].map(([u,v,size],i)=>({u,v,size,i,x:0,y:0,vx:0,vy:0,shy:0,tail:[]}))

const home=$('#home')
home.addEventListener('pointermove',e=>{const r=sea.getBoundingClientRect();pointer=[e.clientX-r.left,e.clientY-r.top]
})
home.addEventListener('pointerleave',()=>pointer=null)
function floatBubbles(p,t,z,a){
 if(!motion.matches)return
 if(t>=p.nextBubble){
  const side=Math.random()<.5?-1:1
  for(let j=0;j<2;j++){
   p.bubbles.push({born:t+j*.28,x:p.x+side*(14+j*5)*z,y:p.y+(5*Math.sin(a*4.2)-9)*z,
    r:(j?1.9:3.2)*(.7+.4*z),life:2.4+Math.random()*.8,phase:Math.random()*6,side})
  }
  p.nextBubble=t+2.8+Math.random()*2.2
 }
 p.bubbles=p.bubbles.filter(b=>t-b.born<b.life)
 brush.save()
 for(const b of p.bubbles){
  const age=t-b.born
  if(age<=0)continue
  const u=age/b.life,r=b.r*(.68+.5*u)
  const x=b.x+b.side*age*3+Math.sin(b.phase+age*3)*5*Math.min(age,1)
  const y=b.y-age*(22+3*b.r)
  brush.globalAlpha=Math.min(1,age*6,(1-u)*3)
  brush.beginPath();brush.arc(x,y,r,0,Math.PI*2)
  brush.fillStyle='#c3eaff55';brush.fill()
  brush.lineWidth=.75;brush.strokeStyle='#887ac6a8';brush.stroke()
  brush.beginPath();brush.arc(x,y,r*.77,3.48,5.1);brush.strokeStyle='#ffffff';brush.lineWidth=1;brush.stroke()
 }
 brush.restore()
}
function resetSea(){
 surface(sea,brush)
 for(const p of swimmers){p.x=p.u*sea.clientWidth;p.y=p.v*sea.clientHeight;p.tail=[];p.bubbles=[];p.nextBubble=performance.now()/1000+p.i*.42}
 if(!motion.matches)drift(0)
}
function drift(now){
 const dt=Math.min(.04,(now-prevTime)/1000),t=now*.001,w=sea.clientWidth,h=sea.clientHeight
 prevTime=now
 if(motion.matches){
  folds.forEach((fold,index)=>{
   const ease=1-Math.exp(-dt/(.12+.058*index))
   if(pointer){
    if(fold.weight<.01){fold.x=pointer[0];fold.y=pointer[1]}
    fold.x+=(pointer[0]-fold.x)*ease
    fold.y+=(pointer[1]-fold.y)*ease
   }
   fold.weight+=((pointer?1:0)-fold.weight)*ease
  })
  if(now-lastPaint>32){
   lastPaint=now
   paint(now)
  }
 }
 brush.clearRect(0,0,w,h)
 for(let i=1;i<=52;i++){
  const u=(i*.61803)%1,v=(i*.3911)%1
  if(v<.62&&u>.21&&u<.79)continue
  brush.globalAlpha=.5+.5*Math.sin(t*1.7+i*12)
  brush.fillStyle='white';brush.beginPath();brush.arc(u*w,v*h,1+brush.globalAlpha,0,7);brush.fill()
 }
 brush.globalAlpha=1
 const group=swimmers.filter(p=>w>720||p.v>.6||p.v<.2)
 for(const p of group){
  const a=t*(.32+.033*(p.i%4))+p.i*2.4
  const bob=a*1.95,near=pointer?Math.max(0,1-Math.hypot(p.x-pointer[0],p.y-pointer[1])/150):0
  p.shy+=(near-p.shy)*(1-Math.exp(-dt*(near>p.shy?17:3)))
  let fx=(p.u*w+Math.sin(a)*Math.min(53,w*.055)-p.x)*5
  let fy=(p.v*h+Math.sin(bob)*24+Math.sin(a*.7)*18-p.y)*7-13*Math.cos(bob*2)
  function avoid(x,y,r,force){
   const dx=p.x-x,dy=p.y-y,d=Math.hypot(dx,dy)
   if(d<r){const power=(1-d/r)*force/(d||1);fx+=(dx||.1)*power;fy+=(dy||.1)*power}
  }
  if(pointer){
   avoid(...pointer,150,960)
   fy-=p.shy*85
   fx+=Math.sin(p.i*12+1)*p.shy*95
  }
  for(const q of group)if(q!==p)avoid(q.x,q.y,Math.min(w*.18,135),1100)
  p.vx=(p.vx+fx*dt)*Math.exp(-4.8*dt);p.vy=(p.vy+fy*dt)*Math.exp(-4.8*dt)
  p.x=Math.min(w-22,Math.max(22,p.x+p.vx*dt));p.y=Math.min(h-70,Math.max(24,p.y+p.vy*dt))
  const b=brush
  const z=p.size*(w<720?.68:1),squish=Math.sin(a*4.2+.8)*.13+.12*p.shy
  if(p.bubbles)floatBubbles(p,t,z,a)
  const tilt=.24*Math.cos(a)+Math.atan(p.vx/145)*.8
  if(!p.tail.length)p.tail=Array.from({length:21},(_,j)=>({x:p.x,y:p.y+z*j*3}))
  p.tail[0]={x:p.x,y:p.y}
  const blend=1-Math.exp(-dt*30)
  for(let j=1;j<p.tail.length;j++){
   const q=p.tail[j],prev=p.tail[j-1],u=j/20
   const bend=Math.sin(a*2-u*6)*u*.95-tilt*(1-u)
   q.x+=(prev.x+z*2.45*Math.sin(bend)-q.x)*blend
   q.y+=(prev.y+z*2.45*Math.cos(bend)-q.y)*blend
   const d=Math.hypot(q.x-prev.x,q.y-prev.y)
   if(d>z*6){q.x=prev.x+(q.x-prev.x)*z*6/d;q.y=prev.y+(q.y-prev.y)*z*6/d}
  }
  b.save()
  if(p.i>=9)b.globalAlpha=.68
  for(let k=-3;k<=3;k++){
   const end=p.tail[20],g=b.createLinearGradient(p.x,p.y,end.x,end.y)
   g.addColorStop(0,['#9b88edaa','#7fd9eebf','#f3adccbd'][(k+3)%3]);g.addColorStop(.64,'#a7adfa55');g.addColorStop(1,'#ffffff00')
   b.fillStyle=g;b.beginPath()
   for(const side of [-1,1])for(let j=0;j<=20;j++){
    const index=side<0?j:20-j,u=index/20,m=u*8-a*2+k,q=p.tail[index]
    const width=(1-u*u)*(.75+2.6*Math.abs(Math.cos(m)))
    b.lineTo(q.x+z*(k*4*(1-.38*p.shy)+Math.sin(m)*u*10+side*width),q.y+z*(3+u*7*Math.cos(k)))
   }
   b.fill()
  }
  b.translate(p.x,p.y+Math.sin(a*4.2)*5*z);b.rotate(tilt);b.scale(z*(1+squish),z*(1-squish))
  cloud(b,a,p.shy)
  b.restore()
 }
 if(playing&&motion.matches)requestAnimationFrame(drift)
}
new ResizeObserver(resetSea).observe(sea)
new IntersectionObserver(([entry])=>{playing=entry.isIntersecting;if(playing)requestAnimationFrame(drift)}).observe(home)
motion.addEventListener('change',()=>{if(playing)requestAnimationFrame(drift)})
const chips=document.createElement('div')
chips.className='chips'
log.after(chips)
all('#chat .tag').forEach(btn=>chips.append(btn))
const sprites=[
['....aa...aa....','....ab...ab....','.a..ab..aab..a.','.abaaab.ab..ab.','..bbbab.ab.aab.','.....abab..ab..','..a...abaabb...','..ab..aba......','...bbbaab..aa..','......abbbab...','......aba......','....ccbbccc....'],
['.....aaaa.....','...aaddddaa...','..adddddddda..','.addddaddddda.','.ddadaddadadd.','aaadddddddbaaa','..badadadadb..','..bab.bab.ab..','...a..ba..a...','..ba...a..ab..','..a....ba..a..'],
['..aa.aaa.aa..','.addadddadda.','adadadadadada','addaddaddadda','.addddadddda.','..abddaddba..','...abbbbba...','..addddddd a..'.replace(' ',''),'..bbaaaaaabb.','.....bbb.....'],
['...aaa...','..addda..','.addddda.','.addddba.','.adddbba.','..abbba..','...aaa...'],
['......a......','.....aaa.....','.....ada.....','aaa.aadaa.aaa','.aadddddddaa.','..aadaadaaa..','...addddda...','...aadaada...','..aab...baa..','..ab.....ba..']
]
all('main section:not(#home)').forEach((section,index)=>{
 for(const i of [index,index+3]){
 const el=document.createElement('canvas'),g=el.getContext('2d')
 el.setAttribute('aria-hidden','true');el.className=i===index?'reef':'reef left'
 el.width=30;el.height=32
 const colors={a:['#da91a9','#8e95cd','#a89ad1','#a2b4db','#e99883'][i%5],b:'#847bb5',c:'#9aacdb',d:'#f8faff'}
 sprites[i%5].forEach((line,j)=>[...line].forEach((k,l)=>{if(colors[k]){g.fillStyle=colors[k];g.fillRect(l+6,j+16,1,1)}}))
 for(const [x,y] of [[14,4],[20,10],[7,12]]){
 g.fillStyle='#87bfd3';g.fillRect(x,y,3,3);g.fillStyle='#f4faff';g.fillRect(x,y,2,2)
 }
 section.append(el)
 }
})
// Hand-drawn bitmap lettering, with the HTML heading retained for screen readers.
const letters={H:[17,17,17,31,17,17,17],i:[2,0,6,2,2,2,7],',':[0,0,0,0,0,3,1,2],I:[31,4,4,4,4,4,31],'’':[3,1,2],m:[0,0,54,73,73,73,73],N:[17,25,25,21,19,19,17],u:[0,0,17,17,17,17,15],n:[0,0,22,25,17,17,17],R:[30,17,17,30,20,18,17],a:[0,0,14,1,15,17,15],'.':[0,0,0,0,0,3,3],' ':[0]}
const title=$('h1'),label=title.textContent
let advance=0,blocks=''
for(const [i,ch] of [...label].entries()){
 const bitmap=letters[ch],width=ch===' '?2:Math.max(...bitmap).toString(2).length
 bitmap.forEach((row,y)=>{for(let x=0;x<width;x++)if(row&(1<<(width-x-1)))blocks+='<path fill="'+(i<8?'currentColor':'var(--name-color)')+'" d="M'+(advance+x)+' '+y+'h1v1h-1z"/>'})
 advance+=width+1
}
title.setAttribute('aria-label',label)
title.innerHTML='<svg aria-hidden="true" viewBox="0 0 '+(advance-1)+' 8" shape-rendering="crispEdges">'+blocks+'</svg>'
function pixels(g,lines,palette){
 lines.forEach((l,y)=>[...l].forEach((key,x)=>{if(palette[key]){g.fillStyle=palette[key];g.fillRect(x,y,1,1)}}))
}
const crab=$('#crab').getContext('2d')
crab.canvas.width=240;crab.canvas.height=144
function scuttle(blink=false){
 const b=crab,t=motion.matches?performance.now()/1000:0
 b.setTransform(3,0,0,3,120,0);b.clearRect(-40,0,80,48)
 b.lineJoin='round';b.lineCap='round'
 function path(d,fill,stroke='#a94759',width=1.5){
  const shape=new Path2D(d)
  if(fill){b.fillStyle=fill;b.fill(shape)}
  b.lineWidth=width;b.strokeStyle=stroke;b.stroke(shape)
 }
 function oval(x,y,w,h,color){
  b.beginPath();b.ellipse(x,y,w,h,0,0,7);b.fillStyle=color;b.fill()
 }
 for(const side of [-1,1]){
  b.save();b.scale(side,1)
  for(let i=0;i<3;i++){
   const x=30-i*6,step=Math.sin(t*11+i*2)*side
   const d='M14 29 Q'+x+' '+(23+i*6)+' '+(x+step*2)+' '+(36+i*4+step*2)
   path(d,null,'#ac485c',5);path(d,null,'#ff9283',2.6)
  }
  b.translate(18,26);b.rotate(.14*Math.sin(t*3+side))
  path('M0 0Q11 -1 11 -11',null,'#c35161',6)
  path('M10 -6C1 -7 1 -18 7 -22Q9 -23 11 -15Q15 -23 17 -20C23 -12 18 -5 10 -6Z','#ff867b')
  oval(6,-15,1.5,2.5,'#ffe1c9');b.restore()
 }
 const g=b.createLinearGradient(0,12,0,41)
 g.addColorStop(0,'#ffb394');g.addColorStop(1,'#ff757b')
 path('M-22 27C-22 8 22 8 22 27C22 46 -22 46 -22 27Z',g)
 for(const side of [-1,1]){
  const x=side*10
  oval(x,16,7.8,9,'#c25462');oval(x,16,6.6,7.8,'#fff7e9')
  if(blink)path('M'+(x-4)+' 17q4 -4 8 0',null,'#442540',2.2)
  else{oval(x,16,4.8,6,'#452b49');oval(x+1.5,13.5,1.9,2,'white');oval(x-2,18,1,1,'#ffc4e3')}
  oval(14*side,28,4.4,2.6,'#f75970')
 }
 path('M-5 26Q0 29 5 26Q0 39 -5 26Z','#733348','#733348')
 oval(0,30,2.2,1.3,'#ffb5bc')
}
const walker=$('#crab')
let progress=0,way=1,clock=0,stepTime=0,blinking=false,bumpTime=-1000,nextBlink=performance.now()+2400,blinkUntil=0
function beachWalk(now){
 if(motion.matches){
  const span=walker.parentElement.clientWidth-walker.clientWidth
  const last=progress
  progress+=way*Math.min(60,now-clock)*.019
  if(progress>=span||progress<=0){progress=Math.min(span,Math.max(0,progress));way*=-1}
  walker.style.left=progress+'px'
  if(now>=nextBlink){
   if(now-bumpTime>700)blinkUntil=now+115+Math.random()*55
   nextBlink=now+2600+Math.random()*3100
  }
  const blink=now<blinkUntil||(now-bumpTime>=155&&now-bumpTime<315)
  if(now-stepTime>48||blink!==blinking){scuttle(blink);stepTime=now;blinking=blink}
  for(const item of all('header a')){
   const r=item.getBoundingClientRect(),centre=r.x+r.width/2-walker.clientWidth/2
   if(r.width&&r.top<75&&(last-centre)*way<0&&(progress-centre)*way>=0){
    bumpTime=now
    walker.animate([{transform:'scale(1.12,.78)'},{transform:'translateY(-14px) rotate(-10deg)',offset:.42},{transform:'translateY(0) scale(1.15,.8)',offset:.8},{transform:'none'}],{duration:540})
    item.animate([{transform:'none'},{transform:'translateY(-7px) rotate(3deg)'},{transform:'translateY(2px)'},{transform:'translateY(-2px)'},{transform:'none'}],{duration:540,delay:180})
   }
  }
 }
 clock=now;requestAnimationFrame(beachWalk)
}
scuttle();requestAnimationFrame(beachWalk)
all('#skills .tag').forEach((tag,i)=>{
 const shell=document.createElement('canvas')
 shell.width=21;shell.height=18;shell.setAttribute('aria-hidden','true')
 pixels(shell.getContext('2d'),['.........aaa.........','.....aaabdddbaaa.....','...aaddbbdddbbddaa...','..adbbddbdddbddbbda..','.adddbddbdddbddbddda.','abdddbddbdddbddbdddb a'.replace(' ',''),'abbbddbddcc cddbddbbba'.replace(' ',''),'abbbbbbdcwwwcdbbbbbba','.abbbbbcwddwwcbbbbba.','..abbbbcwdddbcbbbba..','...abbbbcdddcbbbba...','....abbbbcccbbbba....','.....abbbbbbbbba.....','......aaabbb aaa......'.replace(' ',''),'......addbb bdda......'.replace(' ',''),'......aaaaaaaaa......'],{a:['#8878ad','#638ba5','#ac779a'][i%3],b:['#c5b8ef','#a4d6e5','#e9b5cc'][i%3],d:'#f6ecff',w:'white',c:'#998cbc'})
 tag.prepend(shell)
})
// The cat has a separate strip inside the panel, away from messages and controls.
const runway=document.createElement('div'),kitty=document.createElement('canvas')
runway.className='runway';kitty.setAttribute('role','button');kitty.tabIndex=0;kitty.setAttribute('aria-label','Pet the cat')
kitty.width=252;kitty.height=156;runway.append(kitty);chat.insertBefore(runway,log)
const fur=kitty.getContext('2d')
let catFrame=0
let direction=1
const launcher=$('#ask'),portrait=launcher.querySelector('svg')
portrait.setAttribute('viewBox','0 0 60 54')
const cheeks='M8 22Q5 10 11 3Q15 2 24 10Q30 7 36 10Q47 1 50 4Q54 11 51 22L57 28L53 29L59 34L53 35L55 39L49 39Q45 50 30 50Q15 50 10 40L4 40L7 36L1 35L6 31L2 29Z'
const bow='M14 12Q2 0 2 14Q4 22 14 14Q26 23 25 10Q24 4 14 12Z'
portrait.innerHTML='<path fill="#fff7ec" stroke="#85597c" stroke-width="2" d="'+cheeks+'"/><path fill="#efa6bb" stroke="#995575" d="'+bow+'"/><circle cx="14" cy="13" r="3" fill="#ffd2e0"/><path fill="#683f68" d="M28 33h5l-2.5 3Z"/>'+[20,41].map(x=>'<circle cx="'+x+'" cy="29" r="5" fill="#674371"/><circle cx="'+(x+1)+'" cy="27" r="2" fill="white"/>').join('')
let flight=null
function enterCat(pet=false){
 cancelAnimationFrame(catFrame)
 const opening=!chat.hidden
 launcher.setAttribute('aria-expanded',opening)
 const start=performance.now()
 if(!pet)direction=1
 const box=runway.getBoundingClientRect()
 const from=portrait.getBoundingClientRect()
 if(flight){flight.remove();flight=null}
 portrait.style.visibility='hidden'
 const startLeft=pet?(parseFloat(kitty.style.left)||0):0
 function draw(now){
  const t=motion.matches?(now-start)/1000:9
  const stride=Math.min(1,Math.max(0,(t-(pet?0:.84))/6.7)),phase=stride*Math.PI*14
  const settle=Math.min(1,Math.max(0,(t-(pet?6.7:7.54))*1.6))
  kitty.style.left=(startLeft*(1-stride)+(direction===1?stride:0)*Math.max(0,runway.clientWidth-88))+'px'
  kitty.style.transform='scaleX('+direction+')'
  fur.setTransform(2,0,0,2,0,0);fur.clearRect(0,0,126,78)
  if(pet)fur.translate(0,-8*Math.sin(Math.min(1,t*2)*Math.PI))
  const line='#845f83'
  fur.lineWidth=1.55;fur.lineJoin='round';fur.lineCap='round'
  function shape(path,fill,stroke=line){
   const d=new Path2D(path)
   if(fill){fur.fillStyle=fill;fur.fill(d)}
   if(stroke){fur.strokeStyle=stroke;fur.stroke(d)}
  }
  function oval(x,y,w,h,color){
   fur.fillStyle=color;fur.beginPath();fur.ellipse(x,y,w,h,0,0,Math.PI*2);fur.fill()
  }
  function coat(y,h){
   const g=fur.createLinearGradient(0,y,0,y+h)
   g.addColorStop(0,'#fffdf6');g.addColorStop(.65,'#fff1eb');g.addColorStop(1,'#e6c9eb')
   return g
  }
  fur.save();fur.translate(40,51);fur.rotate(.09*Math.sin(t*2));fur.translate(-40,-51)
  shape('M48 58Q18 66 13 43L10 46Q5 37 9 31L5 33C5 12 21 5 31 15Q41 22 32 31L32 27Q20 36 32 40L31 36Q40 44 48 43Z',coat(13,46))
  shape('M13 24Q17 14 27 18M13 30L15 27',null,'white')
  fur.restore()
  const walk=(1-settle)*Math.sin(phase),bob=1.4*Math.sin(phase*2)+settle*3
  for(let j=0;j<4;j++){
   const x=[39,52,73,85][j]+(j%2?1:-1)*walk*4
   fur.save();fur.translate(x,66-(1-settle)*Math.max(0,Math.cos(phase+j*1.57))*5)
   shape('M-6 -7Q-10 6 -2 6H4Q10 6 6 -1L5 -7Z',coat(-4,10))
   fur.restore()
  }
  fur.save();fur.translate(0,bob)
  shape('M31 39Q34 23 56 23Q88 21 94 43L98 51L94 50L95 55L91 54Q86 65 71 64L68 67L64 64Q53 67 40 63L39 65L32 59L28 60L30 55L25 53L29 47L26 47Z',coat(24,43))
  shape('M65 47Q62 57 70 60L69 57Q75 63 81 58L79 62Q90 58 88 47','#fff8ef',null)
  fur.translate(53,1);fur.rotate(pet?Math.sin(Math.min(1,t)*Math.PI)*-.15:0)
  shape(cheeks,coat(3,50))
  shape('M41 13Q45 8 49 7L49 17Z M10 17L11 7L19 13Z','#ffcbce',null)
  shape('M24 13Q26 6 34 6L31 10Q36 7 39 10','#fffaf3')
  for(const x of [20,41]){
   oval(x,36,6,2.6,'#ffcdd0')
   if(pet&&t<.8){shape('M'+(x-4)+' 30q4 -5 8 0',null,'#674369');continue}
   oval(x,28,5,5.6,'#57385f');oval(x,30,4,3,'#b385c3')
   oval(x+1.6,25.8,2,2,'white');oval(x-2,30,1,1,'white')
  }
  shape('M28 32Q30 30 33 32L30.5 34Z','#ef98b4')
  shape('M30.5 34V36Q28 40 26 37M30.5 36Q33 40 35 37',null)
  shape(bow,'#f197b2','#a95583');oval(14,13,3,3,'#ffd5e1')
  fur.restore()
  if(t<8.3)catFrame=requestAnimationFrame(draw)
 }
 if(opening)draw(start)
 if(pet)return
 const dest=opening?kitty.getBoundingClientRect():lastCat
 if(!motion.matches||!dest){portrait.style.visibility=opening?'hidden':'visible';kitty.style.visibility='visible';return}
 kitty.style.visibility='hidden'
 const copy=document.createElement('canvas')
 copy.width=252;copy.height=156;copy.getContext('2d').drawImage(kitty,0,0)
 copy.className='flying-cat';document.body.append(copy);flight=copy
 const x0=from.left+from.width/2-44,y0=from.top+from.height/2-27
 const x1=dest.left,y1=dest.top
 const frames=Array.from({length:41},(_,i)=>{
  const u=opening?i/40:1-i/40
  const x=x0+(x1-x0)*u-Math.min(115,innerWidth*.18)*Math.sin(Math.PI*u)
  const y=y0+(y1-y0)*u-150*Math.sin(Math.PI*u)
  return {transform:'translate('+Math.max(-5,x)+'px,'+y+'px) scale('+(opening?-1:1)*(.36+.64*u)+','+(.36+.64*u)+')'}
 })
 copy.animate(frames,{duration:840,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>{
  copy.remove()
  if(flight!==copy)return
  flight=null;kitty.style.visibility='visible';portrait.style.visibility=chat.hidden?'visible':'hidden'
 }
}
let lastCat=null
const remember=()=>{if(!chat.hidden)lastCat=kitty.getBoundingClientRect()}
document.addEventListener('click',remember,true)
document.addEventListener('keydown',remember,true)
kitty.onclick=()=>{
 if(flight)return
 const current=parseFloat(kitty.style.left)||0
 direction=current>(runway.clientWidth-88)/2?-1:1
 enterCat(true)
 const heart=document.createElement('b');heart.className='heart';heart.textContent='♥';heart.style.left=current+45+'px';runway.append(heart)
 setTimeout(()=>heart.remove(),900)
}
kitty.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();kitty.click()}}
new MutationObserver(()=>enterCat()).observe(chat,{attributes:true,attributeFilter:['hidden']})
// Pressed petals and fine fibres embedded in the CV paper.
const paper=document.createElement('canvas');paper.width=820;paper.height=960
const pulp=paper.getContext('2d')
let textureSeed=7
function grain(){textureSeed=textureSeed*16807%2147483647;return textureSeed/2147483647}
for(let i=0;i<2200;i++){
 const x=grain()*820,y=grain()*960
 pulp.beginPath();pulp.moveTo(x,y);pulp.quadraticCurveTo(x+grain()*5,y-1,x+grain()*9-4,y+grain()*6)
 pulp.lineWidth=.55;pulp.strokeStyle=grain()>.5?'#74604931':'#ffffff88';pulp.stroke()
}
for(const [x,y] of [[24,76],[793,190],[18,398],[800,563],[26,724],[795,904]]){
 pulp.save();pulp.translate(x,y);pulp.rotate(grain()*6)
 pulp.strokeStyle='#65595660';pulp.beginPath();pulp.moveTo(0,0);pulp.quadraticCurveTo(5,6,2,19);pulp.stroke()
 for(let j=0;j<5;j++){
  pulp.rotate(.32);pulp.fillStyle=grain()>.3?'#52588269':'#807b9e66'
  pulp.fill(new Path2D('M0 0Q-6 -3 -7 -13L-4 -10L-3 -15Q1 -6 0 0'))
 }
 pulp.restore()
}
modal.style.backgroundImage='url('+paper.toDataURL()+'),'+getComputedStyle(modal).backgroundImage


// Keep the summary accessible while its contents expand or collapse.
for(const panel of all('details')){
 const summary=panel.querySelector('summary')
 let animation=null,expanded=panel.open
 summary.addEventListener('click',event=>{
  if(!motion.matches&&!animation)return
  event.preventDefault()
  const from=panel.getBoundingClientRect().height
  if(animation)animation.cancel()
  expanded=!expanded
  panel.open=expanded
  const to=panel.getBoundingClientRect().height
  panel.open=true
  panel.style.overflow='hidden'
  animation=panel.animate([{height:from+'px'},{height:to+'px'}],{duration:expanded?420:300,easing:'cubic-bezier(.22,.72,.24,1)'})
  animation.onfinish=()=>{
   panel.open=expanded
   panel.style.overflow=''
   animation=null
   if(!expanded)return
   const rect=panel.getBoundingClientRect(),top=$('header').offsetHeight+22
   const delta=Math.min(rect.top-top,Math.max(0,rect.bottom-innerHeight+40))
   if(Math.abs(delta)>1)scrollBy({top:delta,behavior:'smooth'})
  }
 })
}



const tide=$('#tide'),water=tide.getContext('2d'),seaPhoto=new Image(),gloss=document.createElement('canvas')
let tideFrame=0,paintedAt=-100
// Sample the same surface for pointer hit testing, the crab and the painted rim.
let tideLevel=null
let tidePointer=null,lastTideTick=0
const wakeStep=8
let heights=[],speeds=[]
window.addEventListener('pointermove',e=>{
 const bounds=tide.parentElement.getBoundingClientRect()
 const y=e.clientY-bounds.top
 const x=e.clientX-bounds.left
 const edge=tideLevel?.(x)??bounds.height
 tidePointer=motion.matches&&e.pointerType==='mouse'&&!modal.open&&y>=0&&y<=edge+10
  ?{x,y:Math.min(1,y/bounds.height)}:null
},{passive:true})
window.addEventListener('blur',()=>tidePointer=null)
document.documentElement.addEventListener('pointerleave',()=>tidePointer=null)
function advanceWake(ms,w){
 const size=Math.ceil(w/wakeStep)+2
 if(heights.length!==size||!motion.matches){
  heights=new Float32Array(size);speeds=new Float32Array(size)
 }
 const elapsed=Math.min(.05,Math.max(0,(ms-lastTideTick)/1000))
 lastTideTick=ms
 if(!motion.matches||!elapsed)return
 const steps=Math.ceil(elapsed*100),dt=elapsed/steps
 for(let step=0;step<steps;step++){
  for(let i=0;i<size;i++){
   const x=i*wakeStep
   const dist=tidePointer?(x-tidePointer.x)/56:0
   const target=tidePointer&&!modal.open?(7+4*tidePointer.y)*(1-dist*dist)*Math.exp(-.5*dist*dist):0
   const bend=heights[Math.max(i-1,0)]+heights[Math.min(i+1,size-1)]-2*heights[i]
   speeds[i]+=dt*(850*bend+98*(target-heights[i])-7.6*speeds[i])
  }
  for(let i=0;i<size;i++)heights[i]+=speeds[i]*dt
 }
}
function wakeAt(x){
 const u=Math.max(0,Math.min(x/wakeStep,heights.length-2)),i=Math.floor(u)
 return heights[i]+(heights[i+1]-heights[i])*(u-i)
}
function drawTide(ms){
 if(ms-paintedAt>=16||!motion.matches){
  paintedAt=ms
  const w=tide.clientWidth,h=tide.parentElement.clientHeight,t=motion.matches?ms/1000:0,c=water
  advanceWake(ms,w)
  c.clearRect(0,0,w,tide.clientHeight)
  const level=(x,time=t)=>{
   const u=x/w
   return wakeAt(x)+h+7+15*Math.sin(Math.PI*u)+4*Math.sin(u*8+time*.46)+3*Math.sin(u*15-time*.46)+1.4*Math.sin(x*.043+time*.69)+.6*Math.cos(x*.12-time)
  }
  tideLevel=level
  const foot=progress+walker.clientWidth/2
  const slope=Math.atan2(level(foot+14)-level(foot-14),28)
  // Fade out the extra wave height at the jump peak so the claws still reach the text.
  const phase=(ms-bumpTime)/540
  const grounded=phase<0||phase>=.8?1:phase<.42?1-phase/.42:(phase-.42)/.38
  walker.style.translate='0 '+((level(foot)-h)*grounded)+'px'
  walker.style.rotate=(slope*.7*grounded)+'rad'
  const rim=new Path2D()
  for(let x=0;x<=w+2;x+=2)rim.lineTo(x,level(x))
  const surfacePath=new Path2D(rim)
  surfacePath.lineTo(w+2,0);surfacePath.lineTo(0,0);surfacePath.closePath()
  c.save();c.clip(surfacePath)
  const base=c.createLinearGradient(0,0,w,h)
  const colors=night()?['#918fbb','#bd9eba','#88a0c8','#ac97c8']:['#bdafe3','#98c8e6','#e9b8ce','#b2afe3']
  colors.forEach((color,i)=>base.addColorStop(i/3,color))
  c.fillStyle=base;c.fillRect(0,0,w,h+44)
  if(gloss.width===seaPhoto.naturalWidth&&seaPhoto.naturalWidth){
   // Only the open water between the phone controls and the room.
   const sw=seaPhoto.naturalWidth,sh=seaPhoto.naturalHeight
   const crop=Math.min(1,w/820)
   const left=(1-crop)*.62
   c.globalAlpha=night()?.90:.78
   for(let x=0;x<w;x+=2){
    const u=x/w,at=left+u*crop
    const drift=.012*Math.sin(u*11+t*.55)+.005*Math.sin(u*27-t*.62)
    const srcX=sw*(.016+at*.966+drift*Math.sin(at*Math.PI))
    const top=146-1.35*wakeAt(x)+14*Math.sin(u*8+t*.48)+6*Math.cos(u*25-t*.64)
    const bottom=394+40*Math.sin(at*Math.PI)+8*Math.sin(at*13+t*.57)
    c.drawImage(gloss,srcX,top*sh/2796,sw*crop*2.25/w,(bottom-top)*sh/2796,x,0,2.1,level(x)+1)
   }
  }
  c.globalAlpha=1;c.globalCompositeOperation='source-over'
  const wash=c.createLinearGradient(0,0,0,h+12)
  wash.addColorStop(0,'#e7dafa0c');wash.addColorStop(.4,night()?'#1a153e84':'#28224068');wash.addColorStop(.82,'#c49ec007');wash.addColorStop(1,'#e6c6e619')
  c.fillStyle=wash;c.fillRect(0,0,w,h+18)
  for(let i=1;i<65;i++){
   const x=w*((i*.618)%1)+Math.sin(t*.54+i)*7,y=level(x)*(.56+.41*Math.cos(i*3.1+t*.24))
   const r=1+6*Math.pow(.5+.5*Math.cos(i*3+t*1.4),5)
   const g=c.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,'#fffdf9');g.addColorStop(.27,'#fff2dc91');g.addColorStop(1,'#fff4df00')
   c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
  }
  // Air stays in the water, lifting toward the top with a gentle lateral drift.
  for(let i=0;i<Math.ceil(w/59);i++){
   const phase=(i*.618+t/(4.8+2.4*Math.sin(i*2.31)**2))%1
   const x=w*((i*.38197+.056)%1)+5*Math.sin(phase*7+i)
   const r=1.2+3.5*Math.cos(i*5.2)**4
   const y=level(x)+r-(h+24)*phase
   c.save();c.translate(x,y);c.globalAlpha=.8*Math.min(1,phase*10,(1-phase)*9)
   const glass=c.createRadialGradient(0,0,0,0,0,r)
   glass.addColorStop(0,'#edfbff00');glass.addColorStop(.65,'#b3ceff25')
   glass.addColorStop(.87,'#666eb96e');glass.addColorStop(1,'#fffbffca')
   c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=glass;c.fill()
   c.strokeStyle='#ffffffee';c.lineWidth=.9;c.beginPath();c.arc(0,0,r*.72,3.6,4.78);c.stroke()
   c.restore()
  }
  c.restore()
  c.strokeStyle='#ffede849';c.lineWidth=.48;c.stroke(rim)
  // A hanging drop gathers volume, narrows at the neck and then falls freely.
  function drop(x,y,r,neck,alpha,stretch=1){
   if(r<.2||alpha<=0)return
   c.save();c.translate(x,y);c.scale(r/Math.sqrt(stretch),r*stretch)
   const n=neck/r,phase=t*.78+x*.024,glint=Math.sin(phase)
   const outline=new Path2D()
   if(n>0){
    // The meniscus shrinks continuously from a broad bead into a thin ligament.
    const tension=Math.max(0,n-1),pinch=Math.exp(-1.22*tension)
    const waist=.037+.56*pinch,lip=1.36-.66*(1-pinch)
    const join=-n+Math.min(.58,n*.31)
    const shoulder=-Math.min(1.14,n*.6)
    outline.moveTo(-lip,-n)
    outline.quadraticCurveTo(-waist,-n+.025,-waist,join)
    outline.bezierCurveTo(-waist,join*.6+shoulder*.4,-waist*.66,shoulder,-.63,shoulder*.72)
    outline.bezierCurveTo(-1.32,shoulder*.23,-.97,1,0,1)
    outline.bezierCurveTo(.97,1,1.32,shoulder*.23,.63,shoulder*.72)
    outline.bezierCurveTo(waist*.66,shoulder,waist,join*.6+shoulder*.4,waist,join)
    outline.quadraticCurveTo(waist,-n+.025,lip,-n)
   }else outline.arc(0,0,1,0,Math.PI*2)
   c.clip(outline)
   // A reversed sliver of the overhead water moves inside each curved lens.
   if(seaPhoto.naturalWidth&&r>1){
    c.save();c.scale(-1,-1);c.globalAlpha=.64*alpha
    const sx=.09+.82*x/w+.018*glint
    c.drawImage(gloss,(sx-.065)*gloss.width,gloss.height*(.074+.012*Math.cos(phase)),.13*gloss.width,.064*gloss.height,-1.5,-1,3,2.25)
    c.restore()
   }
   c.globalAlpha=alpha
   const g=c.createRadialGradient(.04,-.06,.05,0,0,1.04)
   g.addColorStop(0,'#edf7ff19');g.addColorStop(.5,'#d9d7f419')
   g.addColorStop(.75,'#43538662');g.addColorStop(.91,'#36294ba5');g.addColorStop(1,'#e2f5ffb0')
   c.fillStyle=g;c.fill(outline)
   if(n>1.12){
    const thread=c.createLinearGradient(-.16,0,.16,0)
    thread.addColorStop(0,'#5b4c70bd');thread.addColorStop(.4,'#fff3dbdc');thread.addColorStop(.68,'#8a738bce');thread.addColorStop(1,'#ecfaffad')
    c.fillStyle=thread;c.fillRect(-.6,-n,1.2,n-1)
   }
   const light=c.createRadialGradient(.16,.75,.01,.16,.75,.68)
   light.addColorStop(0,'#fff9e9f5');light.addColorStop(.36,'#ffe4d4ad');light.addColorStop(1,'#ffdcef00')
   c.fillStyle=light;c.fillRect(-1,0,2,1)
   c.fillStyle='white'
   c.beginPath();c.ellipse(-.54+.09*glint,-.18,.098,.225,.55,0,7);c.fill()
   c.beginPath();c.arc(.62,.11+.14*glint,.084,0,7);c.fill()
   c.strokeStyle='#fff8f2ed';c.lineWidth=.105;c.beginPath();c.arc(0,.01,.866,.55+.16*glint,1.83);c.stroke()
   c.restore()
  }
  const beads=w<650?[.05,.13,.33,.38,.65,.78,.91]:[.047,.062,.127,.212,.313,.327,.389,.452,.511,.627,.722,.737,.877,.891,.955]
  beads.forEach((u,i)=>{
   const radius=(w<650?2.3:3.2)+(1+Math.cos(i*2.4+t*.37))*1.55
   const neck=radius*(.31+.21*Math.sin(i*3.1+t*.5))
   drop(w*u,level(w*u)+neck-.6,radius,Math.max(.1,neck),.92)
  })
  const sites=w<650?[.27,.58,.85]:[.437,.157,.766,.594,.924]
  sites.forEach((u,i)=>{
   const period=6.1+2.2*Math.sin(i*4.1)**2
   const elapsed=(t+period*((i*.38197+.71)%1))%period
   const age=elapsed-(period-.54)
   const x=w*u,r=(w<650?.73:1)*(5.6+2.35*Math.cos(i*2.3)**2)
   const edge=level(x)-.3
   if(age<0){
    const fill=elapsed/(period-.54),size=r*Math.sqrt(fill)
    const neck=size*(.18+fill*.62+fill**5*.88+2.9*Math.exp(age*7))
    drop(x,edge+neck,size,neck,.93)
   }else{
    const release=level(x,t-age)-.3+r*4.58
    const fall=age*135+age*age*960
    const fade=Math.min(1,Math.max(0,((w<650?50:85)-fall-r*4.58)/25))
    drop(x,release+fall,r*.97,0,fade,1+.24*Math.exp(-age*13)*Math.cos(age*50))
    const recoil=Math.exp(-age*19)
    drop(x,edge+r*2.1*recoil,r*.46*recoil,r*2.1*recoil,.8)
    if(age>.022)drop(x+.55,release-r*1.65+age*age*920,r*.19,0,fade*.8)
   }
  })
 }
 if(motion.matches)tideFrame=requestAnimationFrame(drawTide)
}
function startTide(){
 cancelAnimationFrame(tideFrame);surface(tide,water);paintedAt=-100
 drawTide(performance.now())
}
new ResizeObserver(startTide).observe(tide)
new MutationObserver(startTide).observe(document.body,{attributes:true,attributeFilter:['class']})
motion.addEventListener('change',startTide)
seaPhoto.onload=()=>{
 gloss.width=seaPhoto.naturalWidth;gloss.height=seaPhoto.naturalHeight
 const photo=gloss.getContext('2d')
 photo.filter='brightness(1.12) contrast(1.12) saturate(1.16)'
 photo.drawImage(seaPhoto,0,0)
 startTide()
}
seaPhoto.src='surface.png'
// Monoline header lettering inspired by the angular lettering in the reference.
const headerGlyphs={
 A:[18,'M1 20L9 1 17 20M4 14H14'],
 B:[15,'M2 20V1H8C15 1 15 10 8 10H2M8 10C16 10 16 20 8 20H2'],
 C:[17,'M16 4C10 -3 1 2 1 10.5S10 24 16 17'],
 D:[17,'M2 1V20H6C19 20 19 1 6 1Z'],
 E:[14,'M13 1L2 6 9 10 2 15 13 20'],
 H:[16,'M1 1V20M15 1V20M1 10H15'],
 I:[4,'M2 1V20'],
 J:[13,'M12 1V14Q12 20 6 20Q2 20 1 16'],
 M:[22,'M1 20L4 1 11 13 18 1 21 20'],
 N:[18,'M2 20V1L16 20V1'],
 O:[19,'M18 10.5A8.5 9 0 1 1 1 10.5A8.5 9 0 1 1 18 10.5M9.5 10v1'],
 P:[15,'M2 20V1H8C16 1 16 12 8 12H2'],
 R:[16,'M2 20V1H8C16 1 16 11 8 11H6L15 20'],
 S:[13,'M12 1C4 1 -2 6 7 10S11 20 1 20'],
 T:[16,'M1 1H15M8 1V20'],
 U:[16,'M1 1V13C1 23 15 23 15 13V1'],
 X:[17,'M1 1L16 20M16 1L1 20'],
 L:[13,'M1 1V20H12'],
 K:[16,'M1 1V20M15 1L2 10 15 20'],
 ' ':[7,'']
}
for(const word of all('header a .word')){
 const original=word.textContent.trim()
 let width=0,paths=''
 for(const ch of original.toUpperCase()){
  const [advance,path]=headerGlyphs[ch]
  paths+='<path transform="translate('+width+' 0)" d="'+path+'"/>'
  width+=advance+3
 }
 word.parentElement.setAttribute('aria-label',original)
 word.innerHTML='<svg class="lettering" aria-hidden="true" viewBox="-1 -1 '+(width-1)+' 23" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+paths+'</svg>'
}




// Short, skippable welcome. Deep links open their section directly.
function showWelcome(){
 const screen=$('#welcome')
 if(screen.hidden)return
 const enter=$('#enter-site'),back=$('#welcome-sea'),g=back.getContext('2d')
 const b=$('#welcome-jelly').getContext('2d'),start=performance.now()
 const behind=all('header,main,#ask')
 let raf,timer,leaving=false
 function leave(){
  if(leaving)return
  leaving=true
  clearTimeout(timer)
  screen.classList.add('departing')
  behind.forEach(el=>el.inert=false)
  window.removeEventListener('keydown',key)
  window.removeEventListener('hashchange',leave)
  window.removeEventListener('resize',fit)
  if(document.activeElement===enter)$('header .brand').focus({preventScroll:true})
  setTimeout(()=>{screen.hidden=true;cancelAnimationFrame(raf)},510)
 }
 function key(e){
  if(['Escape','Enter',' '].includes(e.key)){e.preventDefault();leave()}
 }
 function fit(){surface(back,g)}
 function animate(now){
  const t=(now-start)/1000,w=back.clientWidth,h=back.clientHeight
  g.clearRect(0,0,w,h)
  if(land.width&&land.height)g.drawImage(land,0,0,w,h)
  for(let i=1;i<32;i++){
   const x=w*((i*.618)%1)+6*Math.sin(i+t),y=h*((i*.317+1-t*.042)%1)
   if(Math.abs(x-w/2)<w*.24&&y>h*.35&&y<h*.75)continue
   const r=1.5+4*(.5+.5*Math.sin(i*4.2))
   g.beginPath();g.arc(x,y,r,0,7);g.strokeStyle='#9182ca72';g.lineWidth=.85;g.stroke()
   g.beginPath();g.arc(x,y,r*.8,3.4,5.1);g.strokeStyle='white';g.lineWidth=1.4;g.stroke()
  }
  b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,480,390)
  b.translate(240+9*Math.sin(t*1.6),128+13*Math.cos(t*2.1));b.scale(4,4)
  b.rotate(.095*Math.sin(t*1.6))
  for(let k=-3;k<=3;k++){
   const dye=b.createLinearGradient(0,4,0,53)
   dye.addColorStop(0,['#89d3efa8','#b29bf0cc','#efb1d6dd'][k+3>2?(k+3)%3:k+3])
   dye.addColorStop(1,'#b496f300')
   b.fillStyle=dye;b.beginPath()
   for(const side of [-1,1])for(let i=0;i<=36;i++){
    const u=side<0?i/36:1-i/36,phase=u*7-t*2.5+k*.64
    b.lineTo(k*5+u*Math.sin(phase)*8+side*(1-u)*3.4,4+u*(48+6*Math.cos(k)))
   }
   b.fill()
  }
  b.scale(1+.045*Math.sin(t*3),1-.045*Math.sin(t*3));cloud(b,t)
  star(b,-37,-8,3+Math.sin(t*4),'white');star(b,34,11,4+Math.cos(t*4),'white')
  raf=requestAnimationFrame(animate)
 }
 fit()
 timer=setTimeout(leave,4000)
 screen.dataset.ready='true'
 behind.forEach(el=>el.inert=true)
 enter.onclick=leave
 window.addEventListener('keydown',key)
 window.addEventListener('hashchange',leave)
 window.addEventListener('resize',fit)
 raf=requestAnimationFrame(animate)
}
showWelcome()

// Miniature concept screens for the project covers.
const previews=[
 ['RetinaScope','Retinal grading','APTOS','IDRiD','Grad-CAM'],
 ['Survival prediction','Mean absolute error','29.06 mo','21.38 mo','26% lower'],
 ['MLOps API','Model registry','Workspaces','Models','Metrics'],
 ['Flower & Coffee','The gallery','Portraits','Weddings','Still life'],
 ['Teams','Team directory','Dashboard','Import Excel','Settings']
]
all('.showcase article').forEach((card,index)=>{
 const [title,heading,...items]=previews[index]
 const cover=card.querySelector('.project-cover')
 const deck=document.createElement('span')
 deck.className='preview-deck'
 for(let j=0;j<9;j++){
  const screen=document.createElement('span')
  screen.className='mini'
  screen.innerHTML='<span class="mini-top">'+title+'<i></i></span><span class="mini-body"><span class="mini-copy"><b>'+([heading,title,items[2]][j%3])+'</b><span>'+items[j%3]+'</span><span>'+items[(j+1)%3]+'</span><span>'+items[(j+2)%3]+'</span></span><span class="mini-art"></span></span>'
  if([1,3,5,7].includes(j)){
   const art=screen.querySelector('.mini-art')
   const copy=screen.querySelector('.mini-copy')
   if(index===0||index===3||index===4){
    screen.classList.add('feature-shot')
    copy.innerHTML='<b>'+[title,heading,items[0],items[1]][(j-1)/2]+'</b>'
   }else{
    screen.classList.add('mini-report')
    art.innerHTML=(index===1?['825','49','29.06','21.38']:['Java','REST','Jersey','Tomcat'])[(j-1)/2]
   }
  }
  deck.append(screen)
 }
 cover.append(deck)
 const panel=card.querySelector('details')
 panel.addEventListener('toggle',()=>{
  card.querySelector('.project-action').textContent=panel.open?'Close project':'View project'
 })
})

// Scroll through the project gallery. Measure stationary wrappers, move their contents.
const gallery=$('#projects')
const galleryHeading=gallery.querySelector('.work-heading')
const workCards=all('.showcase article')
const smoothStep=value=>{
 const x=Math.max(0,Math.min(1,value))
 return x*x*(3-2*x)
}
let galleryFrame=0
function drawGallery(){
 galleryFrame=0
 if(!motion.matches)return
 const height=innerHeight
 const headingTop=galleryHeading.getBoundingClientRect().top
 const cards=workCards.map(card=>card.getBoundingClientRect())
 const cols=innerWidth>1000?3:innerWidth>660?2:1
 const titleIn=smoothStep((height-headingTop)/(height*.34))
 galleryHeading.style.setProperty('--title-offset',((1-titleIn)*62)+'px')
 galleryHeading.style.setProperty('--title-visibility',.15+.85*titleIn)
 cards.forEach(({top,width},i)=>{
  const card=workCards[i]
  const stagger=(i%cols)*.055
  const progress=(height-top)/height
  const arrival=smoothStep((progress-stagger)/.39)
  const remaining=1-arrival
  const side=cols===1?(i%2?1:-1):Math.sign(i%cols-(cols-1)/2)
  const centre=(top+width*.375)/height
  const pass=smoothStep((.49-centre+stagger*.45)/.19)
  const style=card.style
  style.setProperty('--rise',remaining*Math.min(98,height*.12)+'px')
  style.setProperty('--tilt',side*remaining*4+'deg')
  style.setProperty('--visibility',.12+.88*arrival)
  style.setProperty('--zoom',1+remaining*.22+pass*.09)
  style.setProperty('--reveal',pass)
  style.setProperty('--drift',(1-pass)*22+'%')
 })
}
function queueGallery(){
 if(!galleryFrame&&motion.matches)galleryFrame=requestAnimationFrame(drawGallery)
}
addEventListener('scroll',queueGallery,{passive:true})
addEventListener('resize',queueGallery)
addEventListener('pageshow',queueGallery)
motion.addEventListener('change',queueGallery)
new ResizeObserver(queueGallery).observe(gallery)
queueGallery()
