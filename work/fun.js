// The park is a separate destination. It has no country polygon or geographic waypoints.
routes.push(
 {name:'Fun Rides',code:'FUN',train:'Little Choo Choo',unit:'Buttercup Railway · No. 1',key:'Buttercup',max:60,dist:[0,520,1060],stations:['Buttercup Park','Bunny Meadow','Windmill Hill']},
 {name:'Fun Rides',code:'FUN',train:'Ghost Train',unit:'Moon Castle · Boo Express',key:'Ghost',max:60,dist:[0,500,1040],stations:['Pumpkin Patch','Boo Bridge','Moon Castle']},
 {name:'Fun Rides',code:'FUN',train:'Dragon Coaster',unit:'Star Pier · Dragon Coaster',key:'Dragon',max:100,dist:[0,1260],stations:['Dragon Gate','Star Pier']}
);
let previousWeather=0;
const parkIcon='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 50"><path fill="#ffc12c" d="M31 16V0l17 4-15 5v7z"/><path fill="#fff9dc" d="M6 48l3-25 23-11 23 11 3 25z"/><path fill="#eb3158" d="M6 48l3-25-7 1 30-12-13 12-3 24zm52 0-3-25 7 1-30-12 13 12 3 24zM32 12l6 12 2 24H24l2-24z"/><path fill="#43245b" d="M32 28l9 20H23z"/><path stroke="#ffc12c" stroke-width="3" d="M4 24h56M3 48h58"/></svg>';
function parkMap(){
 const h=paused?H*.92:2*my-H*.085;
 const pink='#e74b69',navy='#244b78',yellow='#ffbd40',cream='#fff4d1',teal='#15979a';
 const palette=[pink,yellow,teal,'#8959a7'];
 const sky=mp.createLinearGradient(0,0,0,h);
 sky.addColorStop(0,'#5caaca');sky.addColorStop(1,'#fff0c7');
 mp.fillStyle=sky;mp.fillRect(0,0,W,H);
 const s=min(W/1000,h/480);
 mp.translate(W/2,h);mp.scale(s,s);
 function dot(x,y,r,c){mp.fillStyle=c;mp.beginPath();mp.arc(x,y,r,0,2*PI);mp.fill()}
 function poly(c,...p){mp.fillStyle=c;mp.beginPath();for(let [x,y] of p)mp.lineTo(x,y);mp.fill()}
 function line(c,w,...p){mp.beginPath();for(let [x,y] of p)mp.lineTo(x,y);mp.strokeStyle=c;mp.lineWidth=w;mp.stroke()}
 dot(237,-328,72,'#ffe9a8');
 for(let [x,y] of [[-407,-280],[-185,-361],[81,-265],[380,-334]]){
  for(let i=-2;i<=2;i++)dot(x+27*i,y-6*(2-abs(i)),32-7*abs(i),'#ffffffca')
 }
 for(let i=-9;i<=9;i++)dot(i*178,150+38*sin(i*1.5),345,'#7ec4a4');
 // A skyline of castle turrets, a big wheel and a winding elevated track.
 for(let i=-2;i<=2;i++){
  const x=i*54+7,y=-286+abs(i)*39;
  mp.fillStyle=i%2?'#f5c087':cream;mp.fillRect(x-30,y,60,278);
  poly(i%2?pink:'#765192',[x-38,y],[x,y-68],[x+38,y]);
  line(navy,2,[x,y-68],[x,y-101]);poly(yellow,[x,y-100],[x+32,y-90],[x,y-82]);
  dot(x,y+21,8,navy);mp.fillStyle=navy;mp.fillRect(x-8,y+21,16,19)
 }
 mp.save();mp.translate(-285,-193);mp.lineCap='round';
 for(const r of [131,116]){mp.beginPath();mp.arc(0,0,r,0,2*PI);mp.strokeStyle=cream;mp.lineWidth=5;mp.stroke()}
 for(let i=0;i<16;i++){
  const a=i*PI/8,x=131*cos(a),y=131*sin(a);
  line(cream,3,[x,y],[-x,-y]);dot(x,y,15,navy);dot(x,y,12,palette[i%4]);line(cream,4,[x-7,y-3],[x+7,y-3])
 }
 line(navy,13,[-75,203],[0,0],[75,203]);dot(0,0,27,pink);dot(0,0,17,yellow);mp.restore();
 function rail(x){return -144-104*cos((x-316)*.012)-42*cos((x-290)*.019)}
 let path=[];for(let x=28;x<max(850,W/s);x+=4){
  path.push([x,rail(x)]);
  if(x%24===0){line('#4c8294',5,[x,rail(x)],[x,50]);line('#4c8294',3,[x,rail(x)],[x+24,rail(x+24)+41])}
 }
 line(navy,21,...path);line(cream,15,...path);line(pink,10,...path);
 for(let i=0;i<4;i++){let x=235+36*i;mp.save();mp.translate(x,rail(x)-19);mp.rotate(Math.atan((rail(x+2)-rail(x-2))/4));dot(0,-9,12,navy);mp.fillStyle=palette[i];mp.fillRect(-17,-5,34,19);mp.restore()}
 for(let i=-10;i<=10;i++)dot(i*116,140+18*sin(i),221,i%2?'#41a688':'#38947c');
 mp.fillStyle='#267963';mp.fillRect(-W/s,-18,2*W/s,H/s);
 for(let i=-18;i<18;i++){
  let x=43*i,y=-430+57*cos(x*.006);
  line(navy,2,[x,y],[x+43,-430+57*cos((x+43)*.006)]);
  poly(palette[(i+20)%4],[x,y],[x+35,y-10*sin(x*.006)],[x+17,y+34])
 }
 mp.setTransform(dpr,0,0,dpr,0,0)
}

const candy='e32740',lemon='ffcd39',mint='1bb48d',plum='672984',glow='fff0b5',tire='212133';
let park={};
function face(x,y,z,r,dir=1){
 for(let side of [-1,1]){
  ball(tire,x,y+.08*r,z+side*.4*r,.092*r,.19*r,.139*r,12);
  ball('ffffff',x+dir*.071*r,y+.147*r,z+side*.38*r,.047*r);
  ball('ff8481',x-dir*.067*r,y-.16*r,z+side*.59*r,.09*r,.087*r,.15*r)
 }
 for(let i=-3;i<=3;i++)ball(tire,x+dir*.03*r,y+r*(.011*i*i-.29),z+i*.069*r,r*.052)
}
function parkEngine(){
 const ghost=route===10,main='058577',band=ghost?'92f6db':lemon,roof=ghost?'3e2257':candy;
 box(roof,-2.87,.79,0,5.63,.32,2.52);
 box(band,-2.87,.98,0,5.63,.085,2.55);
 for(let s of [-1,1]){
  rod(tire,[-.28,.684,s*.753],[.053,.684,s*.753],.113);
  rod(band,[.052,.684,s*.753],[.143,.684,s*.753],.196,.196,14);
  for(let i=0;i<13;i++)oval(band,-.261-i*.439,.811,s*1.268,.038,.038,.028,6,4)
 }
 if(ghost){
  // A floating sheet with a crooked hat, a scalloped hem and a pumpkin lantern.
  const sheet='d2fffb';
  box(plum,-4.01,1.52,0,3.25,1.07,2.29,.94);
  for(let s of [-1,1]){
   rod(band,[-5.58,1.17,s*1.16],[-.65,1.17,s*1.16],.059);
   for(let j=0;j<4;j++)oval(lemon,-5.22+j*.58,1.66,s*1.142,.142);
   oval(glow,-.13,1.09,s*.98,.155,.166,.166)
  }
  oval(sheet,-1.44,2.26,0,1.34,1.39,1.3,24,16);
  rod(sheet,[-1.44,1.21,0],[-1.44,2.29,0],1.39,1.31,24);
  for(let j=0;j<13;j++)oval(sheet,-1.44+1.11*cos(2*PI*j/13),1.22,1.11*sin(2*PI*j/13),.327);
  face(-.173,2.29,0,1.13);
  rod(plum,[-1.48,3.38,0],[-1.48,3.47,0],1.23,1.23,24);
  rod('48265e',[-1.48,3.47,0],[-2.36,4.62,.23],.85,.02,20);
  rod(lemon,[-1.57,3.56,0],[-1.66,3.71,.03],.812,.72,18);
  for(let i=0;i<6;i++){
   const a=PI*i/3;
   oval(glow,-1.609+.761*cos(a),3.619,.015+.746*sin(a),.068)
  }
  for(let s of [-1,1]){
   rod('663283',[-5.499,1.96,s*1.05],[-5.499,2.597,s*1.05],.053);
   oval(lemon,-5.499,2.729,s*1.05,.139,.223,.139);
   oval(glow,-5.499,2.706,s*1.05,.155,.134,.155)
  }
  oval(glow,-2.36,4.62,.23,.157);
  for(let j=0;j<8;j++)oval('ff8523',-4.34+.5*cos(j*PI/4),2.59,.5*sin(j*PI/4),.456,.8,.44);
  rod(mint,[-4.34,3.21,0],[-4.12,3.75,0],.186);
  return
 }
 if(route===11){
  // Round snout, horns, ears, cheeks and a row of golden scales.
  oval('ea383a',-3,1.49,0,2.71,.89,1.21,22,12);
  oval(candy,-1.94,2.24,0,1.28,1.32,1.34,24,16);
  oval('ffad34',-.78,1.77,0,.92,.6,1.12,24,12);
  for(const s of [-1,1]){
   for(let j=0;j<3;j++){
    const x=-1.821-j*.23;
    oval('ffb23a',x,2.204,s*(1.337-.039*j),.067,.073,.039)
   }
   for(let j=0;j<2;j++)rod('ffcb58',[-2.506,2.536,s*1.242],[-3.167-.049*j,2.84-.164*j,s*1.599],.096,.037);
   rod('fffbce',[-.118,1.676,s*.512],[-.161,1.428,s*.494],.103,.018);
   oval('80352b',-.16,2.112,s*.37,.121,.113,.124);
   oval('fffde1',-1.11,2.78,s*.73,.43,.48,.487,16,9);
   oval(tire,-.792,2.81,s*.812,.192,.29,.221,16);
   oval('ffffff',-.643,2.93,s*.86,.061);
   rod(lemon,[-2.15,3.05,s*.76],[-2.9,4.04,s*1.08],.32,.031,13);
   rod('f24b31',[-2.41,2.48,s*1.08],[-3.4,2.93,s*1.68],.42,.061);
   for(let j=0;j<3;j++)oval(lemon,-3.22-j*.71,1.66,s*1.06,.28,.31,.16)
  }
  for(let j=0;j<4;j++)rod(lemon,[-3-j*.68,2,0],[-3.29-j*.68,3.14-j*.23,0],.48,.03);
  for(let j=-5;j<=5;j++)oval(tire,.125-.015*j*j,1.61+j*j*.006,j*.123,.065);
  return
 }
 for(let j=0;j<18;j++){
  const a=j*PI/9;
  oval('b5652b',-.241,1.79+.766*cos(a),.766*sin(a),.023,.031,.031,7,4)
 }
 rod('996331',[-2.244,2.54,0],[-2.244,3.126,0],.073);
 rod(lemon,[-2.244,2.912,0],[-2.244,3.19,0],.147,.124,12);
 rod(roof,[-2.244,3.052,0],[-2.244,3.108,0],.15,.145,12);
 for(let s of [-1,1]){
  for(let x of [-3.759,-2.53,-1.257,-.723])rod('e99628',[x,1.911,s*.797],[x,1.911,s*.974],.071);
  box(roof,-4.717,1.401,s*1.121,1.424,.589,.076);
  for(let i=0;i<4;i++)oval(glow,-4.075-.424*i,3.19,s*1.37,.061,.061,.048)
 }
 const drum=(c,x,X,r,R=r)=>rod(c,[x,1.79,0],[X,1.79,0],r,R,32);
 drum(main,-4.38,-.55,.879);
 for(let x of [-3.84,-2.55,-1.27,-.67])drum(band,x,x+.09,.908);
 drum(tire,-.55,-.33,.92,.854);drum(lemon,-.33,-.24,.816);
 drum('fff4cd',-.24,-.16,.727);face(-.144,1.79,0,.82);
 for(let s of [-1,1]){
  oval(glow,-.13,1.09,s*.98,.155,.166,.166);
  rod(lemon,[-3.84,1.91,s*.95],[-.65,1.91,s*.95],.047);
  for(let j of [-3.99,-5.51])rod(roof,[j,1.01,s*1.04],[j,3.17,s*1.04],.085);
  box(main,-4.72,1.38,s*1.07,1.66,.78,.128);
  box(lemon,-4.72,1.8,s*1.07,1.7,.095,.15);
  oval(band,-4.71,1.4,s*1.185,.3,.3,.046)
 }
 box(roof,-4.81,3.22,0,2.07,.21,2.73);box(band,-4.81,3.11,0,2.11,.062,2.74);
 rod(roof,[-1.3,2.34,0],[-1.3,3.41,0],.27,.45,18);
 for(let y of [2.78,3.45])rod(band,[-1.3,y,0],[-1.3,y+.117,0],y>3?.5:.355,y>3?.5:.37,20);
 oval(lemon,-2.97,2.58,0,.39,.45,.39,16);
}
function funStock(){
 consist=[];boardingPoints=[];
 const colors=route===9?['098878','1972c9',candy,lemon]:route===10?[plum,'9242bb','355196',plum]:[candy,'dc3538','ef6831',candy];
 door=mesh(()=>{
  box(colors[0],0,1.37,1.339,1.41,.84,.092);
  box(lemon,0,1.818,1.339,1.46,.079,.12);
  ball(glow,0,1.42,1.404,.209,.209,.033)
 });
 for(let i=0;i<4;i++){
  const length=i?4.8:6,distance=i?6+(i-1)*length:0,c=colors[i],x=-length/2;
  const body=mesh(()=>{
   box(iron,x,.55,0,length,.18,.67);
   for(let a of [-1.04,1.04-length])for(let s of [-1,1]){
    const wheel=(col,r,d)=>rod(col,[a,.453,s*(d-.11)],[a,.453,s*d],r,r,18);
    wheel(tire,.453,.93);wheel(candy,.368,1);wheel(lemon,.151,1.052);
    for(let j=0;j<6;j++)rod(lemon,[a,.453,s*1.01],[a+.35*cos(j*PI/3),.453+.35*sin(j*PI/3),s*1.01],.028)
   }
   if(!i)parkEngine();
   else{
    box(c,x,.72,0,4.49,.33,2.57);box(lemon,x,.89,0,4.47,.062,2.6);
    for(let s of [-1,1]){
     box(c,x+s*2.15,1.38,0,.187,.98,2.57);
     box('534368',x+s*1.69,1.153,0,.73,.47,2.37);
     box('faad55',x+s*1.67,1.427,0,.744,.14,2.36);
     for(let k of [-1,1]){
      box(c,x+k*1.46,1.37,s*1.223,1.51,.86,.121);
      for(let j of [-1,0,1])oval(j===0?glow:lemon,x+k*1.46+j*.419,1.368,s*1.289,.123,.123,.039);
      box(lemon,x+k*1.46,1.82,s*1.223,1.53,.09,.164);
      if(route!==11)rod(lemon,[x+k*2,1.68,s*1.19],[x+k*2,3.11,s*1.19],.06)
     }
    }
    box(c,x,1.37,-1.223,1.465,.86,.125);
    if(route!==11){
     box(c,x,3.133,0,4.53,.18,2.79);
     for(let j=-3;j<=3;j++)box(j%2?c:'fff3cc',x+j*.64,3.25,0,.64,.119,2.818)
    }else rod(lemon,[x-2.1,1.79,0],[x-2.34,2.66,0],.43,.04)
   }
   for(let j=9;j<usedFloats;j+=11)geom[j]=-2
  });
  if(!i)train=body;else boardingPoints.push(distance+length/2);
  consist.push({body,length,distance})
 }
}

// Keep every station approach level and straight for boarding. The coaster
// uses the same profile for car pitch, rails, grade speed and the driver's eye.
function funBend(x){
 const d=routes[route].dist;
 for(let i=1;i<d.length;i++){
  const t=(x-d[i-1]-53)/(d[i]-d[i-1]-127);
  if(t>0&&t<1)return (i===1?1:-1)*sin(PI*t)**2*(route===11?44*sin(PI*5*t):26*cos(PI*t*2))
 }
 return 0
}
function funHeight(x){
 if(route===15)return alpineHeight(x);
 if(route!==11)return 0;
 for(const [a,b,h] of [[45,334,38],[334,565,18],[565,857,44],[857,1027,15],[1027,1185,9]]){
  if(x>a&&x<b)return h*sin(PI*(x-a)/(b-a))**2
 }
 return 0
}
function runFun(front,display){
 let x=front;
 for(let i=0;i<consist.length;i++){
  const {body,length}=consist[i],h=funHeight(x),z=bend(x);
  let u=x-length;
  for(let n=0;n<5;n++)u=x-length/Math.hypot(1,(z-bend(u))/(x-u),(h-funHeight(u))/(x-u));
  const yaw=Math.atan2(z-bend(u),x-u),pitch=Math.asin((h-funHeight(u))/length);
  function put(model,d=0){
   draw(model,x-d*cos(yaw)*cos(pitch),h-d*sin(pitch),z-d*sin(yaw)*cos(pitch),yaw,true,pitch)
  }
  put(body);
  if(i){
   put(door,length*.5+(display?0:doors*1.52));
   if(!display&&peopleCount>=i)put(park.riders,length*.5)
  }else if(!display&&route===9&&!inCab()){
   for(let j=0;j<4;j++){
    const t=(time*.79+j*.25)%1;
    draw(park.puffs[j],x-1.3-t*(1.9+speed*.04),h+3.74+t*2.7,z+.25*sin(5*t),0,false)
   }
  }
  x=u
 }
}
function funCamera(){
 const narrow=innerWidth/innerHeight<.91,a=slope(pos),h=funHeight(pos),z=bend(pos);
 const local=(u,y,v)=>[pos+u*cos(a)-v*sin(a),h+y,z+u*sin(a)+v*cos(a)];
 const moving=phase==='travel',boarding=!moving&&view===1&&(stop>0||phase!=='wait'&&phase!=='ready');
 const pitch=Math.atan((funHeight(pos+4)-funHeight(pos-4))/8);
 if(inCab()){
  const y=route===11?2.45:2.79;
  camera(local(.38,y,0),[pos+17,funHeight(pos+17)+y-1.68,bend(pos+17)],(narrow?79:64)+(boostFactor-1)*5)
 }else if(boarding){
  camera(local(-5.3,4.7,narrow?16.9:12.4),local(-12,.83,2.1),narrow?68:51)
 }else if(view===2){
  camera(local(-25,10,14),[pos-4,funHeight(pos-4)+.7,bend(pos-4)],narrow?77:53)
 }else{
  camera(local(7.5,4.05+max(0,7*sin(pitch)),narrow?11.8:8.6),[pos-5,funHeight(pos-5)+.89,bend(pos-5)],narrow?64:44)
 }
}
function parkStation(i){
 const trim=[mint,plum,candy][route-9];
 box('b36c4f',-10,.125,4.89,37,1.5,6.6);
 box('ffe3b0',-10,.883,4.89,37,.04,6.6);
 box(lemon,-10,.914,1.89,37,.03,.24);
 for(let j of [-27,8]){
  box(trim,j,2.37,7.89,.2,3.8,.22);
  ball(glow,j,4.31,7.89,.24)
 }
 for(let j=-27;j<=8;j+=.62)box(trim,j,1.24,7.91,.32,.71,.12);
 box(creamPark,-9.5,1.62,7.9,35,.11,.18)
 // Two boards visible from the platform and on approach.
 for(let x of [-9,6]){
  box(trim,x,3.63,-3.96,7.4,1.42,.27);
  sign(i,x,3.63,-3.79,7.08,1.15);
  for(let k of [-1,1]){
   rod(wood,[x+k*3.47,-.6,-4.01],[x+k*3.47,4.61,-4.01],.112);
   ball(glow,x+k*3.47,4.67,-4.01,.22)
  }
 }
 for(let j=0;j<10;j++){
  const x=-25+3.16*j;
  box(j%2?trim:creamPark,x,4.16,-8,3.16,.22,4.7);
  for(let z of [-6,-10])rod(wood,[x,0,z],[x,4.1,z],.086);
  ball(glow,x,3.89,-5.95,.16)
 }
}
const creamPark='fff4d2';
function bunny(){
 const coat='fff5de';
 oval(coat,0,1.49,0,1.37,1.65,1.38,16,10);
 for(let s of [-1,1]){
  oval(coat,-.4,.4,s*.92,.94,.499,.62);
  oval(coat,0,4.36,s*.63,.43,1.53,.39,12,10);
  oval('ff8faa',-.235,4.48,s*.63,.26,1.22,.222,12,10)
 }
 oval(coat,0,3.01,0,1.34,1.18,1.45,22,12);
 oval('ff9790',-1.397,2.999,0,.104,.083,.117);
 oval(coat,1.43,1.228,0,.567,.603,.57);
 for(let s of [-1,1])for(let q of [-1,0,1])rod('925c58',[-1.331,2.839,s*.285],[-1.472,2.863+q*.17,s*.999],.017);
 face(-1.26,3.04,0,1.2,-1);
 rod('ef7a25',[-1.42,.45,.52],[-1.48,2,-.54],.06,.39);
 for(let k=0;k<3;k++)rod(mint,[-1.48,2,-.54],[-1.36,2.4+k*.1,-1.23+k*.28],.075,.154);
 for(let s of [-1,1])oval(coat,-1.14,1.49,s*.76,.48,.41,.47)
}
function spirit(){
 const sheet='fffcdf';
 ball(sheet,0,1.42,0,1.51,1.68,1.55,20,12);
 rod(sheet,[0,-.37,0],[0,1.51,0],1.68,1.49,22);
 for(let j=0;j<11;j++)ball(sheet,1.24*cos(j*PI*2/11),-.38,1.24*sin(j*PI*2/11),.47,.45,.48);
 for(let s of [-1,1])ball(sheet,0,1.36+s*.48,s*1.62,.49,.59,.63);
 face(-1.435,1.6,0,1.43,-1);
 rod(plum,[0,3,0],[0,3.16,0],1.26,1.26,16);
 rod(plum,[0,3.1,0],[.4,4.63,.65],.86,.044,16);ball(lemon,.4,4.63,.65,.19)
}
function jack(){
 for(let j=0;j<10;j++)ball('ff8426',1.14*cos(j*PI/5),1.42,1.14*sin(j*PI/5),.918,1.65,.91,12,8);
 face(-2.01,1.49,0,1.57,-1);
 rod(mint,[0,2.61,0],[.44,3.96,.14],.37,.17)
}
function flower(c){
 rod('468235',[0,-.6,0],[0,2.47,0],.118);
 for(let i=0;i<6;i++)ball(c,0,2.5+.7*sin(i*PI/3),.7*cos(i*PI/3),.23,.51,.51);
 ball(lemon,-.112,2.5,0,.39,.61,.61);
 face(-.485,2.55,0,.51,-1)
}
function castle(){
 for(let j=-2;j<=2;j++){
  const z=j*4,h=19-abs(j)*3;
  rod(j%2?'7456a8':'9782be',[0,-1,z],[0,h,z],3.24,2.53,10);
  rod(plum,[0,h,z],[0,h+7,z],3.48,.06,14);ball(glow,0,h+7,z,.414);
  for(let k=3;k<h;k+=4)for(let a=0;a<8;a++){
   let x=(3.24-.7*k/h)*cos(a*PI/4),v=(3.24-.7*k/h)*sin(a*PI/4);
   ball(glow,x,k,z+v,.49,1.02,.49)
  }
 }
}
function parkMill(){
 rod('fff0bd',[0,-1,0],[0,10,0],3.68,2,16);
 rod(candy,[0,10,0],[0,13,0],2.42,.07,16);
 box(wood,-3.29,1.42,0,.67,3.5,2);
 for(let j of [-1,1])box('36748a',-2.37,5.51,j,.63,1.6,.88)
}
function bigWheel(){
 for(let i=0;i<18;i++){
  let a=i*PI/9,b=a+PI/9;
  for(let r of [12,13.7])rod(creamPark,[r*cos(a),r*sin(a),0],[r*cos(b),r*sin(b),0],.18);
  rod(lemon,[0,0,0],[13.7*cos(a),13.7*sin(a),0],.092);
  ball([mint,candy,lemon,plum][i%4],13.7*cos(a),13.7*sin(a),0,1.29,1.29,1.39,10);
  ball(glow,13.7*cos(a),13.7*sin(a),-1.2,.43)
 }
 ball(candy,0,0,0,2)
}
function balloons(){
 for(let k=0;k<6;k++){
  const x=1.6*cos(k*2),y=4+1.12*k,z=2.2*sin(k*2);
  rod(creamPark,[0,0,0],[x,y,z],.028);
  ball([mint,candy,lemon,'32b4ff',plum,creamPark][k],x,y,z,1.18,1.56,1.18,12,8)
 }
}
function arch(c){
 for(let j=0;j<16;j++){
  let a=PI*j/16,b=PI*(j+1)/16;
  rod(c,[0,1+5*sin(a),5*cos(a)],[0,1+5*sin(b),5*cos(b)],.32);
  ball(glow,-.29,1+5*sin(a),5*cos(a),.185)
 }
 for(let z of [-5,5]){
  box(c,0,.03,z,.57,2,.56);
  rod(c,[0,-.8,z],[0,-.47,0],.24)
 }
 for(let j=0;j<5;j++){
  const p=k=>[-.08,7.24+1.25*cos(k*PI*.8),1.25*sin(k*PI*.8)];
  rod(lemon,p(j),p(j+1),.124)
 }
}
function buildFun(){
 sections=new Map();
 people=makeTravellers();
 stations=stops.map((_,i)=>mesh(()=>parkStation(i)));
 park={
  riders:mesh(()=>{
   for(let s of [-1,1]){
    box(s>0?mint:candy,s*1.62,1.763,0,.49,.59,.573);
    ball('fda96f',s*1.62,2.341,0,.334);
    ball(s>0?wood:tire,s*1.66,2.54,0,.349,.22,.346);
    for(let k of [-1,1])ball(tire,s*1.305,2.35,k*.115,.046)
   }
  }),
  puffs:Array.from({length:4},(_,i)=>mesh(()=>ball('f9f9ee',0,0,0,.199+i*.103))),
  gate:mesh(()=>arch([mint,plum,candy][route-9]))
 };
 if(route===9){
  park.bunny=mesh(bunny);park.mill=mesh(parkMill);
  park.sails=mesh(()=>{
   for(let i of [-1,1]){
    box(candy,3*i,.47*i,0,5.95,1.14,.16);box(lemon,3*i,0,0,6,.22,.32);
    box(candy,-.47*i,3*i,0,1.14,5.95,.16);box(lemon,0,3*i,0,.22,6,.32)
   }
   ball(wood,0,0,0,.81)
  });
  park.decor=[mesh(()=>flower(candy)),mesh(()=>flower(creamPark)),mesh(()=>{
   rod(creamPark,[0,-1,0],[0,2,0],.77,.57);
   ball(candy,0,2,0,1.8,1.21,1.8,16,9);
   for(let a=0;a<6;a++)ball(creamPark,1.32*cos(a*PI/3),2.73,1.32*sin(a*PI/3),.245)
  })]
 }else if(route===10){
  park.boo=mesh(spirit);park.pumpkin=mesh(jack);park.castle=mesh(castle);
  park.decor=[park.pumpkin,mesh(()=>{
   rod(wood,[0,-1,0],[0,5,0],.19);
   ball(glow,0,5,0,.66,.97,.66);
   rod(plum,[0,5.86,0],[0,6.7,0],.93,.031)
  }),park.pumpkin]
 }else{
  park.balloons=mesh(balloons);park.wheel=mesh(bigWheel);
  park.stand=mesh(()=>{
   for(let s of [-1,1])rod('185487',[s*7,-1,0],[0,17,0],.43)
  });
  park.decor=[0,1,2].map(j=>mesh(()=>{
   const c=[candy,mint,'296bd8'][j];
   rod(c,[0,-1,0],[0,5,0],4,4,16);
   for(let i=0;i<16;i++){
    const p=k=>[4.64*sin(k*PI/8),5,4.64*cos(k*PI/8)];
    tri(i%2?creamPark:c,p(i),p(i+1),[0,10,0])
   }
   ball(lemon,0,10,0,.43)
  }))
 }
}

function parkTile(mid){
 const coaster=route===11,nightPark=route===10,bridge=nightPark&&mid>=380&&mid<=460;
 const terrain=mesh(()=>{
  if(bridge){
   box('314797',mid,-5.5,0,20.04,1,600);
   for(let s of [-1,1]){
    for(let n=0;n<10;n++){
     let u=mid-9+n*2;
     box('674488',u,-.42,bend(u),2.12,.42,5.45);
     box('ad76dc',u,.34,bend(u)+s*2.52,.17,1.65,.17);
     rod(glow,[u-1,1.12,bend(u-1)+s*2.52],[u+1,1.12,bend(u+1)+s*2.52],.075);
     if(n%4===0){
      rod('775696',[u,-5.4,bend(u)+s*2.52],[u,3,bend(u)+s*2.52],.16);
      ball(glow,u,3,bend(u)+s*2.52,.36)
     }
    }
   }
   return
  }
  box(snow(nightPark?'67518a':'7ac451'),mid,-1.06,0,20.04,1,600);
  for(let s of [-1,1]){
   const x=mid+5*sin(mid);
   ball(snow(nightPark?'38366b':'5aaa74'),x,-3,s*(126+22*cos(mid)),43,25+14*sin(mid),31,13);
   for(let j=0;j<3;j++){
    const u=x+j*6,z=bend(u)+s*(25+10*j+6*cos(u)),h=8+4*sin(u);
    rod(wood,[u,-1,z],[u,h*.6,z],.41,.2);
    ball(snow(nightPark?['53397a','413467','8b4e92'][j]:['278558','8ecf45','32995d'][j]),u,h*.71,z,3,h*.61,3.8,9)
   }
   for(let j=0;j<11;j++){
    let u=mid-9+j*1.72,z=bend(u)+s*(3+7*abs(sin(u*23)));
    if(stops.some(d=>abs(u-d+11)<23))continue;
    ball(nightPark?glow:[creamPark,lemon,candy][j%3],u,-.28,z,.19,.32,.19,5,3);
    ball(snow(nightPark?'644b85':'489c55'),u,-.57,z+.42,.56,.47,.47,6,3)
   }
  }
 });
 const rails=mesh(()=>{
  for(let x=mid-10;x<mid+10;x++){
   const point=(u,y,v)=>[u,funHeight(u)+y,bend(u)+v];
   for(let s of [-1,1])rod(coaster?candy:'808594',point(x,-.084,.787*s),point(x+1,-.084,.787*s),.102);
   rod(coaster?lemon:wood,point(x,-.238,-1.27),point(x,-.238,1.27),.148);
   if(!bridge)rod(coaster?'22688e':'897e78',point(x,coaster?-.43:-1.84,0),point(x+1,coaster?-.43:-1.84,0),coaster?.27:1.55);
   if(coaster&&x%5===0&&funHeight(x)>.55){
    for(let s of [-1,1])rod('2789a1',[x,-.65,bend(x)+s*2.35],point(x,-.26,s*.75),.26);
    if(funHeight(x)>4)rod('2981a2',[x,-.54,bend(x)],point(x+5,-.4,0),.147)
   }
  }
 });
 terrain.tileX=rails.tileX=mid;
 return {terrain,rails}
}
function funWorld(){
 const mid=Math.round(pos/20)*20,coaster=route===11;
 trimSections(mid);
 for(let x=mid-240;x<=mid+260;x+=20){
  if(inCab()&&x<pos-55)continue;
  if(!sections.has(x))sections.set(x,parkTile(x));
  const {terrain,rails}=sections.get(x),cast=abs(x-pos)<48;
  draw(terrain,0,0,0,0,cast);draw(rails,0,0,0,0,cast);
  const k=Math.round(x/20);
  if(stops.some(d=>abs(x-d+9)<32))continue;
  if(!(route===10&&x>=380&&x<=460)&&abs(x-pos)<160&&!places[route].some(p=>abs(x-p[0])<15)){
   const s=k%2?-1:1;
   draw(park.decor[abs(k)%3],x,0,bend(x)+s*(coaster?15:7+1.6*sin(x)),s*.26,cast)
  }
  if(k%(coaster?3:9)===0){
   if(!inCab()&&cam&&abs(x-cam.eye[0])<7)continue;
   const pitch=Math.atan((funHeight(x+1)-funHeight(x-1))/2);
   draw(park.gate,x,funHeight(x),bend(x),slope(x),cast,pitch)
  }
 }
 stops.forEach((d,i)=>{
  if(abs(d-pos)>235)return;
  draw(stations[i],d);
  if(route===10){
   draw(park.castle,d+22,0,-22,-.45);
   draw(park.boo,d-19,4.2+.45*sin(time),-5,-2.61);
   draw(park.pumpkin,d+3,0,-6,-2.02)
  }
  if(route===9){draw(park.bunny,d+5,0,-7,-1.81);draw(park.mill,d-20,0,-16,-2.27);draw(park.sails,d-18.27,9,-13.94,-2.27-PI/2,true,time*.37)}
  if(coaster){draw(park.stand,d-22,0,-19);draw(park.wheel,d-22,17,-18,0,true,time*.16)}
 });
 for(const [x,type] of places[route]){
  if(abs(x-pos)>210)continue;
  const side=x%3?1:-1,z=bend(x),pop=found.has(x)?max(1-(time-blast)/2,.42+.26*sin(time*4)):0;
  if(type==='wheel'){
   draw(park.stand,x,0,z+side*25,-side*.65);
   draw(park.wheel,x,17,z+side*25,-side*.65,true,time*.173+pop*1.3)
  }else if(type==='mill'){
   draw(park.mill,x,0,z+side*11,side*.44);
   draw(park.sails,x-2.45,9,z+side*9.85,side*.44-PI/2,true,time*.49+pop*PI)
  }else if(type==='balloons'){
   for(let s of [-1,1])draw(park.balloons,x,funHeight(x)+1+2*sin(time)+pop*7,z+s*9)
  }else{
   for(let s of [-1,1]){
    let u=x+s*4,y=type==='boo'?3.4+sin(time*2+s):.26*abs(sin(time*2+s));
    draw(park[type],u,y+pop*2,bend(u)+s*6,s*.38+pop*.53,true,type==='boo'?.19*sin(time*2):0)
   }
  }
 }
}

