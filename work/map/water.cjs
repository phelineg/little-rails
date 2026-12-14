const fs=require('fs'),shp=require('shapefile');
process.chdir(__dirname);
(async()=>{
let paths=['',''];
for(let [i,name] of ['lakes','rivers_lake_centerlines'].entries()){
let content=await shp.read('ne_10m_'+name+'.shp');
function line(pts){
 if(!pts?.length)return;
 if(Array.isArray(pts[0][0])){pts.forEach(line);return}
 if(!pts.some(([x,y])=>x>-11&&x<33&&y>40&&y<71))return;
 paths[i]+='M'+pts.map(([x,y])=>x.toFixed(3)+' '+(-y).toFixed(3)).join('L')+(i?'':'Z')
}
for(let f of content.features)line(f.geometry?.coordinates)
}
fs.writeFileSync('../water.js','const [lakes,rivers]='+JSON.stringify(paths)+'.map(d=>new Path2D(d));\n')
})()
