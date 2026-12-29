import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
const $=s=>document.getElementById(s), scene=new T.Scene(), camera=new T.OrthographicCamera(-1,1,1,-1,1,10000)
T.Object3D.DEFAULT_UP.set(0,0,1)
camera.up.set(0,0,1)
let r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
r.setPixelRatio(Math.min(devicePixelRatio,2))
$('viewport').prepend(r.domElement)
let controls=new OrbitControls(camera,r.domElement)
let dir=new T.DirectionalLight(0xfff5e5,2.1);dir.position.set(-400,-600,1200);scene.add(dir)
let fill=new T.DirectionalLight(0xdfeeff,1.6);fill.position.set(750,170,440);scene.add(fill)
let sky=new T.HemisphereLight(0xffffff,0xd3e4ee,1.8);sky.position.set(0,0,600);scene.add(sky)
const meshes=[],groups={},moves=[[0,0,-120],[0,0,45],[0,-430,-65],[-225,0,90],[225,0,90],[0,0,300],[0,80,510],[0,-150,-270],[0,-300,200]]
for(let [group,name,c,a,v,i] of DATA){
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex(i)
 geo=geo.toNonIndexed();geo.computeVertexNormals()
 const mat=new T.MeshStandardMaterial({color:'#'+c,roughness:.55,metalness:.18,transparent:a<1,opacity:a,depthWrite:a===1,side:T.DoubleSide})
 let mesh=new T.Mesh(geo,mat);mesh.name=name;mesh.userData.group=group;meshes.push(mesh)
 if(!groups[group]){let p=new T.Group();groups[group]=p;scene.add(p)}
 groups[group].add(mesh)
}
function label(group,x,y,z,w,h,text,color){
 let canvas=document.createElement('canvas');canvas.width=512;canvas.height=160
 let ctx=canvas.getContext('2d');ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color
 ctx.font='bold 112px Arial';ctx.fillText(text,256,88,490)
 let tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace
 let pl=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}))
 pl.rotation.x=Math.PI/2;pl.position.set(x,y,z);groups[group].add(pl)
}
label('08 Controls',-223,-265,76,112,33,'CAFÉ 48','#153f47')
label('07 Guards',0,-260,281,102,32,'48','#cfe4da')
label('08 Controls',336,-276,96,79,13,'SLICE   /   MM','#ffffff')
;['8','10','12','14'].forEach((v,i)=>label('08 Controls',295+i*27,-277,74,32,18,v,'#ffffff'))
const ground=document.createElement('canvas');ground.width=512;ground.height=512
let gc=ground.getContext('2d'),fade=gc.createRadialGradient(256,256,20,256,256,255)
fade.addColorStop(0,'#082b3b69');fade.addColorStop(.65,'#082b3b39');fade.addColorStop(1,'#082b3b00')
gc.fillStyle=fade;gc.fillRect(0,0,512,512)
let shade=new T.Mesh(new T.PlaneGeometry(1660,940),new T.MeshBasicMaterial({map:new T.CanvasTexture(ground),transparent:true,depthWrite:false}))
groups['01 Chassis'].add(shade)

function draw(){r.render(scene,camera)}
controls.addEventListener('change',draw)
let spread=0
function resize(){
 const {clientWidth:w,clientHeight:h}=$('viewport'),ratio=w/h
 const size=Math.max(850+spread*710,(1450+spread*610)/ratio)
 Object.assign(camera,{left:-size*ratio/2,right:size*ratio/2,top:size/2,bottom:-size/2})
 camera.updateProjectionMatrix();r.setSize(w,h);draw()
}
function reset(){camera.position.set(990,-2230,1200);camera.zoom=1;controls.target.set(0,0,210+spread*110);controls.update();resize()}
let prev
const names=Object.keys(groups)
for(let g of names){
 let b=document.createElement('button');b.textContent=g;b.className='on'
 b.onclick=()=>{groups[g].visible=!groups[g].visible;b.classList.toggle('on',groups[g].visible);draw()}
 $('groups').append(b)
}
function mode(m){
 spread=m===2?1:0
 names.forEach((g,i)=>{
 const p=groups[g];p.visible=m===1?![6,8].includes(i):m===3?[3,4,5].includes(i):true
 p.position.set(...moves[i]).multiplyScalar(spread)
 $('groups').children[i].classList.toggle('on',p.visible)
 })
 Array.from($('modes').children).forEach((b,i)=>b.classList.toggle('active',m===i))
 reset()
}
Array.from($('modes').children).forEach((b,i)=>b.onclick=()=>mode(i))
let down
r.domElement.onpointerdown=e=>down=[e.clientX,e.clientY]
r.domElement.onclick=e=>{
 if(!down||Math.hypot(down[0]-e.clientX,down[1]-e.clientY)>6)return
 let rect=r.domElement.getBoundingClientRect(),ray=new T.Raycaster()
 ray.setFromCamera({x:2*(e.clientX-rect.x)/rect.width-1,y:1-2*(e.clientY-rect.y)/rect.height},camera)
 let hit=ray.intersectObjects(meshes).find(h=>h.object.parent.visible&&!h.object.material.transparent)
 if(prev)prev.material.emissive.set(0)
 prev=hit?.object
 if(prev)prev.material.emissive.set(0x964413)
 $('label').textContent=prev?prev.name+'  /  '+prev.userData.group:'Select a component'
 draw()
}
window.onresize=resize;mode(0)
