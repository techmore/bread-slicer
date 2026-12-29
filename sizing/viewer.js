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
const PI=Math.PI,R=Math.sqrt(128),L=134,shaftZ=70
const brass=0xe19c3b,teal=0x0f9489,blue=0x375379
const group=(parent=scene,x=0,y=0,z=0)=>{let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
const crank=group(scene,0,0,shaftZ),input=group(scene,0,350,shaftZ),station=group(),rails=group(),demo=group(),heads=[],rods=[],pins=[]

const reducer=group()
for(let [g,radius,color] of [[crank,110,teal],[input,22,brass]]){
 let rim=new T.TorusGeometry(radius-3,4,12,100)
 rim.rotateY(Math.PI/2)
 mesh(g,'Schematic pitch wheel',rim,color,0,0,0)
 cyl(g,'Hub',color,0,0,0,14,20,'x')
 for(let i=0;i<6;i++){
  let ang=i*Math.PI/3
  box(g,'Pulley spoke',i?color:orange,0,Math.cos(ang)*radius/2,Math.sin(ang)*radius/2,10,radius-4,9,1).rotation.x=ang
 }
}
for(let sign of [-1,1]){
 let sine=88/350,cosine=Math.sqrt(1-sine*sine)
 box(reducer,'Nominal belt tangent',black,0,175+66*sine,70+sign*66*cosine,12,350*cosine,4).rotation.x=-sign*Math.asin(sine)
}
cyl(input,'Motor shaft',metal,-23,0,0,8,62,'x')
cyl(reducer,'Half hp induction motor envelope',deep,-177,350,70,99,270,'x')
for(let j=0;j<20;j++){
 let t=j*Math.PI/10
 box(reducer,'Motor fin',blue,-177,350+100*Math.cos(t),70+100*Math.sin(t),207,10,4,1).rotation.x=t
}
for(let x of [-291,-62])cyl(reducer,'End cap',metal,x,350,70,101,20,'x')
box(reducer,'Motor base',deep,-177,350,-34,228,220,12,3)
cyl(crank,'Cross shaft • redesign required',metal,0,0,0,9,144,'x')
for(let i=0;i<2;i++){
 let s=i?1:-1,c=i?teal:brass
 let label=i?'B':'A'
 let wheel=group(crank,s*65,0,0)
 cyl(wheel,'Crank '+label+' · hub face',c,0,0,0,16,14,'x')
 cyl(wheel,'Crank pin '+label,black,s*11,s*R,0,2.2,12,'x')
 cyl(wheel,'Axis',metal,s*7.5,0,0,4,1,'x')
 box(wheel,'Throw',deep,s*7.25,s*6,0,.5,11,2)
 cyl(crank,'Collar',deep,s*49,0,0,10,9,'x')
 box(station,'Bearing envelope',blue,s*33,0,65,16,32,40,3)
 cyl(station,'Bearing outer race',metal,s*33,0,70,11,18,'x')
 box(station,'Bearing pedestal',metal,s*33,0,27.5,16,32,35,1)
 let rod=group(),head=group()
 rods.push(rod);heads.push(head)
 cyl(rod,'Rod '+label+' · 96 mm standoff',c,0,0,L/2,4,96)
 for(let k of [0,1]){
  cyl(rod,'Link stem',metal,0,0,k?L-10:10,3,21)
  cyl(rod,'Pivot eye',deep,0,0,k*L,6,8,'x')
  cyl(rod,'Pivot '+label,light,0,0,k*L,2.5,10,'x')
 }
 box(head,'Slider '+label,c,0,s*13,0,400,10,16,2)
 box(head,'Upper joint '+label,deep,s*89,s*13,0,12,14,15,2)
 cyl(head,'Upper pin',metal,s*84,s*13,0,2,14,'x')
 for(let j of [-1,1]){
  box(rails,'Guide support',deep,j*211,s*13,120,12,19,240,2)
  box(rails,'150 mm rail · BER2490150',metal,j*204,s*13,200,9,9,150,1)
  box(head,'Guide block',c,j*195,s*13,0,10,20,31,2)
  box(head,'Frame stile '+label,c,j*185,s*13,112,10,10,224,1)
 }
 box(head,'Upper rail '+label,c,0,s*13,224,380,10,14,2)
 for(let n=i;n<30;n+=2)box(head,'Strip '+(n+1)+' · bank '+label,c,n*12-174,s*13,112,1.4,8,208)
}
for(let s of [-1,1])box(demo,'Feed bed envelope',metal,0,s*145,237,365,248,6,2,.65)
const moving=group(demo),intermediate=group(demo),beltMotor=group(demo,264,-323,258)
box(demo,'Viper fixed rail',deep,250,-211,258,20,384,35,3)
box(intermediate,'Intermediate stage',metal,233,-211,258,12,336,25,2)
box(moving,'Output stage',teal,223,-211,258,10,336,17,2)
cyl(demo,'5203 feed motor · 30 rpm no load',deep,326,-323,258,18,85,'x')
cyl(demo,'Feed gearbox',metal,286,-323,258,18,26,'x')
cyl(beltMotor,'60T feed pulley',brass,0,0,0,19.1,14,'x')
box(beltMotor,'Pulley index',black,8,9,0,1,16,4)
cyl(demo,'Belt return',blue,264,-60,258,19.1,14,'x')
for(let s of [-1,1])box(demo,'Timing belt path',black,264,-191.5,258+s*19.1,10,263,2)
box(moving,'Offset arm',blue,224,-299,282,16,16,35,2)
box(moving,'Pusher spine',deep,13,-299,304,429,14,18,3)
for(let n=-14;n<=14;n++)box(moving,'Comb finger envelope',brass,n*12,-251,303,5,84,73,2)
let loaf=mesh(moving,'Static loaf shape · no fracture physics',new T.SphereGeometry(1,40,20),0xbc702d,0,-134,294,.75)
loaf.scale.set(149,75,54)
function feedTravel(t){
 const mm=250*(.5-.5*Math.cos(t/96))
 moving.position.y=mm;intermediate.position.y=mm/2;beltMotor.rotation.x=-2*PI*mm/120
 $('travel').textContent=mm.toFixed(0)+' mm'
 $('cycle').value=t*1000/(192*PI)
}
let chart
function refresh(){
 let f=+$('force').value,m=+$('mass').value,eff=+$('eff').value/100,n=+$('engaged').value
 $('fv').textContent=f+' N';$('mv').textContent=m+' kg';$('ev').textContent=Math.round(100*eff)+'%';$('nv').textContent=n
 chart=calculate({force:f,mass:m,eff,blades:n})
 $('peak').textContent=chart.peak.toFixed(2)+' N·m';$('rms').textContent=chart.rms.toFixed(2)+' N·m'
 $('power').textContent=Math.round(chart.power)+' W';$('size').textContent=Math.ceil(chart.spec)+' W'
 $('avail').textContent=chart.available.toFixed(2)+' N·m'
 $('result').textContent=(chart.peak*1.5<=chart.available?'Within modeled rating only':'Exceeds modeled rating')+' · '+(chart.peak*1.5).toFixed(2)+' N·m with margin'
 let scale=Math.max(...chart.curve.map(x=>Math.abs(x)),chart.available/1.5)*1.15
 $('path').setAttribute('points',chart.curve.map((x,i)=>i/4+','+(96-x*84/scale)).join(' '))
 $('limit').setAttribute('transform','translate(0,'+(96-chart.available/1.5*84/scale)+')')
}
for(let id of ['force','mass','eff','engaged'])$(id).oninput=refresh
refresh()
const labels=['The small pulley turns five times per crank revolution. Diameters and supports are illustrative.','Two offset pins on one shaft alternate the direction of the guided frames.','End view along the shaft. The links rock as the pins turn.','A second motor extends and retracts the slide. The comb passes between the strips. Scrub the cycle to inspect.']
let angle=.56,mode=0,playing=true,previous=0,lastPaint=0
function pose(t){
 $('cursor').setAttribute('transform','translate('+(t*180/PI%360)+',0)');feedTravel(t);crank.rotation.x=t;input.rotation.x=t*5
 let z=[]
 for(let i=0;i<2;i++){
  let s=i?1:-1, y=s*R*Math.cos(t),h=shaftZ+s*R*Math.sin(t),dy=s*13-y
  let dz=Math.sqrt(L*L-dy*dy)
  rods[i].position.set(s*78,y,h);rods[i].rotation.x=-Math.atan2(dy,dz)
  heads[i].position.z=h+dz
  z.push(h+dz-shaftZ-Math.sqrt(L*L-169))
  $('d'+i).textContent=(z[i]>0?'+':'')+z[i].toFixed(1)+' mm'
  $('bar'+i).style.width=(50+z[i]*3.8)+'%'
 }
 $('phase').value=Math.round(t*180/PI)%360;$('deg').textContent=$('phase').value+'°';draw()
}
function resize(){
 let w=stage.clientWidth,h=stage.clientHeight,aspect=w/h,v=Math.max([280,330,300,890][mode],[840,590,360,1250][mode]/aspect)
 Object.assign(cam,{left:-v*aspect/2,right:v*aspect/2,top:v/2,bottom:-v/2})
 cam.updateProjectionMatrix();r.setSize(w,h);draw()
}
function setView(i){
 mode=i;reducer.visible=i===0||i===3;input.visible=reducer.visible;demo.visible=i===3
 rails.visible=i===1||i===3
 for(let h of heads)for(let p of h.children)p.visible=i===3||!p.name.match(/Strip|stile|Upper rail/)
 station.visible=i!==2
 cam.position.set(...[[1200,-610,710],[300,-1200,342],[1300,0,132],[1380,-820,1080]][i])
 controls.target.set(...[[-85,155,106],[0,0,132],[0,-12,132],[0,18,165]][i])
 $('help').textContent=labels[i]
 Array.from($('tabs').children).forEach((b,j)=>b.classList.toggle('chosen',i===j))
 cam.zoom=1;controls.update();resize()
}
function toggle(v){playing=v;$('run').textContent=v?'Pause':'Play';previous=0}
$('run').onclick=()=>toggle(!playing)
$('phase').oninput=()=>{toggle(false);angle=Math.floor(angle/(2*PI))*2*PI + +$('phase').value*PI/180;pose(angle)}
Array.from($('tabs').children).forEach((el,i)=>el.onclick=()=>setView(i))
function tick(ms){
 if(playing&&ms-lastPaint>31&&document.visibilityState==='visible'){
  angle=(angle+(previous?Math.min(150,ms-previous):0)*Number($('rate').value)*PI/30000)%(192*PI)
  previous=lastPaint=ms;pose(angle)
 }
 requestAnimationFrame(tick)
}
let press,selected
r.domElement.onpointerdown=e=>press=[e.clientX,e.clientY]
r.domElement.onclick=e=>{
 if(!press||Math.hypot(e.clientX-press[0],e.clientY-press[1])>6)return
 let b=r.domElement.getBoundingClientRect(),ray=new T.Raycaster(),list=[]
 ray.setFromCamera({x:(e.clientX-b.x)*2/b.width-1,y:1-2*(e.clientY-b.y)/b.height},cam)
 scene.traverseVisible(m=>{if(m.isMesh)list.push(m)})
 if(selected)selected.material.emissive.set(0)
 selected=ray.intersectObjects(list,false)[0]?.object
 if(selected)selected.material.emissive.set(0x7a2700)
 $('id').textContent=selected?.name||'Select a part to identify it';draw()
}
$('cycle').oninput=()=>{toggle(false);angle=+$('cycle').value*192*PI/1000;pose(angle)}
$('reset').onclick=()=>{toggle(false);angle=0;pose(0)}
window.onresize=resize;setView(0);pose(angle);toggle(!matchMedia('(prefers-reduced-motion: reduce)').matches);requestAnimationFrame(tick)
