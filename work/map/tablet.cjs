// Build the smaller map from the same natural-earth relief, preserving the vector overlays.
const fs=require('node:fs'),path=require('node:path'),sharp=require('sharp');
const source=fs.readFileSync(path.join(__dirname,'../relief.js'),'utf8');
const image=Buffer.from(source.split('base64,')[1].split('"')[0],'base64');
sharp(image).resize(3600).webp({quality:90}).toBuffer().then(data=>{
 fs.writeFileSync(path.join(__dirname,'../tablet-relief.js'),'const tabletReliefURL="data:image/webp;base64,'+data.toString('base64')+'";\n')
});
