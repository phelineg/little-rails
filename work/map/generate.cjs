const fs=require('fs'),iso=require('i18n-iso-countries'),sharp=require('sharp');
const topo=require('topojson-client');
process.chdir(__dirname);
const world=require('./world.json'),countries=topo.feature(world,world.objects.countries).features;
const out={};
const labels=new Intl.DisplayNames(['en'],{type:'region'});
(async()=>{
for(let f of countries){
 let code=(f.id&&iso.numericToAlpha2(f.id))||({'Kosovo':'XK','N. Cyprus':'CY','Somaliland':'SO','Indian Ocean Ter.':'AU','Siachen Glacier':'--'}[f.properties.name]);
 if(!code||code=='--')continue;
 let g=f.geometry,polys=g.type==='Polygon'?[g.coordinates]:g.coordinates;
 if(!out[code]){
 let file='node_modules/flag-icons/flags/4x3/'+code.toLowerCase()+'.svg';
 let flag=fs.existsSync(file)?(await sharp(file).resize(112).png({palette:true}).toBuffer()).toString('base64'):'';
 out[code]=[labels.of(code),flag,[]]
 }
 for(let poly of polys){
 let data=poly.map(ring=>ring.flatMap(([x,y])=>[Math.round(x*1000),Math.round(-y*1000)]));
 out[code][2].push(data)
 }
}
console.log(Object.keys(out).length,Object.entries(out).filter(([k,v])=>!v[1]).map(([k])=>k));
const credit=fs.readFileSync('node_modules/flag-icons/LICENSE','utf8');
fs.writeFileSync('../countries.js','/* Natural Earth 1:50m via world-atlas. Flag icons:\n'+credit+'\n*/\nconst geoData='+JSON.stringify(out)+';\n')
})()
