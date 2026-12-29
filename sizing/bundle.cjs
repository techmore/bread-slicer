const fs=require('fs'),esbuild=require('esbuild')
let js=esbuild.buildSync({entryPoints:['viewer.js'],bundle:true,minify:true,write:false,nodePaths:[require('path').resolve(require.resolve('three'),'../../..')]}).outputFiles[0].text
const read=f=>fs.readFileSync(f,'utf8')
const license=read(require('path').resolve(require.resolve('three'),'../../LICENSE'))
const rows=read('budget.csv').trim().split('\n').slice(1).map(l=>{
 const [n,id,q,u,p,url]=l.split(',')
 return '<tr><td>'+n+'</td><td><a href="'+url+'">'+id+'</a></td><td>'+q+'</td><td>$'+u+'</td><td>$'+p+'</td></tr>'
}).join('')
fs.writeFileSync('Motor.html',read('viewer.tpl').replace('__ROWS__',()=>rows).replace('__JS__',()=>'/*'+license+'*/\n'+read('load.js')+';'+js.replace(/<\/script/gi,'<\\/script')))
