// Distances are local to the compressed game routes. Road gates remain
// down until the last coach, not just the driving cab, clears the deck.
const roadSites=[[220,3780,5940],[220,3740,5820],[220,3740,5940],[220,3420],[220,3780],[ ],[540,1940],[],[106,2580]];
let railway={},traffic=[],gateBell=-1;
function resetRailway(){
 gateBell=-1;traffic=[];
 resetDiscoveries()
}
function nearRoad(x){return roadSites[route].some(a=>abs(a-x)<26)}
function roadCar(c,sport=false,type='saloon'){
 const van=type==='van',estate=type==='estate',taxi=type==='taxi',tyre='22232a',trim='363b45';
 const roof=van?2.176:sport?1.202:estate?1.651:1.482;
 // Cross sections in side elevation. The windscreen, bonnet and rear taper
 // are continuous with the painted shell, including the front and back corners.
 const belt=sport?.761:.893;
 const row=([x,h,w])=>[[x,.205,-w*.86],[x,.34,-w],[x,h-.092,-w],[x,h,-w*.91],[x,h,w*.91],[x,h-.092,w],[x,.34,w],[x,.205,w*.86]];
 const lower=[[-2.25,belt-.12,.786],[-2.11,belt,.937],[-1.53,belt+.054,.981],[1.13,belt+.021,.982],[2.033,belt-.094,.913],[2.222,belt-.197,.787]].map(row);
 for(let i=1;i<lower.length;i++)join(c,lower[i-1],lower[i]);
 cap(c,lower[0]);cap(c,lower.at(-1));
 const outline=van?[-2.064,-1.976,.731,1.447]:estate?[-2.081,-1.764,.472,1.375]:sport?[-1.819,-.947,.294,1.459]:[-1.727,-.924,.457,1.379];
 const [back,rear,front,bonnet]=outline;
 const point=(x,y,s,k=0)=>[x,y,s*(.925-.18*clamp((y-belt)/(roof-belt))+k)];
 for(let s of [-1,1]){
  const faceAt=(a,b,d,e,color,k=0)=>quad(color,...[a,b,d,e].map(([x,y])=>point(x,y,s,k)));
  const h=roof-.105;
  faceAt([back,belt],[rear,roof],[front,roof],[bonnet,belt],c);
  if(!van)faceAt([back+.209,belt+.049],[rear+.109,h],[-.418,h],[-.358,belt+.049],'263948',.011);
  faceAt([van?-.206:-.281,belt+.049],[van?-.206:-.329,h],[front-.021,h],[bonnet-.242,belt+.049],'264058',.016);
  rod('98a4a8',point(back+.214,belt+.032,s,.015),point(bonnet-.124,belt+.032,s,.015),.013);
  box(tyre,.364,.266,s*.955,2.074,.136,.083);
  for(let x of [-1.46,1.403]){
   rod(tyre,[x,.331,s*.755],[x,.331,s*1.028],.355,.355,16);
   rod('b6bdc2',[x,.331,s*1.028],[x,.331,s*1.048],.241,.241,14);
   rod('424956',[x,.331,s*1.049],[x,.331,s*1.068],.184,.184,12);
   for(let j=0;j<5;j++)rod('bec8cc',[x,.331,s*1.073],[x+.184*cos(j*PI*.4),.331+.184*sin(j*PI*.4),s*1.073],.029,.026,5);
   oval('59616a',x,.331,s*1.087,.077,.077,.024,7,4)
  }
  for(const x of [-.36,.993]){
   box(trim,x,.622,s*.983,.014,.446,.016);
   box('aeb4b6',x-.932,belt-.131,s*.99,.178,.033,.019)
  }
  if(van){
   box('24648a',-1.144,1.44,.847*s,1.349,.467,.053);
   for(let j=0;j<3;j++)box('f8c13b',-.761-j*.347,1.44,s*.889,.196,.231,.016)
  }
  if(estate)box(trim,-.676,roof+.028,s*.671,2.039,.054,.047);
  rod(trim,point(.87,belt+.085,s),[.86,belt+.149,s*1.054],.04);
  oval(c,.814,belt+.174,s*1.089,.117,.075,.147,8,4);
  box('fff6c1',2.165,belt-.238,s*.619,.136,.133,.352);
  box('f43425',-2.223,belt-.231,s*.625,.092,.184,.333);
  box('f1a924',-2.237,belt-.316,s*.625,.097,.043,.294)
 }
 for(let [x,X] of [[front,bonnet],[rear,back]]){
  quad(van&&x===rear?c:'30495c',point(x,roof,-1),point(x,roof,1),point(X,belt,1),point(X,belt,-1));
  for(let s of [-1,1])rod(c,point(x,roof,s),point(X,belt,s),.052)
 }
 box(c,(front+rear)/2,roof,0,front-rear,.066,1.512);
 box(trim,2.228,.434,0,.052,.23,.927);
 for(let j=0;j<3;j++)box('767d80',2.263,.396+j*.062,0,.019,.016,.884);
 box('e9ecdf',2.279,.394,0,.019,.122,.476);
 box('e6dab2',-2.271,.524,0,.037,.122,.478);
 if(taxi){box('ffcc32',-.143,roof+.132,0,.293,.187,.624,.726);box('353337',.009,roof+.121,0,.018,.062,.371)}
 if(sport){
  for(let s of [-1,1])box(trim,-1.916,.878,s*.561,.047,.301,.067);
  box(c,-1.928,1.022,0,.289,.067,1.907)
 }
}
function buildRailway(){
 const kit=railway={};
 kit.lantern=mesh(()=>{
  rod('526367',[0,-.6,0],[0,6,0],.093);
  rod('526367',[0,5.83,0],[0,6.53,-1.3],.09);
  box('313e51',0,6.53,-1.38,.744,.16,1.154);
  box('fff4ba',0,6.384,-1.38,.667,.165,1.054)
 });
 if(roadSites[route].length){
  kit.road=mesh(()=>{
   const back=route===8?-4.1:-9.81;
   box('4a525c',0,-.335,-2.62,8.31,.624,178);
   for(let z=-89;z<85;z+=4)box('edeee8',0,-.013,z,.104,.023,1.91);
   for(const s of [-1,1]){
    let z=s>0?4.65:back;
    box('f0eadc',s*3.71,-.014,-2.62,.166,.019,177);
    for(let z of [-75,-55,-35,-16,11,26,47,67]){
     box('f0f1df',s*4.283,-.072,z,.129,1.347,.151);
     box('28313c',s*4.283,.397,z,.141,.227,.157);
     box('ffbf39',s*4.283,.398,z,.067,.111,.169);
     if(abs(z)>25)for(let a of [0,1.17])frond(7,s*6.811,-.691,z,4.21,1.931,a)
    }
    box('f0eadc',s*1.85,-.014,z+1.23*s,3.6,.019,.34);
    box('d9432f',s*3.93,.529,z,.61,1.16,.606);
    rod('c0cbcb',[s*4.43,-.29,z],[s*4.43,3.8,z],.086);
    for(const d of [-1,1]){
     rod('f1f0df',[s*4.43-.771,3.541-.46*d,z],[s*4.43+.771,3.541+.46*d,z],.141,.141,5);
     box('262931',s*4.43+.29*d,2.57,z,.58,.584,.384)
    }
   }
  });
  kit.gate=mesh(()=>{for(let i=0;i<10;i++)box(i%2?'fffbef':'e13522',.37+i*.746,0,0,.75,.178,.137)});
  kit.car=['c73832','f0bb24','247aaa','e2e4de'].map((c,i)=>trainEnamel(()=>roadCar(c,route===3&&i===0,['saloon','taxi','estate','van'][i])));
  kit.bell=mesh(()=>ball('ff3011',0,0,0,.18))
 }
 // A different local service on the other track, plus intermodal freight.
 if(route!==8){
  kit.local=[true,false].map(head=>trainEnamel(()=>commuter(head)));
  kit.cargo=['c04c36','276c87','dba641'].map(color=>mesh(()=>{
   box('313741',0,.784,0,15.2,.389,2.85);
   box(color,0,2.423,0,14.666,2.922,2.643);
   for(let s of [-1,1]){
    for(let y of [1.046,3.816])box('56606a',0,y,s*1.41,14.835,.077,.063);
    for(let x of [-7.294,7.294]){
     box('49525a',x,2.436,s*1.399,.126,2.826,.12);
     for(let v of [.34,.98])box('a09d8f',x+Math.sign(x)*.062,2.413,s*v,.097,2.621,.083)
    }
    for(let j=0;j<4;j++)box('e3ded3',-5.599,3.434-j*.104,s*1.419,1.65-j*.212,.051,.035)
   }
   for(let s of [-1,1]){
    for(let i=-7;i<=7;i+=.45)box(color,i,2.422,s*1.347,.13,2.77,.095);
    for(let x of [-5.9,5.9])box(black,x,.411,s*.938,2.435,.783,.505)
   }
  }))
 }
}
function commuter(head){
 const color=['1765b9','c34564','19876a','337b96','1c62b3','2769ae','245ea2','ec7242'][route];
 const low=route===7?.13:.736;
 box('d9e3eb',0,(3.84+low)/2,0,15.76,3.84-low,2.85,.948);
 box(color,0,1.304,0,15.82,.518,2.88);
 box('263540',0,2.566,0,15.82,1.339,2.866);
 box('8595a3',0,3.958,0,10.64,.261,1.97);
 for(let x of [-3.45,3.45]){
  box('606775',x,4.104,0,2.73,.064,1.67);
  for(let j=-5;j<=5;j++)box('bbc1bf',x+j*.234,4.147,0,.116,.032,1.56)
 }
 box(black,0,.54,0,15.76,.49,2.48);
 for(let s of [-1,1]){
  box('c8d0d5',0,1.712,s*1.445,15.77,.093,.025);
  box(color,0,3.379,s*1.41,15.726,.146,.046);
  for(let x of [-5.408,5.408]){
   box(iron,x,.567,s*1.247,2.49,.308,.085);
   box('f9c655',x,.956,s*1.503,1.479,.064,.043);
   box('1b2332',x,2.183,s*1.493,.03,2.244,.033);
   box('dee0d3',x+.814,2.041,s*1.487,.123,.23,.04);
   box(color,x,2.125,s*1.452,1.49,2.48,.06);
   for(let j of [-1,1])box('274359',x+.346*j,2.532,s*1.49,.532,1.038,.036);
   if(route!==7)for(let t of [-1,1])rod(iron,[x+t,.44,s*.715],[x+t,.44,s*1.22],.444,.444,12)
  }
  for(let x=-3.749;x<4;x+=1.507){
   box('426f8b',x,2.586,s*1.451,1.285,.996,.051);
   box('ffe9b9',x,3.028,s*1.49,1.22,.04,.035);
   box('131f2e',x,2.524,s*1.484,.045,.953,.026);
   for(let j of [-1,1])box('354450',x+.297*j,2.217,s*1.484,.414,.223,.026)
  }
 }
 if(head){
  box(color,7.886,2.313,0,.288,2.91,2.682,.901);
  box('1d3345',8.04,2.695,0,.097,1.589,2.213,.91);
  box('ffc34a',8.117,3.212,0,.042,.122,1.136);
  box('637c88',8.119,2.511,0,.045,1.12,.068);
  box('354353',7.981,.695,0,.347,.349,2.751);
  box('182630',8.237,.731,0,.409,.354,.816);
  for(let s of [-1,1]){
   rod('171c22',[8.153,1.966,s*.254],[8.153,2.812,s*.867],.024);
   box('2c3944',7.354,2.617,s*1.458,.62,1.083,.062);
   box('edf1ee',8.066,1.136,s*.798,.064,.11,.853)
  }
  for(let s of [-1,1])box('fff4be',8.044,1.486,.836*s,.142,.27,.54)
 }
}
function otherTrain(x,dir,goods=false){
 const count=goods?7:route===7?2:4;
 for(let i=0;i<count;i++){
  const u=x-dir*(8.16+i*16.32);
  if(abs(u-pos)>248)continue;
  const rear=!goods&&i===count-1;
  const part=goods&&i?railway.cargo[i%3]:railway.local[+(i!==0&&!rear)];
  draw(part,u,0,bend(u)-5.25,slope(u)+(dir<0!==rear?PI:0),abs(u-pos)<58)
 }
}
function updateTraffic(dt){
 if(route>=9)return;
 if(phase!=='travel')return;
 const points=route===8?[]:route===5?[374,789,1360,1870,2450]:route===7?[287,849,1210]:route===6?[890,1860]:route<3?[758,1835,3320,4650,5850]:[763,1790,3300];
 points.forEach((s,i)=>{
  if(!traffic[i]&&pos>=s-225&&pos<s+230)traffic[i]={x:s+80,kind:i%3,sounded:false};
  const obj=traffic[i];if(!obj)return;
  obj.x-=dt*(route===5||route===7?14:obj.kind===1?20:28);
  if(!obj.sounded&&obj.x<=pos+49){
   obj.sounded=true;if(!liveCall&&obj.x>pos-15)for(let f of [327,413])tone(f,.77,.061,0,'triangle',f*.873)
  }
 });
 const crossing=roadSites[route].find(x=>x>pos+6&&x<pos+110);
 if(crossing&&gateBell!==crossing){
  gateBell=crossing;
  if(!liveCall)for(let i=0;i<4;i++)tone(1037,.32,.073,.38*i)
 }
}
function consistLength(){return consist.at(-1).distance+consist.at(-1).length}
function drawRailway(){
 if(route!==8){
  // Keep the opposite track free once the departure station is out of sight.
  if(pos<260&&!(route===5||route===7))otherTrain(22,1);
  for(const obj of traffic){
   if(!obj||obj.x-pos>255||obj.x-pos< -430)continue;
   if(obj.kind===0)runConsist(obj.x,true);
   else otherTrain(obj.x,-1,route<5&&obj.kind===1)
  }
 }
 if(route!==5&&route!==7)for(const st of stops){
  for(let u=st-159;u<st+77;u+=26)if(abs(u-pos)<194)draw(railway.lantern,u,0,bend(u)+9.8)
 }
 const length=consistLength();
 for(const site of roadSites[route]){
  const dist=site-pos;if(abs(dist)>253)continue;
  const a=slope(site),z=bend(site);
  function put(part,u,y,v,r=0,roll=0){draw(part,site+u*cos(a)-v*sin(a),y,z+v*cos(a)+u*sin(a),a+r,true,roll)}
  put(railway.road,0,0,0);
  let approach=dist,departure=-dist-length;
  for(const obj of traffic){
   if(!obj)continue;
   const rear=obj.x+(obj.kind===0?length:obj.kind===1&&route<5?114.24:route===7?32.64:65.28);
   if(rear<site-54||obj.x>site+132)continue;
   approach=min(approach,obj.x-site);
   departure=min(departure,site-rear)
  }
  const closed=clamp((132-approach)/78)*clamp((54-departure)/44);
  for(let s of [-1,1]){
   const off=s>0?4.65:route===8?-4.1:-9.81;
   put(railway.gate,s*3.93,1.16,off,s>0?PI:0,1.45*(1-closed));
   if(closed>.01)put(railway.bell,s*4.43+(sin(time*6.28)>0?.29:-.29),2.57,off+.164*s);
   const gap=max(0,approach-98)*.253-max(0,departure-55)*.76;
   for(let j=0;j<2;j++)put(railway.car[(j+(s>0?0:2)+roadSites[route].indexOf(site))%4],1.813*s,.006,off+s*(4.022+j*6.4+gap),-s*PI/2)
  }
 }
}
