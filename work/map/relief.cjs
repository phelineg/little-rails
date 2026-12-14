const fs=require('fs'),sharp=require('sharp');
process.chdir(__dirname);
const src=fs.readFileSync('relief/NE2_50M_SR_W/NE2_50M_SR_W.tif');
const bytes=Buffer.alloc(10800*5400*3);
for(let i=0;i<5400;i++){
 let offset=src.readUInt32LE(174987028+i*4);
 src.copy(bytes,32400*i,offset,offset+32400);
}
const terrain=sharp(bytes,{raw:{width:10800,height:5400,channels:3}});
terrain.clone().resize(900).png().toFile('../globe.png');
terrain.resize(7200).webp({quality:86}).toBuffer().then(buffer=>{
 console.log(buffer.length);
 fs.writeFileSync('../relief.js','const reliefURL="data:image/webp;base64,'+buffer.toString('base64')+'";\n')
});
