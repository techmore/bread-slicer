const calc=require('./load.js'),assert=require('node:assert/strict'),fs=require('fs')
let lines=fs.readFileSync('budget.csv','utf8').trim().split('\n').slice(1)
assert.equal(lines.length,14)
let total=0
for(let l of lines){
 const [,sku,n,p,sum,url]=l.split(',')
 assert(Math.round(n*p*100)===Math.round(sum*100)&&sku&&url.startsWith('https://'))
 total+=Math.round(sum*100)
}
assert.equal(total,129092)
for(let f of [0,5,10,15,20]){
 const a=calc({force:f})
 assert(Math.abs(a.power-(a.meanSpeed*30*f+20)/.85)<.002)
 assert(a.rms<=a.peak)
 console.log(f,a.power,a.peak,a.spec)
}
assert(calc({force:15.52}).peak*1.5<calc().available)
assert(calc({force:15.53}).peak*1.5>calc().available)
