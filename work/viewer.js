// The model viewer uses the actual train on a straight stretch of test track.
// The journey, camera and boarding timer stay exactly where the driver left them.
let inspecting=false,inspectionDirty=false,displayLine=null;
let scenes=[],sceneNo=0,spinAngle=0,tilt=0,range=0;
const orbitArea=$('orbit'),touches=new Map();
function makeDisplay(){
 const saved=seed;seed=7830;
 const line=mesh(()=>route===7?monoBeam():track(false,true));
 const grass=mesh(()=>{
  box(weather===2?'e3ecf1':'77924c',-82,route===7?-5.7:-.79,0,840,.55,820);
  for(let side of [-1,1]){
   for(let j=0;j<20;j++){
    let x=-380+rand()*550;
    ball(pick(['618265','557c68','72916b']),x,-10,side*(135+rand()*102),83,15+rand()*27,49,25,12)
   }
   for(let j=0;j<244;j++){
    let x=-408+rand()*560,z=side*(45+rand()*62);
    woodland(x,z,rand()*8+9,swedish()||rand()<.13)
   }
  }
  for(let side of [-1,1])for(let j=0;j<17;j++){
    let x=j*22-284;
    for(let i=0;i<8;i++)woodland(x+rand()*17,side*(29+rand()*12),6+rand()*7,!swedish()?rand()>.91:rand()>.15)
  }
  for(let h of [-1,1])for(let j=0;j<14;j++){
   let x=h*(38+rand()*8)-(h<0?200:0),z=j*3.1-20;
   woodland(x,z,rand()*6+8,swedish())
  }
 });
 const verge=mesh(()=>{
  for(let s of [-1,1]){
   for(let j=-10;j<10;j+=.625){
    for(let k of [-1,1]){
     box('554b45',j,-.091,.787*s+.105*k,.116,.13,.076);
     box('615854',j,-.171,.787*s,.15,.058,.396)
    }
   }
   for(let x=-10;x<10;x+=2){
    quad('88858a',[x,-.263,s*2.611],[x+2,-.263,s*2.611],[x+2,-.53,s*3.23],[x,-.53,s*3.23])
   }
   for(let x=-10;x<10;x+=4){
    box('867963',x,.04,s*19,.151,1.34,.156);
    for(let y of [.071,.561])box('918571',x+2,y,s*19.061,4,.119,.084)
   }
   for(let i=0;i<95;i++){
    let x=20*rand()-10,z=s*(3.25+rand()*7),h=.02+.17*rand(),c=pick(['63914a','857e34','95ad5a']);
    for(let j of [-1,0,1])tri(c,[x-.052,-.52,z],[x+j*.088,h-.49,z+rand()*.16],[x+.052,-.52,z])
   }
  }
 });
 seed=saved;
 displayLine={line,grass,verge}
}
function displayShot(i){
 sceneNo=(i+scenes.length)%scenes.length;
 const [,angle,height,distance]=scenes[sceneNo];
 spinAngle=angle;tilt=height;range=distance;
 $('dots').innerHTML=scenes.map((_,j)=>'<i'+(j===sceneNo?' class="selected"':'')+'></i>').join('');
 $('modelName').textContent=routes[route].unit;
 inspectionDirty=true
}
function openDisplay(){
 if(menu||paused||phase==='bus'||$('finish').open||inspecting)return;
 endCall();inspecting=true;release();if(ac)ac.suspend();
 if(!displayLine)makeDisplay();
 let length=consist.reduce((n,car)=>n+car.length,0);
 scenes=[
  [route===2?6.6:4.99,route===2?.625:.485,.058,route===2?17.1:route===4?16.8:15.2],
  [1.32,.0,.048,route===4?12.7:10.8],
  [consist[0].length*.48,1.19,.212,consist[0].length*1.14],
  [boardingPoints[0]+1.81,1.89,.083,12.5],
  [route>=2?length*.4:route?52:79.77,1.32,.14,21.5],
  [length-4.25,PI-.53,.092,15.2],
  [length*.5,1.44,.35,length*1.17]
 ];
 if(route===12)scenes=[[4.1,.65,.116,13],[1.6,.01,.063,11],[5.1,1.44,.084,13.3],[15,1.61,.14,14],[length*.5,1.44,.28,length*1.17]];
 if(route>=9&&route<=11)scenes=[[3,.59,.146,10.6],[2,0,.056,8.5],[3,1.42,.16,8.75],[8.65,1.87,.13,10],[length*.5,1.44,.32,length*1.14]];
 $('cab').hidden=true;$('gallery').hidden=false;
 $('fx').getContext('2d').clearRect(0,0,innerWidth,innerHeight);
 displayShot(0);$('exitModel').focus({preventScroll:true})
}
function closeDisplay(){
 inspecting=false;touches.clear();$('gallery').hidden=true;$('cab').hidden=false;
 if(ac&&sound)ac.resume();
 $('inspect').focus({preventScroll:true})
}
function showDisplay(){
 if(!inspectionDirty)return;inspectionDirty=false;
 const aspect=innerWidth/innerHeight;
 let full=sceneNo===scenes.length-1;
 let d=range*(full?1.7778/max(1.39,min(2.28,aspect)):max(1,1.12/aspect));
 let lens=full&&aspect<1.39?2*Math.atan(.296*1.39/aspect)*180/PI:33;
 let h=2.03,center=-scenes[sceneNo][0];
 let pitch=clamp(tilt,-.08,1.37),radius=d*cos(pitch);
 let eye=[center+radius*cos(spinAngle),max(.66,h+d*sin(pitch)),radius*sin(spinAngle)];
 // Lift gently over the roof if the camera crosses the line behind a cab.
 let length=consist.at(-1).distance+consist.at(-1).length;
 let clearance=hypot(max(0,eye[0],-length-eye[0]),eye[2]);
 let approach=clamp((6.3-clearance)/4);
 eye[1]=max(eye[1],.66+7.8*approach*approach*(3-2*approach),full?d*.21:0);
 camera(eye,[center,h-.013*d,0],lens);
 let {line,grass,verge}=displayLine;
 draw(grass,0,0,0,0,false);
 for(let x=-390;x<=190;x+=20){
  draw(line,x,0,0,0,abs(center-x)<53);
  if(route!==7&&route!==12&&abs(center-x)<67)draw(verge,x,0,0,0,false)
 }
 previewStock();render([center,0,0],[0,0,0],0,false,0,full?.245:1)
}
function magnify(multiplier){
 range=clamp(range*multiplier,sceneNo===scenes.length-1?28:6.6,scenes[sceneNo][3]*(sceneNo===scenes.length-1?1.09:1.75));
 inspectionDirty=true
}
$('inspect').onclick=openDisplay;
$('exitModel').onclick=closeDisplay;
$('near').onclick=()=>magnify(.8);
$('far').onclick=()=>magnify(1.25);
$('prevCar').onclick=()=>displayShot(sceneNo-1);
$('nextCar').onclick=()=>displayShot(sceneNo+1);
orbitArea.onwheel=e=>{e.preventDefault();magnify(Math.exp(clamp(e.deltaY*.001,-.26,.26)))};
orbitArea.ondblclick=()=>displayShot(sceneNo);
orbitArea.onpointerdown=e=>{
 if(e.button!==0)return;
 orbitArea.setPointerCapture(e.pointerId);touches.set(e.pointerId,[e.clientX,e.clientY])
};
function separation(){let [a,b]=touches.values();return max(12,hypot(a[0]-b[0],a[1]-b[1]))}
orbitArea.onpointermove=e=>{
 const point=touches.get(e.pointerId);if(!point)return;
 let prev=touches.size===2?separation():0;
 touches.set(e.pointerId,[e.clientX,e.clientY]);
 if(prev){magnify(prev/separation());return}
 spinAngle+=(e.clientX-point[0])*5.6/innerWidth;
 tilt=clamp(tilt+(e.clientY-point[1])*2.4/innerHeight,-.08,1.37);
 inspectionDirty=true
};
orbitArea.onlostpointercapture=orbitArea.onpointercancel=orbitArea.onpointerup=e=>touches.delete(e.pointerId);
addEventListener('resize',()=>inspectionDirty=true);
function modelKeys(e){
 switch(e.code){
  case 'Escape':case 'KeyI':if(!e.repeat)closeDisplay();break;
  case 'ArrowLeft':displayShot(sceneNo-1);break;
  case 'ArrowRight':displayShot(sceneNo+1);break;
  case 'ArrowUp':magnify(.86);break;
  case 'ArrowDown':magnify(1/.86);break;
  default:return
 }
 e.preventDefault()
}
