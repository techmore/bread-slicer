const fs=require('fs'),esbuild=require('esbuild')
let js=esbuild.buildSync({entryPoints:['viewer.js'],bundle:true,minify:true,write:false,nodePaths:[require('path').resolve(require.resolve('three'),'../../..')]}).outputFiles[0].text
const read=f=>fs.readFileSync(f,'utf8')
const license=read(require('path').resolve(require.resolve('three'),'../../LICENSE'))
fs.writeFileSync('explore.html',read('viewer.tpl').replace('__DATA__',()=>read('geometry.json')).replace('__JS__',()=>'/*'+license+'*/\n'+js.replace(/<\/script/gi,'<\\/script')))
