// SI units. Shaft-load screen for two equally loaded offset sliders.
function calculate({force=10,blades=30,mass=2,loss=20,eff=.85,margin=1.5}={}){
 const rpm=1725/5,omega=rpm*Math.PI/30,available=2.07*5*eff
 let peak=0,sum=0,squares=0,top=0,low=1,fast=0,curve=[]
 const steps=1440
 for(let i=0;i<steps;i++){
  const t=i*2*Math.PI/steps
  let torque=loss/omega
  for(let s of [-1,1]){
   const r=s*Math.sqrt(128)*.001, u=r*Math.sin(t),v=r*Math.cos(t),d=s*.013-v
   const h=Math.sqrt(.134**2-d*d)
   const z=u+h, dz=v-d*u/h, ddz=-u-(u*u+d*v)/h-(d*u)**2/h**3
   const resist=force*blades/2*Math.abs(dz)
   torque+=resist+mass*(omega*omega*ddz+9.80665)*dz
   top=Math.max(top,z);low=Math.min(low,z);fast=Math.max(fast,Math.abs(dz)*omega)
  }
  peak=Math.max(peak,Math.abs(torque));sum+=torque;squares+=torque**2;curve.push(torque)
 }
 return {rpm,available,stroke:(top-low)*1000,meanSpeed:(top-low)*rpm/30,fast,peak,rms:Math.sqrt(squares/steps),power:sum*omega/steps/eff,spec:peak*margin*omega/eff,curve}
}
if(typeof module!=='undefined')module.exports=calculate
