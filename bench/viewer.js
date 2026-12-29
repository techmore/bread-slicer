import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
const $=s=>document.getElementById(s),stage=$('stage')
const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
r.setPixelRatio(Math.min(devicePixelRatio,1.7));stage.prepend(r.domElement);$('err').remove()
const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,1,5000)
cam.up.set(0,0,1)
const controls=new OrbitControls(cam,r.domElement)
controls.minZoom=.4;controls.maxZoom=5
function draw(){r.render(scene,cam)}
controls.addEventListener('change',draw)
for(let [x,y,z,i] of [[300,-600,900,2.15],[-600,-200,500,1.2],[50,700,400,1.3]]){
 let l=new T.DirectionalLight(0xfffbef,i);l.position.set(x,y,z);scene.add(l)
}
scene.add(new T.AmbientLight(0xffffff,1.25))
const base=new T.Group(),skin=new T.Group(),drive=new T.Group(),deck=new T.Group(),frame=new T.Group(),guard=new T.Group(),loaf=new T.Group(),dry=new T.Group(),a=new T.Group(),b=new T.Group()
frame.add(a,b);scene.add(base,skin,drive,deck,frame,guard,loaf,dry)
const green=0x155d58,deep=0x122e33,light=0xe9e8dd,metal=0xb5c4c5,orange=0xf29a49,black=0x1b2627,wood=0xd6ad77
function mesh(g,n,geo,c,x,y,z,alpha=1){
 let m=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.51,metalness:c===metal?.53:.07,transparent:alpha<1,opacity:alpha,depthWrite:alpha===1}))
 m.name=n;m.position.set(x,y,z);g.add(m);return m
}
function box(g,n,c,x,y,z,w,d,h,f=0,t=1){
 return mesh(g,n,f?new RoundedBoxGeometry(w,d,h,2,f):new T.BoxGeometry(w,d,h),c,x,y,z,t)
}
function cyl(g,n,c,x,y,z,r,h,axis='z'){
 let m=mesh(g,n,new T.CylinderGeometry(r,r,h,40),c,x,y,z)
 if(axis==='z')m.rotation.x=Math.PI/2
 if(axis==='x')m.rotation.z=Math.PI/2
 return m
}
function mark(g,s,x,y,z,w,h,color){
 let cv=document.createElement('canvas');cv.width=640;cv.height=130
 let ctx=cv.getContext('2d');ctx.font='bold 100px Arial';ctx.fillStyle=color;ctx.textAlign='center';ctx.fillText(s,320,102,620)
 let map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace
 let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
 m.position.set(x,y,z);m.rotation.x=Math.PI/2;g.add(m)
}
let cv=document.createElement('canvas');cv.width=cv.height=256
let ctx=cv.getContext('2d'),fade=ctx.createRadialGradient(128,128,18,128,128,128)
fade.addColorStop(0,'#13262775');fade.addColorStop(.6,'#13262744');fade.addColorStop(1,'#13262700')
ctx.fillStyle=fade;ctx.fillRect(0,0,256,256)
let shadow=new T.Mesh(new T.PlaneGeometry(1100,846),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}));scene.add(shadow)
for(let s of [-1,1]){
 for(let j of [-1,1])cyl(base,'Leveling foot',black,s*263,j*194,10,21,20)
 box(base,'Side sill',green,s*281,0,57,62,472,74,7)
 box(drive,'Lift column',deep,s*277,2,245,36,422,310,6)
 for(let j of [-1,1]){
  cyl(drive,'Guide runner',metal,s*253,j*189,249,5,302)
  box(frame,'Crosshead bearing',orange,s*253,j*189,320,17,22,38,2)
 }
 box(skin,'Side access cover',green,s*303,0,258,18,472,332,7)
 for(let k=0;k<8;k++)box(skin,'Service cover detail',deep,s*312,106+k*12,312,2,6,87,1)
 box(skin,'Front post',light,s*279,-223,245,65,26,306,5)
 box(guard,'Latch reserve',orange,s*253,-242,140,36,14,33,4)
 cyl(guard,'Door pivot',metal,s*224,-235,393,10,43,'x')
}
box(base,'Sealed base',deep,0,0,30,620,465,20,6)
box(base,'Removable crumb drawer',metal,0,0,51,495,435,19,4)
box(base,'Drawer front',green,0,-231,65,501,16,59,4)
box(base,'Recessed pull',deep,0,-241,62,152,8,21,4)
box(base,'Drawer grip',metal,0,-247,70,141,7,6,2)
box(skin,'Rear shield',metal,0,224,243,558,14,304,5)
box(drive,'Lift and oscillator space',deep,0,0,424,570,420,48,7)
for(let s of [-1,1]){
 box(drive,'Opposing drive reserve',metal,125*s,0,455,194,228,50,8)
 box(drive,'Service cover interlock reserve',orange,251*s,155,452,36,64,36,3)
}
box(skin,'Service cap',green,0,0,490,624,472,20,9)
for(let s of [-1,1])box(skin,'Head side',green,s*301,0,448,22,472,66,4)
box(skin,'Rear head panel',deep,0,225,438,580,22,85,3)
box(skin,'Head fascia',light,0,-227,439,622,24,87,7)
mark(skin,'CAFÉ   /   B',-198,-240,441,189,37,'#123d3a')
box(skin,'Cycle indicator',deep,44,-241,440,126,6,37,5)
mark(skin,'READY',44,-245,440,122,20,'#99e2ba')
for(let [x,c,rad] of [[163,0x27ac78,15],[245,0xc43b23,21]]){
 cyl(skin,'Operator surround',x>200?0xffb628:deep,x,-246,440,rad+6,10,'y')
 cyl(skin,x>200?'Emergency stop reserve':'Cycle start',c,x,-258,440,rad,16,'y')
}
box(guard,'Transparent guard concept',0x75b3be,0,-237,244,493,6,291,3,.17)
for(let z of [102,386])box(guard,'Window rail',deep,0,-240,z,495,15,14,3)
for(let x of [-96,96])box(guard,'Door pull post',deep,x,-253,111,15,25,22,4)
box(guard,'Door pull',green,0,-268,111,215,16,21,5)
for(let side of [-1,1]){
 box(a,'A · frame beam',green,0,side*184,322,492,11,44,3)
 box(b,'B · frame beam',metal,0,side*203,322,492,11,44,3)
}
for(let s of [-1,1]){
 box(deck,'Lift-out bed rim',metal,0,s*166,83,492,12,13,2)
 box(deck,'Side guide',metal,s*244,0,119,6,340,48,2)
}
box(dry,'Plywood floor',wood,0,0,6.35,624,472,12.7)
for(let s of [-1,1]){
 box(dry,'Dry template upright',wood,s*272,0,176.7,12.7,460,320,2)
 for(let y of [-170,170]){
  box(dry,'Printed support',green,s*272,y,14.7,48,50,4)
  for(let j of [-1,1])box(dry,'Printed support',green,s*272+j*8.65,y,32.7,4,50,32)
 }
}
box(dry,'Loose deck template',wood,0,0,19.05,492,344,12.7)
let bread,pitch=12,mode=0,anim=0,p=0,selected
const sizes=[[340,170,125],[300,300,145],[480,160,150],[190,190,95]]
function bake(){
 if(bread){loaf.remove(bread);bread.geometry.dispose();bread.material.dispose()}
 let [L,W,H]=sizes[$('bread').selectedIndex],geo=new T.SphereGeometry(1,120,68),pos=geo.attributes.position,colors=[]
 for(let i=0;i<pos.count;i++){
  let x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
  let score=z>.32?Math.pow(Math.max(0,Math.cos((x+.26*y)*13)),24)*Math.min(1,(z-.32)*4):0
  let k= .5+.5*Math.cos(x*211+y*159)*Math.cos(y*312-z*98)
  pos.setXYZ(i,x*L/2,y*W/2,H*Math.max(0,(z+.48)/1.48)*(1-score*.09))
  let c=new T.Color(0xad5521).lerp(new T.Color(0xf2b557),.18+k*.29+score*.51)
  colors.push(c.r,c.g,c.b)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
 bread=mesh(loaf,'Loaf envelope',geo,0xffffff,0,0,100);bread.material.vertexColors=true
}
function bank(){
 const ref=document.getElementById('ref')
 if(ref)ref.remove()
 for(let group of [deck,a,b])for(let v of [...group.children])if(v.userData.slot){group.remove(v);v.geometry.dispose();v.material.dispose()}
 let count=0,cuts=0,L=sizes[$('bread').selectedIndex][0],last=-240
 for(let x=-Math.floor((240-.5)/pitch)*pitch;x<240;x+=pitch){
   let m=box(count%2?a:b,'Blade plane '+(count+1),metal,x,0,286,1.1,count%2?368:406,18)
   m.userData.slot=true
   for(let side of [-1,1]){
    box(count%2?a:b,'Blade end support',count%2?green:metal,x,side*(count%2?181:200),297.5,3,7,5).userData.slot=true
   }
   box(deck,'Matched comb bed',light,(x+last-(last===-240?1.3:0))/2,0,95,x-last-(last===-240?1.3:2.6),342,10).userData.slot=true
   count++;if(Math.abs(x)<L/2)cuts++;last=x
 }
 box(deck,'Matched comb bed',light,(241.3+last)/2,0,95,240-last-1.3,342,10).userData.slot=true
 $('stat').innerHTML='<b>'+count+' blade planes · '+pitch+' mm</b><br>'+cuts+' planes intersect this loaf<br>Nominal outside size 624 × 512 × 500<br>Blade price proxy $'+(Math.ceil(count/32)*182.61).toFixed(2)
 Array.from($('pitches').children).forEach(el=>el.classList.toggle('active',+el.textContent===pitch))
}
function resize(){
 let w=stage.clientWidth,h=stage.clientHeight,R=w/h,size=Math.max(940,1110/R)*(mode===2?1.42:1)
 Object.assign(cam,{left:-size*R/2,right:size*R/2,top:size/2,bottom:-size/2})
 cam.updateProjectionMatrix();r.setSize(w,h);draw()
}
function stroke(x){
 p=x;let v=mode===2||mode===4?0:x
 frame.position.z=mode===2?176:-180*v
 a.position.y=Math.sin(v*30*Math.PI)*4;b.position.y=-a.position.y
 $('stroke').value=Math.round(100*v);$('percent').textContent=Math.round(100*v)+'%';draw()
}
function stop(){cancelAnimationFrame(anim);anim=0;$('play').textContent='Preview one cycle'}
function view(i){
 if(selected){selected.material.emissive.set(0);selected=null}
 $('picked').textContent='Drag to orbit · Scroll to zoom · Select a part' 
 stop();mode=i
 for(let m of [base,deck,skin,frame,drive,guard])m.visible=i!==4
 guard.visible=i===0||i===2;skin.visible=i===0||i===2;drive.visible=i!==3&&i!==4;dry.visible=i===4
 guard.position.y=i===2?-310:0;skin.position.set(i===2?440:0,0,i===2?220:0)
 drive.position.x=i===2?-365:0;loaf.position.set(0,i===2?-130:0,i===4?-74.6:i===2?75:0)
 base.position.z=i===2?-145:0;shadow.visible=i!==2
 $('stroke').disabled=$('play').disabled=i===4||i===2
 $('explain').textContent=['One supervised cycle. The guard stays closed until a verified safe stop.','The cover is hidden for inspection. Two blade groups move oppositely. Their common downward stroke cuts the loaf.','Separated for inspection only. Moving supports, drive internals and wiring are schematic.','Compare loaf shape and pitch. A centered thin end piece may crumble. No force or jam simulation.','Plywood, layout tape and four printed supports. Use foam loaves. This dry fit fixture is never powered.'][i]
 Array.from($('views').children).forEach((el,j)=>el.classList.toggle('active',j===i))
 cam.position.set(...[[705,-1690,832],[790,-1500,855],[850,-1850,1100],[0,-1,1900],[830,-1510,1210]][i])
 controls.target.set(0,0,i===4?134:240);cam.zoom=1;controls.update();stroke(0);resize()
}
Array.from($('views').children).forEach((el,i)=>el.onclick=()=>view(i))
Array.from($('pitches').children).forEach(el=>el.onclick=()=>{stop();pitch=+el.textContent;bank();stroke(0)})
$('bread').onchange=()=>{stop();bake();bank();stroke(0)}
$('stroke').oninput=e=>{stop();stroke(e.target.value/100)}
$('play').onclick=()=>{
 if(anim){stop();return}
 $('play').textContent='Pause preview'
 let start=performance.now()
 function tick(t){let k=Math.min(1,(t-start)/6200);stroke(.5-.5*Math.cos(2*Math.PI*k));if(k<1)anim=requestAnimationFrame(tick);else stop()}
 anim=requestAnimationFrame(tick)
}
let start
r.domElement.onpointerdown=e=>start=[e.clientX,e.clientY]
r.domElement.onclick=e=>{
 if(!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>6)return
 let rect=r.domElement.getBoundingClientRect(),ray=new T.Raycaster()
 ray.setFromCamera({x:(e.clientX-rect.left)*2/rect.width-1,y:1-(e.clientY-rect.top)*2/rect.height},cam)
 if(selected)selected.material.emissive.set(0)
 selected=ray.intersectObjects(scene.children.filter(x=>x.visible),true).find(t=>t.object.name&&!t.object.material.transparent)?.object
 if(selected)selected.material.emissive.set(0xb45310)
 $('picked').textContent=selected?.name||'Select a component';draw()
}
for(let title of ['Head, lift and blade set','Bed, frame and drawer','Controls, guards and braking','Sensing, power and wiring','Labor, tax, freight and extras']){
 $('quotes').insertAdjacentHTML('beforeend','<label>'+title+'<input type="number" placeholder="USD" min="0" step="0.01"></label>')
}
function cost(){
 let vals=Array.from($('quotes').querySelectorAll('input'),x=>x.value),missing=vals.filter(x=>x==='').length,sum=vals.reduce((s,x)=>s+Math.round(Number(x)*100),0)
 $('cost').textContent=vals.some(x=>Number(x)<0)?'Enter nonnegative prices':(missing?missing+' quotes missing · ':'Total $'+(sum/100).toFixed(2)+' · ')+(sum>=100000?'At or above cap':'$'+((99999-sum)/100).toFixed(2)+' available below cap')
}
$('quotes').oninput=cost;cost();bake();bank();view(0);window.onresize=resize
