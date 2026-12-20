// Mesh streams contain signed millimetres, signed unit normals, sRGB and 16-bit indices.
// A vehicle keeps one VAO even when it is used multiple times in both trains.
const library=new Map();
function readBody(name){
 if(library.has(name))return library.get(name);
 const [vData,iData]=models[name].slice(0,2).map(b64=>Uint8Array.from(atob(b64),c=>c.charCodeAt(0)));
 const v=new DataView(vData.buffer),buffer=new Float32Array(vData.length/12*11);
 for(let i=0,j=0;i<v.byteLength;i+=12,j+=11){
   for(let k=0;k<3;k++){
     buffer[j+k]=v.getInt16(i+2*k,true)/1000;
     buffer[j+3+k]=v.getInt8(i+6+k)/127;
     buffer[j+6+k]=v.getUint8(i+9+k)/255
   }
   const pane=v.getInt8(i+6)===-128;
   if(pane)buffer[j+3]=0;
   buffer[j+9]=pane?-3:-2;buffer[j+10]=0
 }
 const vao=gl.createVertexArray(),b=gl.createBuffer(),element=gl.createBuffer();
 gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,buffer,gl.STATIC_DRAW);
 for(let i=0;i<4;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i===3?2:3,gl.FLOAT,false,44,12*i)}
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,element);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,iData,gl.STATIC_DRAW);
 let part={vao,b,element,n:iData.byteLength/2};
 const cut=models[name][2];
 if(cut)part.leaves=[{...part,n:cut},{...part,n:part.n-cut,offset:cut*2}];
 library.set(name,part);return part
}
let consist=[],boardingPoints=[];
function rollingStock(){
 if(route>=14)return frenchStock();
 if(route>=12)return wildStock();
 if(route>=9)return funStock();
 const r=routes[route];
 train=readBody(r.key);
 door=readBody((route===0?'SJ':r.key)+'Door');
 consist=[];boardingPoints=[];
 let distance=0;
 function addUnit(name,length,reverse=false,entrances=[]){
  let unit={body:readBody(name),length,reverse,entrances,distance};
  for(let d of entrances)boardingPoints.push(distance+(reverse?length-d:d));
  distance+=length;consist.push(unit)
 }
 if(r.fleet){
  const [l,c,n,hd,cd]=r.fleet;
  addUnit(r.key,l,false,hd);
  for(let i=0;i<n;i++)addUnit(r.key+'Car',c,route<5&&i>=n/2,cd);
  if(route!==8)addUnit(r.key,l,true,hd)
 }else if(route===1){
  addUnit('TGV',22.15);addUnit('DuplexEnd',21.845,false,[3.46]);
  for(let i=0;i<6;i++)addUnit(i===3?'DuplexCentre':'Duplex',18.7,i>=3,[3.46]);
  addUnit('DuplexEnd',21.845,true,[3.46]);addUnit('TGV',22.15,true)
 }else{
  addUnit('X2000',17.397);
  for(let i=0;i<5;i++)addUnit(i===2?'Bistro':'Coach',24.95,false,[1.113,23.837]);
  addUnit('CabCoach',22.447,true,[21.334])
 }
 boardingPoints.sort((a,b)=>a-b);
 // Use three distinct vestibules with enough room for both queues.
 if(route>=5){boardingPoints=boardingPoints.slice(0,route===5?9:3);return}
  boardingPoints=boardingPoints.reduce((list,x)=>{if(!list.length||x-list.at(-1)>6)list.push(x);return list},[]).slice(0,3)
}
// Solve a rigid car chord between successive virtual coupling points.
// This keeps the bellows joined while each body rotates through bends.
function runConsist(front,opposite=false,display=false){
 if(route===15)return runMountain(front,display);
 if(route>=9&&route<=11)return runFun(front,display);
 const dir=opposite?-1:1,trackZ=x=>display?0:bend(x)-(opposite?5.25:0);
 let x=front,z=trackZ(x);
 for(let i=0;i<consist.length;i++){
  const {body,length,reverse,entrances}=consist[i];
  let X=x-dir*length,Z=trackZ(X);
  for(let j=0;j<3;j++){
   X=x-dir*sqrt(max(0,length*length-(Z-z)**2));Z=trackZ(X)
  }
  let h=reverse?X:x,k=reverse?Z:z,theta=Math.atan2(z-Z,x-X)+(reverse?PI:0);
  let forward=cos(theta),lateral=sin(theta);
  let visible=display||abs((x+X)/2-pos)<210;
  if(!display&&inCab()&&!opposite&&i>1)visible=false;
  if(visible){
    if(route===12&&!i)billyGear(h,k,theta,display);
    if(route===8&&i===0&&!menu)steamGear(h,k,theta,display);
    const cast=display||abs(x-pos)<64;
    draw(body,h,0,k,theta,cast,0,i===consist.length-1);
    if(route===12&&!display&&!opposite&&i>0){
     for(let j=0;j<2&&2*(i-1)+j<peopleCount;j++)draw(billyPassengers[(i-1)%2*2+j],h,0,k,theta,cast)
    }
    for(let d of entrances)for(let side of [-1,1]){
     let onPlatform=!display&&!opposite&&side===(reverse?-1:1);
     let t=onPlatform?doors:0;
     let slide=d+min(1,t*1.14)*(route===1||d>length/2?-1:1)*(route===4?1.44:route===1?1.26:route>=5?1.55:1.15);
     let out=side*.09*clamp(t*9);
     const angle=theta+(side<0?PI:0);
     if(door.leaves&&t){
      for(let j=0;j<2;j++){
       const shift=d+side*(1-2*j)*t*.769;
       draw(door.leaves[j],h-forward*shift-lateral*out,0,k-lateral*shift+forward*out,angle,cast)
      }
     }else draw(door,h-forward*slide-lateral*out,0,k-lateral*slide+forward*out,angle,cast)
    }
  }
  x=X;z=Z
 }
}
function previewStock(){
 runConsist(0,false,true)
}
function cabFocus(){
 return -boardingPoints[0]
}
function noseLamps(){
 if(route>=9&&route<=11){
  const pitch=Math.atan((funHeight(pos)-funHeight(pos-6))/6),a=slope(pos-3);
  const x=-.13*cos(pitch)-1.09*sin(pitch),y=funHeight(pos)+1.09*cos(pitch)-.13*sin(pitch);
  return [-.98,.98].map(z=>[pos+x*cos(a)-z*sin(a),y,bend(pos)+x*sin(a)+z*cos(a)])
 }
 if(route===15)return [[pos+.09,funHeight(pos)+2.98,bend(pos)]];
 const points=route===14?[[-1.81,1.43,.963]]:route===12?[[-.87,3.18,0]]:route===13?[[-.135,1.45,1.04]]:route===5?[[-.19,1.44,1.04]]:route===6?[[-.26,1.24,.82]]:route===7?[[-.1,1.24,.82]]:route===8?[[-.86,3.59,0]]:route===2?[[-1.924,1.91,1.114]]:route===3?[[-1.832,2.31,.925],[-2.586,2.77,0]]:route===4?[[-.728,1.72,1.042]]:route?[[-1.16,1.94,.459]]:[[-.66,1.91,.854],[-1.535,2.718,.317]];
 const theta=slope(pos-consist[0].length/2);
 return points.flatMap(([x,y,w])=>[-1,1].map(s=>[pos+x*cos(theta)-s*w*sin(theta),y,bend(pos)+x*sin(theta)+s*w*cos(theta)]))
}
