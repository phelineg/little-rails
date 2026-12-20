// Distances and elevations are compressed for a short playable journey.
routes.push(
 {name:'France',code:'FR',train:'Eurostar',unit:'Eurostar · e320',key:'E320',max:300,dist:[0,6100],stations:['Paris','London']},
 {name:'France',code:'FR',train:'Montenvers',unit:'Montenvers · Mer de Glace',key:'Rack',max:36,dist:[0,1200],stations:['Montenvers','Chamonix']}
);
const channel=[2810,3770];
const esBlue='172e59',esGold='ffce24',esBody='d3d9dd',rackRed='bd261e',fGlass='18334e';
function frenchLabels(){
 const fast=route===14;
 const panels=fast?['PARIS   •   GARE DU NORD','LONDON   •   ST PANCRAS','eurostar','PARIS     →     LONDON','TUNNEL  SOUS  LA  MANCHE','CHANNEL  TUNNEL','LONDON','PARIS']:
 ['MONTENVERS   •   1913 m','CHAMONIX   •   1035 m','MONTENVERS','MER  DE  GLACE','CHAMONIX','MONTENVERS','Mer de Glace','Chamonix'];
 panels.forEach((v,i)=>printSign(i,v,i===2&&fast?'#ffde54':'#fffaf1',fast?'#172e59':'#a52621',i===2&&fast?'italic bold 118px Arial':'bold 100px Arial'));
 saloon()
}
function alpineHeight(x){
 // Two easements connect level platforms to the rack section.
 const d=clamp(x-40,0,1080),r=72;
 return .167*(d<r?1080-r-d*d/(2*r):d>1080-r?(1080-d)**2/(2*r):1080-r/2-d)
}
function frenchBend(x){
 if(route===14){
  const u=x<channel[0]?x-85:x-3900,t=u/(x<channel[0]?2510:1960);
  return t<=0||t>=1?0:64*sin(PI*t)**2*sin(PI*3*t)
 }
 const t=clamp((x-40)/1080);
 return 23*sin(PI*t)**2*sin(PI*t*7)-11*sin(PI*t*4)**2
}
function roofCollector(x,y){
 for(let d of [-1,1]){
  const z=d*.441;
  for(let j of [-1,1])rod('8b573b',[x+j*.58,y,z],[x+j*.58,y+.183,z],.085);
  box(iron,x,y+.202,z,1.58,.08,.102);
  rod(ink,[x+.63,y+.235,z],[x-1.08,y+.821,z],.053);
  rod('74797c',[x-1.08,y+.821,z],[x+.09,5.48,z*.7],.046);
  rod(slate,[x-.75,y+.203,z],[x-1.08,y+.821,z],.027);
  rod('4f5356',[x+.09,5.48,d*.98],[x+.09,5.31,d*1.21],.036)
 }
 for(let d of [-.04,.18])box(iron,x+d,5.49,0,.071,.061,2.035)
}
function frenchAxles(x,fast){
 const w=fast?1.22:.995;
 for(let s of [-1,1]){
  box('323540',x,.535,s*w,3.54,.255,.239);
  for(let j of [-1,1]){
   const u=x+j*1.163;
   rollingAxleSingle(u,s,fast?.478:.422);
   rod('767e87',[u,.493,s*w],[u,.493,s*(w+.182)],.194,.194,12);
   rod(ink,[u,.493,s*(w+.182)],[u,.493,s*(w+.205)],.09);
   for(let k=0;k<4;k++)box(k%2?'666973':'363739',u-.402*j,.42+k*.083,s*(w+.048),.257,.083,.192)
  }
 }
 function rollingAxleSingle(u,s,r){
  rod('303640',[u,r,s*.681],[u,r,s*.856],r,r,16);
  rod('777e84',[u,r,s*.855],[u,r,s*.89],r*.73,r*.73,16)
 }
}
function euroCar(head){
 const L=head?25:22,start=head?7.2:.17;
 const ring=(d,w,top,base)=>{
  const h=top-base,half=[[0,1],[.48,.986],[.773,.95],[.918,.864],[.982,.743],[1,.557],[1,.286],[.998,.233],[.979,.204],[.935,.075],[.821,0],[0,0]];
  return [...half,...half.slice(1,-1).reverse().map(([a,b])=>[-a,b])].map(([a,b])=>[-d,base+b*h,w*a])
 };
 // Continuous sections blend the tapered cone, cab and passenger saloon.
 const sections=head?[[.12,.364,1.195,.984],[.23,.687,1.32,.851],[.62,1.024,1.523,.673],[1.27,1.224,1.674,.537],[2,1.343,1.861,.492],[2.9,1.402,2.135,.49],[3.82,1.451,2.585,.49],[4.98,1.477,3.199,.49],[5.92,1.482,3.594,.49],[6.71,1.486,3.735,.49],[7.2,1.49,3.771,.49]]:[[.17,1.49,3.771,.49]];
 sections.push([L-.17,1.49,3.771,.49]);
 const rings=sections.map(p=>ring(...p));
 // Average the local tangents across each section so the nose reflects a continuous sky.
 const normals=rings.map((row,j)=>row.map((v,k)=>{
  const previous=rings[max(0,j-1)][k],next=rings[min(j+1,rings.length-1)][k];
  const across=sub(row[(k+1)%row.length],row[(k+row.length-1)%row.length]);
  return unit(cross(add(unit(sub(v,previous)),unit(sub(next,v))),across))
 }));
 cap(head?esGold:iron,rings[0]);cap(iron,rings.at(-1));
 for(let j=1;j<rings.length;j++){
  const a=rings[j-1],b=rings[j];
  for(let k=0;k<a.length;k++){
   const n=(k+1)%a.length,t=min(k,a.length-1-k);
   let col=t<2?'adb8c3':t===7?esGold:t>=8?esBlue:esBody;
   if(head&&j<=10){
    col=t>=9?esBlue:t>=7?(j<5?esBlue:esGold):t>=5?esBlue:esBody;
    if(j<=5&&t<5)col=esGold;
    if(j>=6&&t<3)col=j===6||j===9?esBlue:j<9?'102435':'a4afbd';
    if(j<=8&&t>=3&&t<5)col=esBlue;
    if(j<=3&&t<7)col=esGold;
    if(j===10&&t>=3&&t<=7)col=esBlue
   }
   const start=usedFloats;
   quad(col,a[k],b[k],b[n],a[n]);
   if(head&&j<rings.length-1){
    const l=normals[j-1],r=normals[j];
    [l[k],r[k],r[n],r[n],l[n],l[k]].forEach((v,i)=>geom.set(v,start+11*i+3))
   }
  }
 }
 if(head)for(let s of [-1,1]){
  const stripe=(c,p)=>quad(c,...p.map(([x,y,z])=>[-x,y,s*z]));
  stripe(esBlue,[[.68,1.23,.883],[2.64,1.88,1.219],[3.22,1.85,1.365],[1.39,1.16,1.273]]);
  for(let j=0;j<2;j++){
   const x=-1.145-.36*j,z=s*(1.021+.147*j),y=1.316+.125*j;
   oval('111f2c',x,y,z,.297,.151,.146,14,7);
   oval('fffbce',x+.087,y+.038,z+s*.083,.189,.072,.077,12,6)
  }
  stripe('12263a',[[4.41,2.45,1.436],[6.12,3.104,1.399],[7.14,3.03,1.421],[7.14,2.265,1.49]]);
  stripe(fGlass,[[4.99,2.476,1.461],[6.17,3.008,1.437],[6.91,2.969,1.467],[6.91,2.384,1.498]]);
  rod('101e29',[-3.79,2.616,.15*s],[-5.21,3.33,.717*s],.021);
  rod('101e29',[-4.32,2.884,.269*s],[-5.311,3.377,.735*s],.028);
  rod('fffbce',[-5.96,3.595,.128*s],[-6.018,3.615,.128*s],.064);
  box(esBlue,-8.818,2.16,s*1.485,2.812,1.284,.039);
  carLettering(2,-8.841,2.165,s*1.518,2.731,.509);
  for(let j=0;j<6;j++)box('4f5965',-6.338-j*.147,1.52,s*1.486,.068,.296,.043)
 }
 if(head){
  box('272e3d',-.163,.938,0,.117,.127,.768);
  for(let s of [-1,1]){
   rod('242f43',[-.514,.789,s*.652],[-.275,.868,s*.421],.019);
   rod('1e3048',[-1.42,.586,s*.866],[-.514,.789,s*.652],.02);
   rod('344559',[-.372,1.321,s*.497],[-.921,1.492,s*.786],.014);
   for(let j=0;j<7;j++)box('65758a',-3.74-j*.147,.856,s*1.369,.074,.271,.068);
   for(let j=0;j<3;j++)box('c3c6b7',-7.31,1.584+.143*j,s*1.498,.391,.056,.031)
  }
 }
 const doorsAt=head?[11.305,23.184]:[1.87,20.13];
 for(let s of [-1,1]){
  const a=doorsAt[0]+.709,b=doorsAt[1]-.709,count=head?7:11;
  box('16273b',-(a+b)/2,2.392,s*1.472,b-a,1.262,.065);
  for(let j=0;j<count;j++){
   const w=(b-a)/count,x=-a-(j+.5)*w;
   coachGlass(x,2.441,s*1.512,w-.174,1.039);
   box('748591',x,1.897,s*1.511,w-.182,.026,.016)
  }
  for(const d of doorsAt){
   box('162437',-d,2.053,s*1.49,1.362,2.37,.093);
   box(esGold,-d,.906,s*1.531,1.381,.08,.106)
  }
  for(let j=0;j<12;j++)box('3c5071',-L+3.15+j*.118,.888,s*1.44,.063,.409,.052);
  box('faf8de',-(L+start)/2,1.58,s*1.497,L-start-.391,.083,.019);
  box(esBlue,-L+3.35,1.487,s*1.511,1.087,.39,.032)
 }
 box('303842',-L+.11,2.031,0,.327,2.913,2.643);
 box('262d38',-(L+start)/2,.538,0,L-start,.37,2.37);
 for(let d of [head?6.63:3.336,L-3.33])frenchAxles(-d,true);
 box('7b8998',-L+6.812,3.775,0,4.384,.129,1.647);
 for(let k=0;k<18;k++)box('bac3c8',-L+4.9+k*.22,3.859,0,.116,.047,1.452);
 if(head)roofCollector(-13.44,3.76)
}
function rackCar(){
 const L=14.4;
 box('323239',-7.2,.731,0,14.18,.383,2.38);
 box(rackRed,-7.2,1.357,0,14.19,1.054,2.668);
 box('921e1a',-7.2,2.52,0,14.16,1.442,2.612);
 box(rackRed,-7.2,3.257,0,14.24,.311,2.691);
 box('555c61',-7.2,3.535,0,14.351,.296,2.827,.842);
 box('798086',-7.2,3.719,0,14.177,.081,1.996);
 for(let d of [3.51,10.89])frenchAxles(-d,false);
 for(let s of [-1,1]){
  const side=(c,x,y,w,h,z)=>box(c,x,y,s*z,w,h,.043);
  for(let y of [.953,1.767,3.286])side('f8dc98',-7.2,y,14.2,.047,1.352);
  for(let j=0;j<10;j++){
   const x=-.994-j*1.381;
   if(j===1||j===8){side('571e1a',x,2.052,1.35,2.288,1.359);continue}
   side('e14229',x,2.462,1.389,1.325,1.33);
   side('611e1a',x,2.438,1.246,1.188,1.362);
   if(j===0||j===9)side(fGlass,x,2.432,1.161,1.083,1.398);
   else coachGlass(x,2.431,1.397*s,1.157,1.076);
   side('eee4c9',x,2.708,1.179,.042,1.425);
   side('cc4328',x,1.352,1.257,.621,1.36);
   for(let q of [-1,1])side('a51c1c',x+q*.635,1.354,.04,.649,1.383)
  }
  carLettering(2,-7.2,1.363,s*1.397,3.656,.484);
  for(let x of [-1.76,-12.64])rod('e5e1ce',[x,1.014,s*1.488],[x,2.01,s*1.488],.03);
  for(let j=0;j<3;j++)side('dedccd',-2.36,.428+j*.192,1.403,.059,1.227);
  const x=s>0?-.098:-14.302,plate=(c,y,z,w,h,d)=>box(c,x+s*d,y,z,.049,h,w);
  plate('d52e21',2.241,0,2.668,2.208,.028);
  for(let k of [-1,0,1]){
   plate('f1dec2',2.443,k*.852,.772,1.171,.07);
   plate('232f3b',2.443,k*.852,.728,1.111,.089);
   plate(fGlass,2.443,k*.852,.673,1.032,.121);
   rod('1a2835',[x+s*.161,1.915,k*.852-.193],[x+s*.161,2.592,k*.852+.197],.023)
  }
  plate('ffe4a0',1.729,0,2.624,.058,.082);
  for(let k of [-1,1]){
   const lamp=(c,r,a,b)=>rod(c,[x+s*a,1.407,k*.936],[x+s*b,1.407,k*.936],r,r,16);
   lamp(iron,.224,.059,.123);lamp('d2c49c',.194,.126,.159);lamp('fff4cd',.163,.161,.193);
   plate('393738',.893,k*.863,.561,.21,.156)
  }
  plate(ink,.555,0,2.6,.532,.052);
  for(let j=-5;j<=5;j++)plate('7e7e78',.567,j*.222,.132,.426,.094);
  box(iron,x+s*.21,.996,0,.49,.25,.276);
  rod('262e37',[x,3.426,0],[x+s*.21,3.426,0],.176,.176,14);
  rod('fffbce',[x+s*.212,3.426,0],[x+s*.234,3.426,0],.124,.124,14)
 }
 roofCollector(-6.48,3.735);
 for(let j=0;j<4;j++)box('353c43',-9.73-j*.321,3.817,0,.179,.118,1.376)
}
function frenchStock(){
 const fast=route===14;
 train=trainEnamel(fast?()=>euroCar(true):rackCar);
 car=fast?trainEnamel(()=>euroCar(false)):train;
 door=trainEnamel(()=>{
  const z=fast?1.578:1.415;
  box(fast?esBlue:rackRed,0,2.057,z,1.287,2.308,.088);
  for(let s of [-1,1]){
   box('172032',s*.304,2.418,z+.054,.539,1.123,.04);
   box(fGlass,s*.304,2.411,z+.083,.472,1.04,.032);
   box('ddd8be',s*.123,1.583,z+.062,.052,.271,.039)
  }
  box(ink,0,2.057,z+.063,.027,2.251,.04);
  box(fast?esGold:ivory,0,1.037,z+.067,1.257,.071,.036)
 });
 boardingPoints=fast?[11.305,23.184,45.13]:[2.375,12.025,17.175];
 consist=[];let distance=0;
 for(let j=0;j<(fast?7:2);j++){
  const head=fast&&(j===0||j===6),length=fast?head?25:22:14.8;
  const entrances=fast?head?[11.305,23.184]:[1.87,20.13]:[2.375,12.025];
  consist.push({body:head?train:car,length,distance,reverse:fast&&j===6,entrances});
  distance+=length
 }
}
// Solve a rigid chord on the grade and keep the sliding doors on the same transform.
function runMountain(front,display){
 const high=x=>display?0:alpineHeight(x);
 let x=front;
 for(const {body,length,entrances} of consist){
  const z=bend(x),h=high(x);
  let u=x-length;
  for(let i=0;i<4;i++)u=x-sqrt(length**2-(h-high(u))**2-(z-bend(u))**2);
  const yaw=Math.atan2(z-bend(u),x-u),pitch=Math.asin((h-high(u))/length);
  draw(body,x,h,z,yaw,true,pitch);
  for(const d of entrances)for(const s of [-1,1]){
   const slide=d+(display||s<0?0:doors*1.35);
   draw(door,x-slide*cos(yaw)*cos(pitch),h-slide*sin(pitch),z-slide*sin(yaw)*cos(pitch),yaw+(s<0?PI:0),true,s*pitch)
  }
  x=u
 }
}
function mountainCamera(){
 const h=alpineHeight(pos),z=bend(pos),a=slope(pos),narrow=innerWidth<innerHeight;
 const local=(u,y,v)=>[pos+u*cos(a)-v*sin(a),h+y,z+u*sin(a)+v*cos(a)];
 const at=(d,y,v)=>[pos+d,alpineHeight(pos+d)+y,bend(pos+d)+v];
 if(inCab()){
  const look=gentleMotion?0:3.85*clamp((276-pos)/78)+2.4*sin(PI*clamp((pos-352)/132));
  camera(local(.44,2.763,0),at(22,1.277,look),narrow?75:61)
 }
 else if(view===1&&phase!=='travel'&&(stop>0||phase!=='wait'&&phase!=='ready'))camera(local(2,4.12,11.8),local(-3.39,.69,2),narrow?73:51);
 else if(view===2){
  // Follow from above the uphill side to see the drop beyond the railway.
  const over=clamp((pos-38)/61)*clamp((1155-pos)/71);
  camera(at(-36,13.4+over*5.2,15-20*over),at(-7,-1,6*over),narrow?72:54)
 }
 else camera(local(8.43,3.37,8.7),at(-5.3,1.053,0),narrow?72:43)
}
function frenchStation(i){
 const fast=route===14,n=fast?175:36,edge=fast?1.77:1.55,paint=fast?esBlue:'813229';
 for(const [y,h,c] of [[.107,1.53,'887f76'],[.849,.086,'e1d8be']])box(c,4-n/2,y,edge+3.957,n,h,7.914);
 box('f0b22d',4-n/2,.906,edge+.439,n,.033,.166);
 for(let x=3;x>4-n;x-=2)box('afa998',x,.898,edge+4,.024,.012,7.8);
 for(let x=-5;x>5-n;x-=21){
  for(const s of [-1,1])box(slate,x+s*3.351,2.52,-(fast?8.7:3.58),.129,6.42,.155);
  const z=fast?-8.66:-3.56;
  box(paint,x,4.274,z,8.7,1.314,.21);sign(i,x,4.274,z+.112,8.55,1.161);
  box(wood,x,1.358,7.31,3.8,.181,.72);box(wood,x,1.682,7.61,3.8,.49,.138);
  for(let k of [-1,1])box(slate,x+k*1.52,1.121,7.32,.132,.468,.553)
 }
 // High signs face the driver, far enough beyond the stopping point to remain visible.
 for(let s of [-1,1])box(paint,9.71,3.348,4.41*s,.221,8.184,.221);
 box(paint,9.71,6.37,0,.261,1.524,10);
 label(i,[9.56,7,-4.93],[9.56,7,4.93],[9.56,5.74,4.93],[9.56,5.74,-4.93]);
 if(!fast){
  chalet(-15,-10,-.58,18,5);
  for(let j=0;j<3;j++){
   const x=-2-j*13;
   rod(iron,[x,.87,8.28],[x,4.77,8.28],.084);
   oval('fff7cf',x,4.85,8.28,.222,.319,.222)
  }
  return
 }
 const stone=i?'a2513b':'d7c5a6',metal=i?'287788':'496678';
 box(stone,-83,5,-11.25,187,12,2.4);
 for(let x=-170;x<8;x+=10){
  box('386182',x,5.91,-9.991,8.762,7.91,.123);
  for(let j=-4;j<=4;j++)box(metal,x+j,5.91,-9.867,.083,8.32,.166);
  for(let y of [2.77,5.711,8.27])box('bea98e',x,y,-9.774,9,.123,.193);
  for(let s of [-1,1]){
   const z=s>0?9.13:-9.68;
   box(metal,x,4.755,z,.352,10.279,.378);
   box('dbb375',x,1.41,z,.547,1.17,.544);
   rod(metal,[x,6.741,z],[x,9.556,z-3.8*s],.153);
   box('fff6ca',x,6.128,z-1.11*s,4.82,.13,.245);
   rod(metal,[x,6.852,z],[x,6.261,z-1.179*s],.079)
  }
  const pt=(a,d=0)=>[x+d,9.41+5.661*sin(a),-.32+9.537*cos(a)];
  for(let j=0;j<12;j++){
   const a=PI*j/12,b=a+PI/12;
   rod(metal,pt(a),pt(b),.173,.173,6);
   rod(metal,pt(a,-5),pt(a,5),.084);
   if(j%3!==1)quad(j%2?'abcbd6':'7fa6b6',pt(a,-5),pt(a,5),pt(b,5),pt(b,-5))
  }
 }
}
function chalet(x,z,h,w=8,r=4){
 box('e6ceaa',x,h+r*.36,z,w,r*.76,5.49);
 box('824128',x,h+r*.79,z,w,r*.43,5.7);
 for(let s of [-1,1]){
  const y=h+r;
  tri('77402d',[x-w/2,y,z+s*2.85],[x+w/2,y,z+s*2.85],[x,y+1.83,z+s*2.85]);
  const a=[x,y+1.91,z-3.57],b=[x,y+1.91,z+3.57];
  quad(snow('583d35'),a,b,[x+s*(w/2+.63),y,z+3.57],[x+s*(w/2+.63),y,z-3.57]);
  box('642f20',x,y-1.3,z+s*3.26,w+.25,.173,1.18);
  for(let j=-1;j<2;j++){
   const u=x+j*w*.296;
   box('452925',u,h+1.133,z+s*2.768,1.291,2.28,.165);
   box('efcc85',u,y-.81,z+s*2.895,1.077,1.088,.131);
   box('69382b',u,y-.81,z+s*2.979,.074,1.091,.081);
   box('b92d32',u,y-.975,z+s*3.774,1.522,.247,.251)
  }
  box('8f5737',x,y-.621,z+s*3.75,w,.119,.149)
 }
 box('998a7e',x+w*.21,h+r+1.46,z+.81,.674,2.61,.574)
}
function channelBore(){
 for(let z of [0,-5.25]){
  const p=(j,d)=>[d,2.17+3.985*sin(j*PI/16),z+2.592*cos(j*PI/16)];
  for(let i=0;i<16;i++){
   quad(i%2?'85878a':'7c8085',p(i,-10),p(i,10),p(i+1,10),p(i+1,-10));
   for(let x of [-10,-5,0,5])rod('464e55',p(i,x),p(i+1,x),.054,.054,5)
  }
  for(let s of [-1,1]){
   box('707579',0,.675,z+2.6*s,20,3.1,.179);
   box('aeb3a4',0,.055,z+2.18*s,20,.564,.748);
   for(let y of [.68,.851,1.017,1.748])box(y>1?'db8d32':'404651',0,y,z+s*2.445,20,.067,.088);
   box('343746',0,2.59,z+2.423*s,2.41,.331,.174);
   box('fff2cd',0,2.59,z+2.312*s,2.23,.186,.121)
  }
 }
}
function frenchTile(x){
 seed=Math.imul(x+9503,7789);
 const alpine=route===15,bore=!alpine&&enclosedAt(x),bridge=alpine&&onViaduct(x);
 const rails=mesh(()=>{
  track(false,alpine);
  if(alpine){
   for(let j=2;j<usedFloats;j+=11)geom[j]*=.791;
   box('644938',0,-.038,0,20,.146,.212);
   for(let k=-10;k<10;k+=.2)box('a29988',k,.067,0,.094,.073,.178);
   if(bridge){
    box('a69587',0,-.898,0,20,1.009,5.438);
    for(let s of [-1,1]){
     box('534f48',0,-.235,s*2.57,20,.33,.31);
     for(let j=0;j<2;j++)box('4f4944',0,.379+j*.439,s*2.57,20,.057,.091);
     for(let j=-10;j<10;j+=2)box('554e48',j,.376,s*2.57,.087,.934,.094)
    }
    for(let j=0;j<18;j++){
     function arc(k){return [-9.52*cos(k*PI/18),-11.94+9.82*sin(k*PI/18)]}
     const [a,y]=arc(j),[b,Y]=arc(j+1);
     for(let s of [-1,1]){
      quad('ab9380',[a,y,2.51*s],[b,Y,2.51*s],[b,-1.34,2.51*s],[a,-1.34,2.51*s]);
      const rim=t=>[-10.19*cos(t*PI/18),-11.94+10.47*sin(t*PI/18),s*2.53];
      quad(j%2?'cfb99f':'c2ac94',[a,y,2.53*s],[b,Y,2.53*s],rim(j+1),rim(j))
     }
     quad('836f63',[a,y,-2.51],[a,y,2.51],[b,Y,2.51],[b,Y,-2.51])
    }
    for(let j of [-9.79,9.79])box('937a6a',j,-20,0,1.5,38,5.05,.73)
   }
  }
  if(bore)channelBore();
  if(alpine&&!bridge&&x>=320&&x<=920){
   for(let j=-10;j<10;j+=2)box('958574',j+1,-16.31,0,2.035,31.54,4.87)
  }
  if(!bore&&!(x<10&&x> -180||x>stops[1]-180&&x<=stops[1])){
   const pole=alpine?-2.28:-8.05;
   box('4b5c62',0,2.867,pole,.17,6.974,.149);
   rod(slate,[0,4.033,pole],[0,5.918,pole*.333],.054);
   box(iron,0,5.924,pole*.5,.118,.121,abs(pole)+1);
   box(slate,0,5.731,0,.084,.421,.084)
  }
  for(const z of alpine?[0]:[0,-5.25])box('40484c',0,5.535,z,20,.03,.037);
  for(let j=0;j<usedFloats;j+=11){
   const u=x+geom[j],v=geom[j+2],a=slope(u);
   geom[j]=u-v*sin(a);geom[j+1]+=funHeight(u);geom[j+2]=bend(u)+v*cos(a)
  }
 });
 const terrain=mesh(()=>{
  if(alpine){alpineTerrain(x);return}
  if(bore)return;
  box(ground(),x,-2.2,0,20.01,3.2,670);
  const city=x<340||x>5510;
  if(x>=5100&&x<=5500){
   box('626872',x,-.556,bend(x)+10,20.023,.139,5.699);
   for(let j=-8;j<=8;j+=4)box('fff4cc',x+j,-.478,bend(x)+10,2.713,.036,.087)
  }
  if(!city&&(x<5100||x>5500))verge(x);
  for(let s of [-1,1]){
   if(city){
    for(let j=0;j<2;j++){
     let u=x-6+j*10,z=bend(u)+s*(25+rand()*12);
     if((x<5550||x>5710||s<0)&&(x<115||x>254||s>0))house(u,z,5+rand()*10,8.4,true)
    }
    if(x>40&&x<5870){
     for(let k=0;k<4;k++)woodland(x+5*k-9,bend(x)+s*(14+rand()*4),3.7+rand()*4,false)
    }
    continue
   }
   const z=bend(x)+s*(44+rand()*34);
   ball(snow(x<2810?'9cab51':'6c9a49'),x,-4,z,26,6+rand()*9,23,10,6);
   for(let j=0;j<7;j++){
    const u=x-9+rand()*18;
    if(s<0||abs(x-5320)>59)woodland(u,bend(u)+s*(16+rand()*18),3+rand()*7,false)
   }
   if(x%80===0&&abs(x-5320)>77)house(x,z-s*24,4,8)
  }
 });
 rails.tileX=terrain.tileX=x;
 return {rails,terrain}
}
function onViaduct(x){return (x>=350&&x<490)||(x>=790&&x<890)}
function alpineTerrain(x){
 const ridge=onViaduct(x);
 const point=(u,d)=>{
  const k=clamp((u-12)/54)*clamp((1130-u)/70);
  const gorge=clamp((u-330)/37)*clamp((513-u)/37)+clamp((u-765)/48)*clamp((912-u)/48);
  const profile=d<0?min(29,max(0,-d-4)*.69):-min(47,max(0,d-3)*.875);
  const valley=k*profile-31*gorge*clamp((37-abs(d))/26);
  const y=valley-.61;
  return [u,alpineHeight(u)+y,bend(u)+d]
 };
 const distances=[-250,-55,-24,-10,-4,3,7,18,40,61,97,245];
 for(let u=x-10;u<x+10;u+=2)for(let k=1;k<distances.length;k++){
  const a=distances[k-1],b=distances[k],ice=x<246&&a>=18;
  const c=ice?['b1d6e7','d3ebf2','72b4ce','96ccda'][abs((u/2+k)%4)]:a===61?'429eb4':a===-24?'827d72':snow(x<136?'b3b0a5':a===3?'92ae54':a>=7?'648949':'819b53');
  quad(c,point(u,a),point(u+2,a),point(u+2,b),point(u,b))
 }
 const near=x<40||x>=1120;
 for(let j=0;j<14;j++){
  const u=x+rand()*19-9,s=j%2?1:-1,d=s*(near?21+rand()*20:6+rand()*20);
  if(ridge||x<255&&s>0||s>0&&d<14||reserveLookout(x)&&abs(d)<16)continue;
  const [a,y,z]=point(u,d),h=4+rand()*8;
  for(let t of [0,1.58])frond(j%3?2:3,a,y-1.6,z,h*.78,h,t+sin(u))
 }
 if(!near&&!ridge&&x>135){
  for(let j=0;j<7;j++){
   const u=x+rand()*19-9;
   const [a,y,z]=point(u,-5-rand()*12);
   const h=5+rand()*6;
   if(!reserveLookout(x))for(const t of [0,1.56])frond(2,a,y-1.6,z,h*.896,h,t+sin(u))
  }
  for(let j=0;j<18;j++){
   const u=x+rand()*19-9,[a,y,z]=point(u,(j%2?1:-1)*(2.97+rand()*.83));
   frond(7,a,y-.158,z,1+rand(),.514+rand()*.61,u)
  }
 }
 if(x>220&&x%40===0&&x<1040){
  // Chalets along the valley floor give the descent a scale reference.
  for(let i=0;i<5;i++){
   const [u,h,z]=point(x-15+i*8,54+rand()*5);
   chalet(u,z,h-1.279,5+rand()*2.2,3+rand()*2)
  }
  for(let j=0;j<16;j++){
   const [u,y,z]=point(x-19+rand()*38,97+rand()*22);
   frond(3,u,y-1,z,7,9,u);
   frond(2,u,y-1,z,7,9,u+1.57)
  }
 }
 if(x>520&&x%40===0){
  const [a,y,z]=point(x,47);
  chalet(a,z,y-1.81,10,5.51)
 }
 if(x<245)for(let i=0;i<8;i++){
  const [u,h,z]=point(x+rand()*20-10,23+rand()*19);
  rod('c5e7ee',[u,h-3,z],[u+1,h+3*rand(),z+2],2.549,.665,5)
 }
}
// Layered, broken ridgelines beyond the valley. Separate rock and snow facets share a summit.
function alpinePeaks(){
 for(let i=0;i<24;i++){
  const t=i*PI/12,r=231+rand()*67,x=cos(t)*r,z=sin(t)*r;
  const top=29+68*rand(),size=71+rand()*54;
  const tip=[x+rand()*14,top,z];
  const base=[],snowline=[];
  for(let j=0;j<13;j++){
   let a=j*2*PI/13;
   let b=[x+size*cos(a),-68,z+size*sin(a)];
   base.push(b);snowline.push(b.map((v,k)=>mix(v,tip[k],.491+.237*rand())))
  }
  for(let j=0;j<13;j++){
   const k=(j+1)%13;
   tri(j%2?'f6fdff':'cadbea',tip,snowline[j],snowline[k]);
   quad(['616b78','8b9397','768698','9da3a2'][j%4],snowline[j],snowline[k],base[k],base[j])
  }
 }
}
function mountainGoat(){
 const coat='b17a4c';
 oval(coat,0,.81,0,.724,.357,.283);
 rod(coat,[-.486,.826,0],[-.743,1.328,0],.238,.155);
 oval('c69667',-.789,1.347,0,.268,.186,.155);
 oval('332d2b',-1.022,1.296,0,.101,.084,.113);
 for(let s of [-1,1]){
  oval(ink,-.854,1.414,.139*s,.039);
  rod('352d25',[-.76,1.467,.075*s],[-.557,1.928,.255*s],.074,.042);
  rod('352d25',[-.557,1.928,.255*s],[-.348,1.969,.283*s],.048,.013);
  for(let q of [-1,1]){
   rod(coat,[.44*q,.802,.147*s],[.477*q,.139,.166*s],.107,.046);
   rod(ink,[.477*q,.163,.166*s],[.477*q,.058,.166*s],.064)
  }
 }
}
function frenchTower(clock){
 if(clock){
  box('c59760',0,12,0,6,25,6);
  for(let y of [2,13,16,22.72,24])box('ffe3a2',0,y,0,6.65,.308,6.65);
  for(let s of [-1,1]){
   for(let j=-2;j<=2;j++){
    box('815033',s*3.026,9,j, .146,13,.288);
    box('815033',j,9,s*3.026,.288,13,.146)
   }
   for(let a of [0,PI/2]){
    const p=(r,u=0,v=0)=>[s*r*cos(a)+u*sin(a),19.33+v,s*r*sin(a)+u*cos(a)];
    rod(ink,p(3),p(3.21),2.71,2.71,32);rod(ivory,p(3.21),p(3.25),2.437,2.437,32);
    for(let j=0;j<12;j++)rod(ink,p(3.26,2*sin(j*PI/6),2*cos(j*PI/6)),p(3.28,2.29*sin(j*PI/6),2.29*cos(j*PI/6)),.073);
    rod(ink,p(3.33),p(3.33,1.23,.57),.138);rod(ink,p(3.33),p(3.33,-.74,1.862),.086)
   }
  }
  box('39665b',0,27,0,6.73,5.7,6.73,.42);box('ca9b5b',0,31,0,2.75,3,2.75);
  box('29443e',0,35,0,3.54,5.52,3.54,.02);rod(gold,[0,37,0],[0,40,0],.194);
  return
 }
 const steel='80533a';
 for(let i=0;i<4;i++){
  const a=i*PI/2,p=(u,y,v)=>[u*cos(a)-v*sin(a),y,u*sin(a)+v*cos(a)];
  for(let k=0;k<23;k++){
   const y=k*2,r=1.02+11.5*(1-y/46)**3,R=1.02+11.5*(1-(y+2)/46)**3;
   rod(steel,p(r,y,r),p(R,y+2,R),.884-.027*k,.841-.027*k);
   if(y>=10||k>=3){
    rod(steel,p(r,y,r),p(-R,y+2,R),.147);
    rod(steel,p(-r,y,r),p(R,y+2,R),.147)
   }
  }
 }
 for(let [y,w] of [[11,15],[20,8],[45,3.8]])box(steel,0,y,0,w,1.334,w,.911);
 rod(steel,[0,45,0],[0,52.61,0],.537,.071)
}
function tunnelPortal(){
 for(let s of [-1,1]){
  box('858478',-2,3.62,-2.62+8.08*s,7,9,5.39);
  box(snow('668641'),0,3.35,-2.62+18*s,10,8.52,14)
 }
 box('b3b1a6',0,7,-2.62,6,1.84,12.23);
 box('898d89',0,2.741,-2.625,6,7.026,.283);
 for(let w of [0,-5.25])for(let j=0;j<12;j++){
  const p=t=>[3.043,2.17+4.083*sin(t*PI/12),w+2.641*cos(t*PI/12)];
  const a=p(j),b=p(j+1);
  quad('a5a59e',a,b,[b[0],6.44,b[2]],[a[0],6.44,a[2]]);
  rod('dcd6c8',a,b,.144)
 }
}
function buildFrance(){
 sections=new Map();sights={};people=makeTravellers();
 stations=stops.map((_,i)=>mesh(()=>frenchStation(i)));
 if(route===15){
  sights.peaks=mesh(alpinePeaks);
  sights.village=mesh(()=>{
   for(let j=0;j<9;j++){
    const u=j*12-55;
    chalet(u,-23-abs(j%3)*3,-.67,9,5+2*(j%3));
    if(j%2)chalet(u,28,-.67,9,6)
   }
   box('fff0d9',-44,5,16,5.42,11,5.266);
   box('47535a',-44,14.4,16,6.11,8.067,6.079,.024);
   rod('905b39',[-44,18.4,16],[-44,19.561,16],.074);
   for(let x of [-45,-43])box('2a343a',x,9,13.3,.715,1.718,.181)
  });
  sights.ibex=mesh(mountainGoat);
  sights.lift=mesh(()=>{
   box('a61923',0,-2.62,0,2.526,.68,2.073);
   box('153d58',0,-1.689,0,2.49,1.252,2.024);
   box('d33323',0,-.967,0,2.716,.217,2.254);
   for(let j of [-1,0,1])box('dd5f32',0,-1.721,j*.936,2.517,1.281,.067);
   rod(iron,[0,-.961,0],[0,0,0],.089)
  });
  sights.cable=mesh(()=>{
   for(let s of [-1,1])rod(slate,[s*1.931,25,-35],[s*1.931,-12,56],.048);
   rod(iron,[0,-6,-17],[0,18,-17],.571,.299);
   box(iron,0,17.76,-17,5.3,.49,.719)
  })
 }else{
  sights.portal=mesh(tunnelPortal);
  sights.portalSign=channel.map((_,i)=>mesh(()=>{
   box(esBlue,0,6.99,-2.62,6.416,1.398,10.81);
   label(4+i,[-3.223,7.59,-7.95],[-3.223,7.59,2.71],[-3.223,6.39,2.71],[-3.223,6.39,-7.95])
  }));
  sights.paris=mesh(()=>frenchTower(false));sights.london=mesh(()=>frenchTower(true));
  sights.mill=mesh(()=>rod('edece9',[0,-1,0],[0,24,0],1.22,.433,14));
  sights.blades=mesh(()=>{
   for(let j=0;j<3;j++){
    const t=j*2*PI/3;
    rod(ivory,[0,0,0],[14*sin(t),14*cos(t),0],.613,.09)
   }
   oval(ivory,0,0,0,.857)
  });
  sights.bus=mesh(()=>{
   box('cb1923',0,2.13,0,8.78,4.07,2.534);
   for(let s of [-1,1]){
    for(let y of [1.667,3.396]){
     box(ink,0,y,1.275*s,8.748,1.253,.054);
     box('254455',s*4.394,y,0,.064,1.182,2.374);
     for(let k=-3;k<=3;k++)box('4f7c89',1.22*k,y,1.31*s,1.077,1.011,.036)
    }
    for(let u of [-2.54,2.54])rod('232533',[u,.482,s*.939],[u,.482,s*1.381],.513,.513,14);
    box(ivory,0,2.478,s*1.304,8.698,.121,.043)
   }
  })
 }
}
function frenchWorld(){
 const mid=Math.round(pos/20)*20,alpine=route===15;
 trimSections(mid);
 for(let x=mid-260;x<=mid+280;x+=20){
  if(inCab()&&x<pos-65)continue;
  if(!sections.has(x))sections.set(x,frenchTile(x));
  const {terrain,rails}=sections.get(x),cast=abs(x-pos)<54;
  if(terrain.n)draw(terrain,0,0,0,0,cast);
  draw(rails,0,0,0,0,cast)
 }
 stops.forEach((x,i)=>{if(x-pos<392&&x-pos> -236)draw(stations[i],x,funHeight(x),0)});
 if(alpine){
  draw(sights.peaks,pos*.949,alpineHeight(pos),bend(pos)*.316,0,false);
  if(pos>875)draw(sights.village,1200,0,0)
 }
 else{
  for(const [j,x] of channel.entries())if(abs(x-pos)<286){
   draw(sights.portal,x,0,0);
   draw(sights.portalSign[j],x,0,0)
  }
  for(const x of [1520,4940]){
   const u=x+(x-pos)*.64;
   if(abs(u-pos)<260)runConsist(u,true)
  }
 }
 for(const [x,name] of places[route]){
  if(abs(x-pos)>259)continue;
  const h=funHeight(x),z=bend(x),pop=found.has(x)?max(0,1-(time-blast)/2.75):0;
  if(name==='lift'){
   draw(sights.cable,x,h,z);
   for(let s of [-1,1]){
    const f=.5+s*.305*sin(time*.244+x);
    draw(sights.lift,x+s*1.931,h+25-37*f,z-35+91*f,0,true,.061*sin(time*2))
   }
  }else if(name==='ibex'){
   for(let j=0;j<3;j++){
    const u=x+2.19*j,d=4+j*.44;
    draw(sights.ibex,u,alpineHeight(u)-.617+(d-4)*.69+pop*abs(sin(time*6+j)),bend(u)-d,-.64-.19*j)
   }
  }else if(name==='mill'){
   for(let j=0;j<4;j++){
    const u=x+j*28,v=bend(u)+26+j*3;
    draw(sights.mill,u,0,v);draw(sights.blades,u,24,v-1.11,0,true,time*.71+j+pop*2)
   }
  }else if(name==='bus')draw(sights.bus,x+13*sin(time*.58),-.51,z+10,-.06);
  else draw(sights[name],x,-.59,z+(name==='paris'?-26:19),.346)
 }
}
