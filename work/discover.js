// Each entry places a sight along the railway, with an optional horn response.
const places=[
 [[681,'moose','🫎'],[1940,'deer','🦌'],[2930,'boats','⛵'],[4310,'moose','🫎'],[5680,'deer','🦌']],
 [[654,'balloon','🎈'],[1910,'tractor','🚜'],[3380,'balloon','🎈'],[4790,'tractor','🚜'],[5380,'castle','🏰']],
 [[699,'fuji','🗻'],[1875,'sakura','🌸'],[3280,'arena','🏟️'],[4880,'sakura','🌸'],[5600,'arena','🏟️']],
 [[658,'scooter','🛵'],[1830,'sports','🏎️'],[2750,'scooter','🛵'],[3730,'sports','🏎️']],
 [[684,'deer','🦌'],[1930,'moose','🫎'],[3000,'boats','⛵'],[3630,'deer','🦌'],[4280,'elephant','🐘']],
 [[355,'worker','👋'],[1410,'worker','👋'],[2440,'worker','👋']],
 [[384,'deer','🦌'],[950,'moose','🫎'],[1610,'deer','🦌'],[2300,'worker','👋']],
 [[241,'cruise','🚢'],[441,'birds','🦜'],[763,'birds','🦜'],[1172,'birds','🦜']],
 [[362,'bison','🦬'],[651,'falls','💦'],[1013,'eagle','🦅'],[1625,'bison','🦬'],[1936,'falls','💦'],[2300,'eagle','🦅']],
 [[175,'bunny','🐰'],[381,'mill','🌬️'],[694,'bunny','🐰'],[913,'mill','🌬️']],
 [[155,'boo','👻'],[350,'pumpkin','🎃'],[690,'boo','👻'],[890,'pumpkin','🎃']],
 [[212,'balloons','🎈'],[474,'wheel','🎡'],[742,'balloons','🎈'],[1010,'wheel','🎡']],
 [[179,'koala','🐨'],[613,'roo','🦘'],[1070,'koala','🐨'],[1430,'roo','🦘']],
 [[430,'giraffe','🦒'],[966,'elephant','🐘'],[1620,'giraffe','🦒'],[2370,'elephant','🐘'],[3040,'dhow','⛵']],
 [[240,'paris','🗼'],[947,'mill','💨'],[4290,'mill','💨'],[5360,'bus','🚌'],[5700,'london','🕰️']],
 [[185,'lift','🚠'],[304,'ibex','🐐'],[653,'lift','🚠'],[988,'ibex','🐐']]
];
let found=new Set(),highlight='',props={};
function resetDiscoveries(){found.clear();highlight='';$('spot').hidden=true}
function reserveLookout(x){return places[route].some(([u,type])=>abs(u-x)<(type==='arena'?65:42)&&!['boats','fuji','castle','sakura'].includes(type))}
function currentSpot(){
 if(phase!=='travel')return null;
 const ahead=route===5||route===7||route===9||route===10||route===12||route===15?85:clamp(speed*1.12,150,240);
 return places[route].find(p=>p[0]>=pos-max(12,speed*.3)&&p[0]<pos+ahead)
}
function spotPanel(){
 const el=$('spot'),p=currentSpot();
 const key=p?p[0]+'-'+found.has(p[0]):'';
 if(key===highlight)return;
 highlight=key;el.hidden=!p;
 if(p){
  const done=found.has(p[0]);
  el.classList.toggle('found',done);
  el.innerHTML='<b>'+(p[1]==='boats'&&weather===2?'⛸️':p[2])+'</b>'+(done?'★':icon('hornI'));
  el.setAttribute('aria-label',done?'Found it!':'Honk to say hello')
 }
}
function answerHorn(){
 const p=currentSpot();if(!p||found.has(p[0]))return;
 found.add(p[0]);spotPanel();
 if(!liveCall)tone(1174,.42,.083,.69)
}
function wildlife(kind){
 const big=kind==='bison',moose=kind==='moose',coat=big?'62361f':moose?'814629':'c27b3e',mane=big?'3a221c':'623c2b';
 const build=fn=>mesh(()=>{
  fn();
  const scale=big?1.54:moose?1.39:1.04;
  for(let i=0;i<usedFloats;i+=11)for(let k=0;k<3;k++)geom[i+k]*=scale
 });
 const body=build(()=>{
  oval(coat,0,1.14,0,1.034,big?.648:.478,.442,14,9);
  if(big)for(let j=0;j<7;j++)for(let d of [-1,1])rod(mane,[.12+j*.132,1.31,d*.47],[.04+j*.132,.77+.11*cos(j),d*.422],.131,.012,6);
  if(big)oval(mane,.548,1.36,0,.733,.762,.564,14,8);
  else{
   oval('eed8ad',-.809,1.11,0,.268,.321,.312);
   if(!moose)for(let i=0;i<9;i++)for(let s of [-1,1])oval('ffdf9b',-.69+i*.111,1.35+.042*cos(i*2),s*.36,.046)
  }
  rod(coat,[-.867,1.44,.021],[-1.147,1.17,.022],.12,.061);
  for(let s of [-1,1])for(let t of [-1,1]){
   const x=.672*t+s*.081,z=s*.266;
   rod(coat,[x,1.213,z],[x+.12,.586,z],.178,.087);
   oval(coat,x+.12,.589,z,.105,.117,.102);
   rod(mane,[x+.12,.589,z],[x,.087,z],.09,.064);
   oval('2e2421',x+.033,.079,z,.125,.095,.082)
  }
 });
 const head=build(()=>{
  const h=big?.089:moose?.845:.722;
  rod(big?mane:coat,[0,0,0],[.445,h,0],.334,.239,11);
  oval(big?mane:coat,.533,h,0,.392,big?.463:.31,.323,12,8);
  oval(moose?'a87952':'d7ae7b',.804,h-.149,0,.263,.194,.214,10,7);
  oval('392625',1.008,h-.133,0,.107,.081,.178);
  if(moose)oval(mane,.46,h-.34,0,.115,.245,.076);
  if(big)oval('33211e',.644,h-.384,0,.146,.299,.166);
  for(let s of [-1,1]){
   rod(mane,[.377,h+.093,s*.209],[.231,h+.326,s*.544],.123,.042,7);
   rod('dfae8f',[.452,h+.103,s*.27],[.26,h+.313,s*.527],.071,.009);
   oval('1d1513',1.084,h-.109,s*.087,.028,.024,.044);
   rod('493027',[.76,h-.234,s*.172],[1.028,h-.223,s*.126],.015);
   oval('1e1713',.716,h+.049,s*.27,.045,.054,.042);
   oval('ffffff',.737,h+.067,s*.296,.014);
   if(big){
    rod('e4d7b4',[.436,h+.163,.242*s],[.443,h+.32,.636*s],.132,.073);
    rod('eadcbc',[.443,h+.32,.636*s],[.419,h+.591,.673*s],.076,.007)
   }else{
    const c=moose?'d2a267':'663b23';
    rod(c,[.479,h+.17,s*.16],[.162,h+.532,s*.696],.06,moose?.105:.042);
    if(moose){
     oval(c,.151,h+.548,s*.732,.279,.102,.339);
     for(let i=0;i<5;i++){
      const a=i*PI/4;
      rod(c,[.15+.216*cos(a),h+.57,s*(.727+.237*sin(a))],[.122+.402*cos(a),h+.795+.137*sin(a),s*(.722+.48*sin(a))],.077,.009,7)
     }
    }else{
     rod(c,[.162,h+.532,s*.696],[-.086,h+1.041,s*.711],.046,.009);
     for(let i=0;i<3;i++)rod(c,[.304-i*.116,h+.382+i*.168,s*min(.693,.46+.177*i)],[.566-i*.126,h+.682+i*.185,s*(.544+.118*i)],.039,.008)
    }
   }
  }
 });
 const scale=big?1.54:moose?1.39:1.04;
 return (x,z,a,jump,nod)=>{
  const y=-.593+jump;
  draw(body,x,y,z,a);draw(head,x+.66*scale*cos(a),y+1.347*scale,z+.66*scale*sin(a),a,true,nod)
 }
}
function airBalloon(c){
 const tones=[c,'ffe298',c,'fff1cb'];
 for(let i=0;i<16;i++){
  const p=(j,k)=>{let a=j*PI/8,t=k*PI/12,r=7.15*sin(t);return [r*cos(a),12.5-9*cos(t),r*sin(a)]};
  for(let j=1;j<12;j++)quad(tones[i%4],p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1));
  if(i%4===0)rod(iron,p(i,1),[.47*cos(i*PI/8),.46,.47*sin(i*PI/8)],.061)
 }
 box('98542e',0,0,0,2.4,1.8,2.4,1.16);box('ffe196',0,.86,0,2.93,.19,2.93);
 ball('ffbc44',0,3.54,0,.842,1.139,.881)
}
function tractor(){
 for(let s of [-1,1]){
  box('31863c',-1.024,1.771,s*.969,1.52,.118,.537);
  box('ffd23b',.837,1.199,s*.709,1.511,.086,.051);
  box('ffffca',1.67,1.169,s*.498,.091,.18,.298);
  rod(iron,[-.25,2.38,s*.79],[-.19,2.357,s*1.16],.031);
  box(black,-.19,2.315,s*1.16,.098,.246,.14);
  for(let x of [-1.017,1.297]){
   const r=x<0?.866:.467;
   for(let j=0;j<17;j++){
    const t=j*2*PI/17;
    rod('38393a',[x+r*cos(t),r+r*sin(t),s*.715],[x+r*cos(t+.052),r+r*sin(t+.052),s*1.032],r*.072)
   }
   rod('805425',[x,r,s*1.088],[x,r,s*1.126],.121)
  }
  for(let i=0;i<3;i++)for(let d of [.23,.381,.531])rod('ce943e',[-3.574-i*1.229,1.949,s*1.092],[-3.574-i*1.229,1.949,s*(1.105-d*.02)],d,d,14)
 }
 box(iron,1.652,.876,0,.075,.541,1.143);
 for(let j=0;j<5;j++)box('91a19e',1.692,.668+j*.104,0,.031,.028,1.021);
 rod('ef7c11',[-1.28,2.72,.38],[-1.28,2.94,.38],.101,.073);
 box('41934c',.48,.96,0,2.31,.858,1.387);
 box('1b3d56',-.76,1.841,0,1.65,1.476,1.604);
 box('4aa642',-.76,2.666,0,1.89,.19,1.744);
 for(let s of [-1,1]){
  for(let x of [-1.46,-.024])box('4b9645',x,1.986,.792*s,.126,1.236,.118);
  for(let x of [-1.017,1.297]){
   const r=x<0?.866:.467;
   rod('292b2e',[x,r,s*.63],[x,r,s*1.07],r,r,16);
   rod('ffcb24',[x,r,s*1.095],[x,r,s*1.076],r*.574,r*.574,15)
  }
 }
 rod(black,[.743,1.213,.42],[.743,2.286,.42],.088);
 box('a25022',-4.817,1.06,0,4,.677,2.387);
 rod(iron,[-1.29,.551,0],[-3.13,.651,0],.089);
 for(let s of [-1,1])rod(black,[-4.5,.51,.813*s],[-4.5,.51,1.138*s],.511,.511,12);
 for(let i=0;i<3;i++)rod('edc45c',[-3.574-i*1.229,1.949,-1.09],[-3.574-i*1.229,1.949,1.09],.612,.612,14)
}
function scooter(){
 for(let x of [-.808,.791]){
  rod(black,[x,.331,-.12],[x,.331,.12],.327,.327,14);
  rod(steel,[x,.331,-.134],[x,.331,.134],.196,.196,12)
 }
 oval('ce3437',-.481,.724,0,.715,.323,.393);
 rod('ce3437',[.441,.381,0],[.677,1.41,0],.153);
 box('d83733',0,.358,0,1.267,.124,.493);
 rod(iron,[.597,1.437,-.491],[.597,1.437,.491],.057);
 oval('fffba4',.731,1.421,0,.16);
 oval('1b6852',-.214,1.254,0,.288,.486,.368);
 oval('fbc699',-.127,1.875,0,.283);
 oval(ivory,-.191,1.995,0,.313,.279,.31);
 for(let s of [-1,1]){
  oval('253548',.006,1.951,s*.049,.161,.108,.247);
  oval('33363a',.164,.454,s*.284,.227,.098,.103);
  oval('ffb581',.551,1.433,s*.404,.093);
  rod(iron,[.641,1.402,s*.366],[.692,1.761,s*.576],.021);
  oval('313234',.677,1.771,s*.585,.046,.078,.115);
  rod('1b6852',[-.191,1.502,s*.24],[.577,1.432,s*.39],.103);
  rod('2f3d54',[-.27,1.019,s*.232],[.343,.89,s*.263],.14);
  rod('2f3d54',[.343,.89,s*.263],[.103,.47,s*.263],.133)
 }
}
function arena(){
 box('ab482f',0,4,0,37,9.3,25);
 box('eedac3',0,9,0,40,2.1,26);
 for(let j=-4;j<=4;j++){
  box('522d25',j*4,4,12.76,.46,9.5,.35);
  box('224154',j*4,5,12.56,3.06,5.75,.132);
  for(let s of [-1,1]){
   box('973e2d',s*18.72,4,j*2.559,.54,9.5,.36);
   box('325064',s*18.51,5,j*2.559,.146,5.75,2.088)
  }
 }
 for(let i=0;i<3;i++){
  box('296858',0,11+i*.5,0,45-i*.83,.607,32-i*.87,.978);
  box('34705c',0,15.491,0,42,6.53,29,.46)
 }
 for(let x=-15;x<=15;x+=3){
  rod(ink,[x,-.66,15],[x,10.44,15],.111);
  box(['f36443','d05ca0','188ec6','8f5ac1'][(x+15)/3%4],x+.671,7.018,15,1.44,6.42,.09);
  for(let i=0;i<3;i++)ball(ivory,x+.66,8.52-i*1.36,15.11,.47,.451,.16)
 }
 // Two wrestlers on a raised ring by the arena.
 rod('bd8858',[0,-.8,20],[0,.47,20],5.44,5.37,24);
 for(let s of [-1,1]){
  ball('efae7e',s*1.787,1.943,20,.985,1.003,.928);
  ball('efae7e',s*1.481,3.121,20,.575);
  ball(black,s*1.57,3.514,20,.565,.275,.565);ball(black,s*1.737,3.827,20,.261);
  ball(s>0?'1d5989':'883752',s*1.787,1.44,20,1.053,.472,.961);
  for(let t of [-1,1]){
   rod('efae7e',[s*1.766,1.327,20+t*.616],[s*1.487,.569,20+t*1.048],.304);
   rod('efae7e',[s*1.633,2.371,20+t*.654],[s*.31,2.048,20+t*.346],.241)
  }
 }
}
function cruiseShip(){
 box('223856',0,2.86,0,81,6.423,17.386,1.158);
 box('e7eff4',0,8.803,0,77,6.842,16.158);
 for(let i=0;i<4;i++){
  box('fff6e3',-1-i,12.662+i*2.022,0,71-4*i,2.063,16.118);
  box('325769',-1-i,12.788+i*2.022,0,71.22-4*i,1.02,16.269)
 }
 for(let s of [-1,1]){
  for(let i=-16;i<=16;i++)box('203a57',i*2.145,8.379,s*8.109,.827,.91,.162);
  for(let x=-22;x<26;x+=7)ball('ff7526',x,10.53,8.452*s,2.93,.953,1.541)
 }
 for(let x of [-8,-16]){
  box('de4a37',x,22.07,0,4,5,7,.837);
  box('273644',x,24.817,0,3.44,1.21,6)
 }
 ball('f0f3ff',10,21.926,0,2.581);rod(iron,[18,20,0],[18,26.8,0],.153)
}
function workman(){
 for(let s of [-1,1]){
  box('2f4757',s*.157,.34,0,.243,.677,.23);
  box(iron,s*.157,.085,-.052,.262,.174,.349);
  box('fae87c',s*.172,1.096,-.222,.088,.572,.063)
 }
 box('fc7023',0,.963,0,.69,.796,.473,.869);box('fff59b',0,.937,0,.709,.084,.497);
 oval('f5b576',0,1.536,0,.374);
 oval('ffc82e',0,1.748,0,.391,.288,.391);oval('efb913',0,1.702,-.053,.456,.06,.465);
 for(let s of [-1,1])oval(ink,s*.129,1.566,-.341,.038,.053,.036);
 oval('cf8c57',0,1.447,-.35,.052,.054,.038);
 for(let j=-2;j<=2;j++)oval('884530',j*.042,1.374+.008*j*j,-.334,.026,.014,.017);
 for(let s of [-1,1]){
  oval('f6ae74',s*.348,1.511,.012,.071,.104,.081);
  rod('db9933',[s*.122,1.809,-.303],[s*.122,2.038,0],.033);
  box('c8d3c7',s*.157,.289,-.012,.253,.057,.237)
 }
 box(iron,.133,1.164,-.275,.152,.115,.067);
 oval('f5b576',.459,.61,-.061,.12,.143,.112);
 rod('ff8d22',[.283,1.207,0],[.447,.633,-.036],.119)
}
function waterfall(){
 for(let j=0;j<14;j++){
  const x=j*2-14;
  box('8c6247',x,2.35,0,3.24,21+5*cos(x*.21),6.82,.81);
  if(abs(x)<9){
   box('64bbdd',x,1.39,-3.19,2.18,20.28,1.75);
   for(let k=0;k<3;k++)box('c3effc',x-.75+k*.63,1.49,-4.142,.311,19.65,.3)
  }
  ball('d4eeee',x,-6.775,-4.16,2.67,1.488,2.282)
 }
}
function buildDiscoveries(){
 props={};
 const has=kind=>places[route].some(p=>p[1]===kind);
 for(const type of ['moose','deer','bison'])if(has(type))props[type]=wildlife(type);
 if(has('elephant'))props.fence=mesh(()=>{
  for(let j=-7;j<=7;j++){
   rod('98694c',[j*3,-.74,0],[j*3,.86,0],.144);
   if(j<7)for(let y of [.05,.63])box('c48c58',j*3+1.5,y,0,3.04,.178,.144)
  }
 });
 if(has('cruise'))props.cruise=mesh(cruiseShip);
 if(has('tractor'))props.tractor=mesh(tractor);
 if(has('scooter'))props.scooter=mesh(scooter);
 if(has('sports'))props.sports=mesh(()=>roadCar('eb2b27',true));
 if(has('arena'))props.arena=mesh(arena);
 if(has('balloon'))props.balloon=['d64642','2775b0','db7654'].map(c=>mesh(()=>airBalloon(c)));
 if(has('falls')){
  props.falls=mesh(waterfall);
  props.foam=mesh(()=>ball('ecfafb',0,0,0,.179,1.764,.189))
 }
 if(has('sakura')){
  props.petals=mesh(()=>{
   for(let j=0;j<68;j++){
    const x=sin(j*3.743)*13,y=cos(j*2.613)*2.814,z=sin(j*2.752)*5.144;
    const c=j%3?'ffa8c7':'ffecf2';
    quad(c,[x-.109,y,z],[x,y+.127,z+.02],[x+.153,y,z+.064],[x,y-.091,z-.057])
   }
  })
 }
 if(has('boats')&&weather===2)props.skaters=['e94c29','2473b5','ea9924'].map(color=>mesh(()=>{
  for(const s of [-1,1]){
   rod('1c3957',[0,.83,s*.15],[s*.31,.125,s*.276],.125,.079);
   rod('263240',[s*.31-.12,.071,s*.276],[s*.31+.21,.071,s*.276],.066);
   rod(color,[.22,1.37,s*.21],[.35*s,1.18,s*.78],.123,.081);
   ball('354358',.35*s,1.18,s*.78,.101)
  }
  rod(color,[0,.78,0],[.23,1.438,0],.28,.236);
  ball('edb279',.324,1.65,0,.21);ball(color,.293,1.78,0,.239,.159,.229);
  ball(ivory,.278,1.94,0,.089);ball(ivory,.237,1.47,0,.305,.123,.285)
 }));
 else if(has('boats'))props.fishing=mesh(()=>{
  box('9f3921',0,.369,0,8.171,1.423,2.447,1.32);
  box('fff4e6',.72,1.79,0,3.83,1.523,2.391);
  box('345473',.72,2.067,0,3.99,.759,2.486);
  box('f0b73e',.72,2.65,0,4.432,.234,2.69);
  rod(iron,[-1.88,1.031,0],[-1.88,6.42,0],.084);
  rod(iron,[-1.88,6.42,0],[-4.31,1.34,0],.041)
 });
 if(has('birds')||has('eagle')){
  const eagle=has('eagle'),chest=eagle?'624636':'2ca476';
  props.bird=mesh(()=>{
   ball(chest,0,0,0,.678,.234,.234);
   ball(eagle?'faf3d8':'f74832',.514,.173,0,.229);
   rod('f39b25',[.632,.153,0],[.987,.098,0],.138,.014);
   for(let s of [-1,1])tri(chest,[-.437,0,.041],[-1.02,.024,.293*s],[-.994,0,-.041])
  });
  props.wing=[-1,1].map(side=>mesh(()=>{
   for(let j=0;j<7;j++){
    const u=j*.174;
    rod(eagle?'4f3526':j<3?'f9c82e':'1e87bc',[side*u,0,.297-u*.32],[side*(u+.321),.042,-.34-.18*u],.143,.031,5)
   }
  }))
 }
 props.person=mesh(workman);
 props.wave=mesh(()=>{
  rod('ff882b',[0,0,0],[0,.49,0],.119);rod(ivory,[0,.234,0],[0,.323,0],.126);
  ball('f5b576',0,.613,0,.137)
 });
 props.path=mesh(()=>{
  box('565b60',0,-.631,0,69,.179,5.6);
  for(let s of [-1,1]){
   box(ivory,0,-.531,s*2.489,68.93,.031,.093);
   for(let i=-31;i<34;i+=9){
    box('e5dfce',i,-.188,s*3.13,.131,.903,.153);
    box('495156',i,.169,s*3.13,.142,.135,.158)
   }
  }
  for(let i=-32;i<33;i+=5)box('e9ebd2',i,-.524,0,2.78,.036,.091)
 })
}
function drawDiscoveries(){
 const elapsed=time-blast,hello=elapsed>=0&&elapsed<2.8;
 function wave(x,z,h){
  const a=-1.87;
  draw(props.person,x,h,z,a);
  draw(props.wave,x-.319*cos(a),h+1.178,z-.319*sin(a),a,true,hello?(.56+.577*sin(time*10)):1.02+.27*sin(time*3.6))
 }
 if(route<5||route===6||route===8)for(const station of stops){
  const x=station-38;
  if(abs(pos-x)<159)wave(x,5.97,.907)
 }
 for(let [u,type] of places[route]){
  const dist=u-pos;
  if(abs(dist)>259)continue;
  const z=bend(u),response=hello&&found.has(u)?sin(PI*elapsed/2.8):0;
  if(type==='worker'){
   wave(u,z+3.33,-.461);wave(u+3,z+3.38,-.461)
  }else if(['bison','deer','moose'].includes(type)){
   for(let i=0;i<3;i++){
    const x=u+4.4*i;
    const side=type==='bison'?1:i===1?-1:1;
    const bounce=type==='bison'?0:max(0,sin(elapsed*6-i*.91))*response*1.531;
    const nod=-.32+.157*sin(i+time*.941)+response*.53;
    props[type](x,bend(x)+side*(type==='bison'?[5.5,10.6,7.3][i]:(side<0?10.43:5.94)+i*1.31+2.42*response),side>0?-2.41:2.541,bounce,nod)
   }
  }else if(type==='balloon'){
   for(let j=0;j<3;j++)draw(props.balloon[j],u+31*j,7+sin(time*.547+j)*2.3+j*5.522+response*7,z+(j%2?-1:1)*(18+7*j),time*.083,false)
  }else if(type==='sports'||type==='scooter'||type==='tractor'){
   const v=type==='tractor'?-12.346:9.78;
   draw(props.path,u,0,z+v,slope(u));
   const a=slope(u),d=clamp(-dist*.233,-29,26)+response*6;
   draw(props[type],u+d*cos(a),-.519,z+v+d*sin(a),a);
   wave(u-11,z+(v>0?5.7:-9.137),-.589)
  }else if(type==='arena'){
   draw(props.arena,u,0,z-33,.173,true)
  }else if(type==='elephant'){
   draw(props.fence,u,0,z+5.33,slope(u));
   draw(sights.elephant,u,-.593,z+12,2.42+.42*response+.09*sin(time));
   draw(sights.giraffe,u+8,-.593,z+13,-2.46-.18*sin(time*1.7))
  }else if(type==='boats'){
   if(weather===2)for(let j=0;j<3;j++){
    const a=time*.42+j*.64;
    draw(props.skaters[j],u+13*cos(a),-3.65,z+15+7*sin(a),Math.atan2(7*cos(a),-13*sin(a)),true,.09*sin(4*time+j))
   }
   else draw(props.fishing,u,-3.76+.174*sin(time*1.47),z+18+sin(time*.38)*6,.74,false)
  }else if(type==='sakura'){
   for(let j=0;j<4;j++)draw(props.petals,u-19*j+sin(time*.337+j)*5,3.7+.86*sin(time*1.331+j),bend(u-j*19)+3*cos(time*.7+j),.47*sin(time*.216),false,.096*cos(time*1.293+j))
  }else if(type==='cruise'){
   draw(props.cruise,u+sin(time*.042)*23,-11.75,z+52,-.25,false)
  }else if(type==='falls'){
   draw(props.falls,u,0,z+38,.03);
   for(let j=0;j<18;j++)draw(props.foam,u+sin(7.23*j)*8,10.36-(time*9.78+j*6.163)%17,z+33.588+cos(j)*.34,0,false)
  }else if(type==='birds'||type==='eagle'){
   for(let j=0;j<6;j++){
    const x=u+cos(time*.65+j)*14,y=4.83+sin(time*2.21+j)+.48*j+response*5.41,v=z+(route===8?11:3)+7*sin(time*.65+j),a=time*.65+j+PI/2;
    draw(props.bird,x,y,v,a,false);
    // Rotate each wing around the bird's longitudinal axis.
    for(let s of [-1,1])draw(props.wing[+(s>0)],x,y,v,a-PI/2,false,s*.603*sin(time*6.4+j))
   }
  }
 }
}

