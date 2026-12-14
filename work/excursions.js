// The shorter services stream the same 20 m tiles as the intercity routes.
const steel='919ba3',black='111922';
const metroPaint=['f3c851','718b75','ba3b32','399589','5485ac','f5f4ed'];
const stationColor=i=>route===5?metroPaint[i]:route===6?'f9bf16':route===7?['e64b57','22a6a7','fead28','5f99c1'][i]:'a54528';
function specialLabels(){
 const r=routes[route];
 for(const [i,n] of r.stations.entries()){
  printSign(i,route===7&&i===3?'Beach Station':n,'white',route===5?'#162b40':route===8?'#583323':'#132d43','bold 102px Arial');
  const message=route===5?(i===5?'T-Centralen    Slutstation':'11   T-Centralen     1 min'):route===7?'Sentosa Express':route===6?'Arlanda express':'Durango & Silverton';
  printSign(8+i,message,'#ffb438','#10191f','bold 81px Arial')
 }
}
function buildExcursion(){
 sections=new Map();sights={};
 people=makeTravellers();
 stations=stops.map((_,i)=>mesh(()=>localStation(i)));
 if(route===5)sights.dark=mesh(()=>box('14202c',0,2,0,1,24,44));
 if(route===6){sights.jet=mesh(airliner);sights.airport=mesh(airport)}
 if(route===7){
  sights.cable=mesh(()=>{
   for(let s of [-1,1]){
    for(let d of [-1,1])rod(slate,[d*3.46,-11.67,s*101],[d*.63,26.67,s*101],.364,.217);
    box('e14a3f',0,26.62,s*101,8,.53,1.08)
   }
   for(let x of [-2,2])for(let i=-12;i<12;i++){
    const v=j=>[x,17.92+.0603*j*j,j*8.416];
    rod(iron,v(i),v(i+1),.065,.065,5)
   }
  });
  sights.palm=mesh(()=>palm(0,0,9));sights.ferry=mesh(ferry);
  sights.gondola=mesh(()=>{box('c82834',0,.12,0,2.4,1.66,1.71,.82);box('173d51',0,.35,0,2.31,.91,1.734,.92);box(ivory,0,1,0,2.12,.194,1.49);rod(iron,[0,1,0],[0,2.65,0],.06)})
 }
 if(route===8){
  sights.rod=mesh(()=>{box('bec4c2',-2.43,0,0,5.08,.129,.124);box('98442b',-2.43,0,.066,4.76,.051,.016);
   for(let x=0;x<5;x+=1.62){rod(iron,[-x,0,-.116],[-x,0,.119],.175);rod('d7af57',[-x,0,.114],[-x,0,.146],.083)}
  });
  sights.spokes=mesh(()=>{
   for(let i=0;i<8;i++){
    const a=PI*i/8,x=.655*cos(a),y=.655*sin(a);
    rod('596068',[-x,-y,0],[x,y,0],.049,.049,5)
   }
   for(let i=-3;i<=3;i++){
    const a=i*.243,b=a+.245;
    quad('424851',...[a,b,b,a].map((r,j)=>{let l=j<2?.65:.47;return [-l*cos(r),l*sin(r),.001]}))
   }
  });
  sights.crank=mesh(()=>{box('a9afb3',.159,0,0,.465,.126,.091);rod(gold,[0,0,-.08],[0,0,.08],.091)});
  buildSteamClouds()
 }
}
function buildSteamClouds(){
  sights.smoke=Array.from({length:14},(_,i)=>{
   const puff=mesh(()=>{
    const r=.259+i*.101;
    ball('e5edf0',0,0,0,r,.876*r,.887*r,11,7);
    for(let k=0;k<usedFloats;k+=11){
     // Smooth outward normals give the cloud a translucent rim.
     geom.set(unit([geom[k],geom[k+1],geom[k+2]]),k+3);
     geom[k+9]=-1.48;geom[k+10]=i/14
    }
   });
   puff.steam=true;return puff
  })
}
function localStation(i){
 const subway=route===5,mono=route===7,vintage=route===8;
 const length=subway?105:mono?51:135,x0=9-length*.5;
 const col=stationColor(i);
 const width=subway?10.3:7.7;
 box('968d82',x0,.064,1.74+width*.5,length,1.52,width);
 box(vintage?'cbab84':'dad9cd',x0,.824,1.74+width*.5,length,.126,width);
 box('ffffec',x0,.898,1.968,length,.044,.456);
 for(let x=8;x>9-length;x-=1){
  box('ffb627',x,.91,2.37,.924,.031,.185);
  if(x%3===0)box('afa597',x,.892,2+width*.5,.025,.013,width-.6)
 }
 for(let x=-13;x>11-length;x-=16){
  for(const z of [6.43,7.23])box(iron,x,1.153,z,2.661,.56,.11);
  box(wood,x,1.46,6.85,2.89,.145,.92);box(wood,x,1.89,7.29,2.89,.773,.116)
 }
 if(vintage){
  box('e5ab4f',-13,2.6,-7.2,38,6.4,8);
  box('843d2b',-13,6.89,-7.2,42,3.3,10,.26);
  for(let x=-30;x<6;x+=3){
   box('fcf1ce',x,3.028,-3.11,1.69,2.753,.16);
   box('254255',x,3.028,-3.01,1.395,2.45,.114);
   for(let y of [2.4,3.45])box(ivory,x,y,-2.94,1.4,.109,.089);
   box(ivory,x,3,-2.94,.09,2.44,.09)
  }
  for(const x of [-23,-4,4])sign(i,x,5.244,-2.93,7.61,1.02);
  box('684a32',-32,3.8,-18,1,8,1);
  rod(wood,[-32,6,-18],[-32,12,-18],3.7,3.7,16);
  rod('873f2a',[-32,12,-18],[-32,14,-18],4,.1,16);
  for(const y of [6.32,7.5,9,10.5,11.86])rod(iron,[-32,y,-18],[-32,y+.13,-18],3.78,3.78,16)
 }else if(subway&&i>0){
  // Layered rock, painted platform walls, a row of white lamps and blue-line clocks.
  for(const z of [-8.7,12.41]){
   const side=z<0?1:-1;
   box(col,-43,3.114,z,122,8,.56);
   box(i===2?'305e46':i===5?'bdd7ed':'aab4ae',-43,1.436,z+side*.317,122,3.1,.139);
   for(let j=0;j<39;j++){
    const x=14-j*3,h=4.2+sin(j*3.546)*.92;
    ball(col,x,6.41,z+side*.263,2.88,1.71+.72*rand(),.859,8,5);
    if(i===2){
     rod('163d36',[x,1.12,z+side*.52],[x,h,z+side*.52],.89,.012,6);
    }else if(i===5){
     const u=z+side*.637;
     for(let k=0;k<4;k++){
      const y=1+k*1.14;
      rod('214ead',[x,y,u],[x+.61,y+1.14,u],.054);
      ball('225dbd',x+.49,y+.58,u,.48,.126,.05);
      ball('20498d',x-.15,y+.84,u,.33,.13,.06)
     }
    }else{
     box('515e6a',x,2.06,z+side*.442,.038,3.99,.035);
     ball(i===1?'ede2ae':i===3?'5fcdc6':'a1c9ef',x,2.73+sin(j),z+side*.538,.83,.642,.072)
    }
   }
   for(const x of [-89,-56,-24,-8,6]){
    const f=z+side*1.1;
    box('122839',x,3.15,f,9,1.41,.2);
    if(side===1)sign(i,x,3.15,f+.121,8.85,1.37);
    else label(i,[x+4.4,3.82,f-.12],[x-4.4,3.82,f-.12],[x-4.4,2.48,f-.12],[x+4.4,2.48,f-.12])
   }
  }
  for(let z of [-6.4,-1.92,1.99,7.72]){
   box(iron,-43,5.91,z,115,.169,.31);
   for(let x=-97;x<15;x+=6)box('fffbd2',x,5.8,z,5.5,.092,.247)
  }
 }else{
  const roof=mono?5.76:6.62;
  for(let z of [-10.2,9.1]){
   const s=z<0?1:-1;
   box('c8d0d5',x0,roof,z+s*2.7,length,.29,8.41);
   box(col,x0,roof,z+s*6.86,length,.519,.181);
   for(let x=4;x>9-length;x-=9){
    if(z>0&&x>-14&&x<1)continue;
    box(slate,x,roof*.45,z,.237,roof*1.11,.267);
    box(iron,x,roof-.254,z+s*2.84,.177,.31,7.21);
    rod(steel,[x,roof-2.1,z],[x,roof-.296,z+4*s],.108);
    box('fff6c1',x-3,roof-.25,z+4*s,5.32,.128,.344)
   }
  }
  if(mono)box('c4cdca',x0,.284,-10.28,length,1.21,6.4);
  for(let x=3;x>11-length;x-=17){
   box(ink,x,3.301,-8.51,7.44,1.336,.167);sign(i,x,3.301,-8.412,7.39,1.305);
   for(const s of [-1,1])box(slate,x+3.1*s,1.54,-8.51,.13,3.95,.133)
  }
 }
 for(let x=-9;x>13-length;x-=31){
  const z=4.94;
  for(const a of [-1,1])box(iron,x,5.68,z+a*1.64,.077,2.04,.077);
  box(black,x,4.65,z,.144,.91,4.42);
  label(8+i,[x+.084,5.073,z+2.17],[x+.084,5.073,z-2.17],[x+.084,4.22,z-2.17],[x+.084,4.22,z+2.17]);
  label(i,[x-.084,5.073,z-2.17],[x-.084,5.073,z+2.17],[x-.084,4.22,z+2.17],[x-.084,4.22,z-2.17])
 }
}
function tunnelTile(x){
 const index=stops.findIndex(st=>x>st-114&&x<st+30),hall=index>0;
 const color=hall?metroPaint[index]:'333b44',r=hall?13.52:6.94,center=hall?1.67:-2.625;
 const edge=(u,j)=>[u,1.635+sin(j*PI/14)*(hall?6.81:5.37),center+cos(j*PI/14)*r];
 for(let j=0;j<14;j++){
  const p=(u,n)=>edge(u,n);
  for(let u=-10;u<10;u+=4)quad(j%2||hall?color:'404953',p(u,j),p(u+4,j),p(u+4,j+1),p(u,j+1));
  if(!hall)for(let u=-10;u<10;u+=5)rod('202a35',p(u,j),p(u,j+1),.115, .115,5);
 }
 for(const s of [-1,1]){
  const z=center+r*s;
  box(color,0,.453,z,20,2.59,.188);
  if(!hall){
   box('162330',0,.319,z-.68*s,20,.43,1.52);
   for(const y of [1.052,1.423,1.79])box('0f151c',0,y,z-.19*s,20,.092,.147);
   box('aebbbd',0,3.692,z-.89*s,20,.079,.13);
   for(const u of [-8,2])box('fffcc6',u,3.54,z-.91*s,2.867,.134,.18);
   box('245da4',0,2.395,z-.32*s,20,.176,.114);
   if(x%100===0){
    box(black,0,2.3,z-1.42*s,.42,1.05,.41);
    for(let d of [-1,1])rod(d===1?'294232':'13ff31',[-.27,2.3+d*.219,z-1.42*s],[-.186,2.3+d*.219,z-1.42*s],.132)
   }
  }
 }
 box('3a4144',0,-1.071,center,20,1,2*r+1);
 if(x===160){
  for(let j=0;j<14;j++){
   let a=edge(-10,j),b=edge(-10,j+1);
   quad('797f84',a,b,[-10,16,b[2]*2],[-10,16,a[2]*2])
  }
  for(let s of [-1,1])box('69747a',-8,6.51,-2.625+14*s,4,19,14.4)
 }
 // Close the widened platform arch at the ends, leaving the two tracks open.
 if(hall)for(const u of [-10,10]){
  const v=x+2*u-stops[index];if(v> -114&&v<30)continue;
  box('414755',u,3.5,10,.39,10,11.55);
  box('414755',u,3.5,-11,.39,10,2.82);
  box('313947',u,7.82,-2,.39,2.32,14.96)
 }
}
function excursionChunk(x){
 seed=(x+1721)*9577+route*73;
 const z=bend(x),underground=route===5&&x>=160;
 const terrain=mesh(()=>{
  if(underground)return;
  if(route===7){islandTile(x,z);return}
  if(route===8){canyonTile(x,z);return}
  box(ground(),x,-2,0,20,2.81,410);
  if(route===6&&x>2440||nearRoad(x)||reserveLookout(x))return;
  if(!stops.some(st=>x>st-135&&x<st+16))verge(x);
  for(let side of [-1,1]){
   if(x<333){
    for(let j=0;j<2;j++)house(x+j*9,z+side*(23+j*16+rand()*5),8+rand()*14,8,true)
   }else{
    ball(snow('678749'),x,-6,z+81*side,26,10+rand()*14,28,8,6);
    if(x%200===0)house(x,z+side*24,5.7,7)
   }
   for(let j=0;j<12;j++)woodland(x+rand()*20-10,z+side*(13+rand()*47),6+rand()*12,j%3)
  }
 });
 const rails=mesh(()=>{
  if(route===7)monoBeam();
  else{
   track(false,route===8);
   if(underground)tunnelTile(x);
   if(route===5)for(let s of [-1,1]){
    let z=-2.625+s*1.268;
    box('423d36',0,.069,z,20,.17,.19);box('dbb95d',0,.16,z,20,.04,.203)
   }
   if(route===6){
    if(x%40===0){
     for(let z of [-8.85,10])box(iron,0,3.54,z,.177,8.35,.227);
     box(slate,0,7.23,.56,.236,.361,19.1);
     for(const z of [-5.25,0])box(iron,0,6.42,z,.069,1.56,.078)
    }
    for(const z of [-5.25,0])for(const y of [5.66,6.62])box(iron,0,y,z,20,.037,.036)
   }
  }
  for(let j=0;j<usedFloats;j+=11){
   const t=x+geom[j],u=geom[j+2],a=slope(t);
   geom[j]=t-u*sin(a);geom[j+2]=bend(t)+u*cos(a)
  }
 });
 return {x,z,terrain,rails}
}
function monoBeam(){
 for(const z of [0,-5.25]){
  for(let k=-10;k<10;k+=2){
   box('a3acb0',k+1,-.737,z,2.012,1.398,1.082);
   box('555c69',k+1,-.056,z,2.018,.142,.676);
   for(const s of [-1,1])box('34455a',k+1,-.663,z+s*.55,2,.14,.074)
  }
 }
 box('d6d3c8',0,-2.14,-2.625,2.31,1.45,8.76,.88);
 box('c8c0b7',0,-7.64,-2.625,2.12,10.2,2.26,1.34)
}
function palm(x,z,h){
 for(let j=0;j<7;j++){
  const p=t=>[x+t*t*.015,t,z];
  rod(j%2?'825f3d':'856847',p(h*j/7),p(h*(j+1)/7),.232,.196,7)
 }
 x+=h*h*.015;
 for(let j=0;j<11;j++){
  const a=j*2.396,r=2.55+j%3*.38;
  const p=(t,u)=>[x+r*cos(a)*t-u*sin(a),h+sin(t*PI)*.91-t*t*(j%3+.35),z+r*sin(a)*t+u*cos(a)];
  for(let k=0;k<4;k++){
   let l=k/4,b=l+.25;
   quad(['387541','299157','659f34'][j%3],p(l,-.58*sin(l*PI)),p(b,-.58*sin(b*PI)),p(b,.58*sin(b*PI)),p(l,.58*sin(l*PI)))
  }
 }
}
function ferry(){
 box(ivory,0,0,0,19,2.775,6.119,1.16);box('2a7e9f',0,1.81,0,16,1.33,5.4);
 box(whitePaint,0,2.65,0,17,.4,5.7);box(whitePaint,-2,3.59,0,6,1.56,4.7);
 box('e74434',-5,4.3,0,1.9,2,2);
 for(let i=-6;i<=6;i+=2)box(ivory,i,1.81,0,.165,1.32,5.479)
}
function islandTile(x,z){
 const harbour=x>80&&x<527,beach=x>1200;
 box('189eae',x,-11.711,0,20,.19,421);
 for(let j=0;j<15;j++)box('65d3ce',x+rand()*20-10,-11.583,rand()*212-106,rand()*6+.6,.025,.166);
 if(harbour){
  for(const s of [-1,1]){
   if(x%80===0)ball('317651',x,-15,137*s,65,21+22*rand(),54,12,8);
   if(x>135&&x<401&&s===-1){
    const h=14+rand()*32;
    box('9ab9bb',x,h*.5-11,-93,17,h,16);
    for(let j=1;j<h/3;j++)box('4f8192',x,3*j-11,-93,17.27,1.9,16.32)
   }
  }
  return
 }
 box(beach?'f5d896':'67a451',x,-10.93,beach?-25:0,20,3.41,beach?100:276);
 if(beach){
  box('90e4d7',x,-11.41,37,20,.29,24);
  for(let j=0;j<2;j++){
   let t=x+j*8;
   rod(wood,[t,-9.41,18],[t,-6.41,18],.084);
   rod(j?'fc7c49':'eac622',[t,-6.5,18],[t,-5.77,18],1.921,.04,10)
  }
 }
 for(const s of [-1,1]){
  if(s>0&&beach)continue;
  if(x<=80||x<780){
   let h=11+rand()*(x<80?33:14);
   box('ebe5d7',x,h*.5-9,z+s*37,16,h,15);
   for(let j=1;j<h/3;j++)box(j%3?'427d94':'6b979c',x,j*3-9,z+s*37,16.18,1.78,15.2);
   if(x>=530)box('bd4f30',x,h-8,z+s*37,17,3.44,16,.21)
  }else{
   ball('468644',x,-11,z+s*66,29,rand()*14+13,32);
   for(let j=0;j<8;j++)woodland(x+j*3-10,z+s*(27+rand()*34),7+rand()*8,false)
  }
 }
}
function canyonTile(x,z){
 let river=x>125&&x<2480;
 box(snow('af8b5a'),x,-4.58,z-11,20,7.99,river?36:116);
 box('645442',x,-17.31,z,20,16.33,300);
 if(river&&places[route].some(([u,type])=>type==='bison'&&abs(u-x)<36)){
  box(snow('af8b5a'),x,-4.58,z+9,20,7.99,13);
  ball('ad7957',x,-6.59,z+15,14,4.59,4.7)
 }
 if(river){
  box('3495a7',x,-7.48,z+23,20,.275,41);
  for(let j=0;j<6;j++){
   const X=x+rand()*20-10,Z=z+rand()*27+9;
   ball('99826e',X,-7.54,Z,1.77,1.26,.98,7,5);box('badfdd',X+1,-7.294,Z,3.25,.04,1.16)
  }
 }
 if(nearRoad(x))return;
 for(let s of [-1,1]){
  let Z=z+(s<0?-48:river?70:63);
  let h=19+rand()*19;
  ball(snow('926d52'),x,-7,Z,35,h,29,10,7);
  for(let j=0;j<3;j++){
   const t=x+j*6.7-7;
   let y=8+rand()*29;
   box(snow(['b76c45','ae7351','c78057'][j]),t,y*.5-8,Z-s*14,9.4,y,13,.67);
   for(let k=0;k<3;k++)box('d39b6c',t,y*(.6+k*.107)-8,Z-s*14,9.4-k*.49,1.24,11.46-k*.33,.965);
   woodland(t,Z-s*22,9+rand()*9,true)
  }
  if(x%80===0){
   const peak=54+rand()*42;
   rod('656e70',[x,-10,z+s*125],[x,peak,z+s*125],74,3,9);
   rod('f1f5f7',[x,peak-21,z+s*125],[x,peak+.51,z+s*125],23,3,9)
  }
  if(s<0||!river)for(let k=0;k<6;k++)woodland(x+rand()*20-10,z+s*(16+rand()*10),5+rand()*11,true)
 }
}
function steamGear(x,z,a,display){
 if(!sights.crank)return;
 for(const side of [-1,1]){
  const t=(display?0:-pos/.765)+side*PI/4;
  function place(m,u,y,d,rotation=0){draw(m,x+u*cos(a)-d*sin(a),y,z+u*sin(a)+d*cos(a),a,true,rotation)}
  for(let j=0;j<4;j++){
    place(sights.spokes,-2.93-1.62*j,.765,side*.977,t);
    place(sights.crank,-2.93-1.62*j,.765,side*1.084,t)
   }
  place(sights.rod,-2.93+.314*cos(t),.765+.314*sin(t),1.183*side)
 }
}
function puff(){
 if(!sound||!ac)return;
 const hiss=ac.createBufferSource(),filter=ac.createBiquadFilter(),env=ac.createGain();
 hiss.buffer=trackNoise.buffer;filter.type='lowpass';filter.frequency.value=1110;
 const t=ac.currentTime;env.gain.setValueAtTime(.42,t);env.gain.exponentialRampToValueAtTime(.001,t+.15);
 hiss.connect(filter);filter.connect(env);env.connect(bus);hiss.start(t,rand(),.16)
}
function drawExcursion(){
 stops.forEach((s,i)=>{if(s-pos<450&&s-pos>-275)draw(stations[i],s,0,0,0,abs(s-pos)<190)});
 if(route===5){
  if(pos>=150){
   draw(sights.dark,pos+233,0,bend(pos+233),0,false);
   if(pos>414)draw(sights.dark,pos-231,0,bend(pos-231),0,false)
  }
 }else if(route===6){
  if(pos>2260){draw(sights.airport,stops[1]);draw(sights.jet,stops[1]-28,0,-55)}
 }else if(route===7){
  for(let x=Math.round(pos/15)*15-180;x<pos+185;x+=15){
   if(x>90&&x<525)continue;
   for(let s of [-1,1])draw(sights.palm,x,-8.71,bend(x)+s*(14+cos(x)*3.1),x*.051,abs(pos-x)<55)
  }
  if(pos<850){
   for(let s of [-1,1])draw(sights.ferry,364+sin(time*.053)*115,-11.28,s*53,.1*s);
   draw(sights.cable,404);
   for(let i=0;i<7;i++)for(let s of [-1,1]){
    let z=s*((i*28.85+time*2.7)%202-101);
    draw(sights.gondola,404+2*s,15.27+.0603*(z/8.416)**2,z,.46,false)
   }
  }
 }
}
// Draw the translucent exhaust last, after solid geometry fills the depth buffer.
function steamTrail(){
 const t=time*2.36;
 for(let i=29;i>=0;i--){
  const age=i+(t*10)%1,f=age/30,x=pos-1.956-(2.18+speed*.28)*f;
  const z=bend(x)+f*(1.3+.64*sin(time*2.1+age*.73));
  draw(sights.smoke[Math.floor(14*f)],x,(route===12?3.96:4.612)+6.6*f+.31*f*sin(.93*age),z,f*4,false)
 }
}
function airport(){
 box('87a258',0,-1.37,-60,660,1.42,308);
 box('555d65',0,-.565,-55,645,.182,32);
 for(let i=-16;i<=16;i++){
  box(ivory,16*i,-.445,-55,9,.044,.4);
  for(const z of [-40,-70])box('fff9a6',16*i,-.38,z,.55,.177,.5)
 }
 for(let s of [-1,1]){
  const z=s===1?27:-104;
  box('c8d3d5',-16,6,z,175,13,24);
  for(let j=0;j<3;j++)box('3e7087',-16,2+4*j,z,176,3.37,24.5);
  for(let x=-100;x<72;x+=4)box('abbcc1',x,6,z,.197,13,24.96);
  box(whitePaint,-16,13.07,z,178,.73,28);
  box('ffbe1c',-16,12.41,z,178,.78,26)
 }
 rod('cbd1d7',[39,-1,-83],[39,34,-83],4.6,3.116,16);
 rod(iron,[39,27,-83],[39,31,-83],3.64,8.52,16);
 rod('305267',[39,31,-83],[39,35,-83],8.52,9.33,16);
 rod(whitePaint,[39,35,-83],[39,36,-83],9.64,9.64,16);
 rod(iron,[39,36,-83],[39,44,-83],.246);
 ball(red,39,44,-83,.462)
}
function airliner(){
 rod('f1f3f6',[-13,3.28,0],[12,3.28,0],2.08,2.08,24);
 rod('f1f3f6',[-19,4.32,0],[-13,3.28,0],.55,2.08,24);
 ball('f1f3f6',12,3.28,0,4.14,2.08,2.08,20,12);
 ball(ink,14.07,4.16,0,1.567,.579,1.611,16,8);
 for(let s of [-1,1]){
  const z=t=>t*s;
  for(let i=-12;i<=11;i++)ball(ink,i,3.751,z(2.032),.257,.328,.085,6,5);
  box('e9ad19',0,3.09,z(2.084),24.38,.223,.029);
  const blade=(x,y,w,l)=>quad('ced5da',[x,y,0],[x+w,y,0],[x+w-9,y+1.6,z(l)],[x+w-11.31,y+1.6,z(l)]);
  blade(-4,2.48,7.44,17.33);
  quad('19519c',[-8.1,4.05,z(17)],[-5.89,4.05,z(17)],[-7.36,6.11,z(17.25)],[-7.84,6.11,z(17.25)]);
  quad('bbc9cf',[-18,4,0],[-13,4,0],[-18,4.623,z(7)],[-20,4.623,z(7)]);
  rod('244c8a',[-4,1.62,z(6.51)],[.21,1.62,z(6.51)],.99,1.32,18);
  rod(ink,[.21,1.62,z(6.51)],[.25,1.62,z(6.51)],1.08,1.08,18);
  for(let x of [-3.6,10]){
   rod(iron,[x,.04,z(1.13)],[x,2.5,z(1.13)],.171);
   rod('1a2129',[x,.033,z(1.11)],[x,.033,z(1.731)],.494,.494,12)
  }
 }
 quad('194c96',[-18,4,0],[-11,4,0],[-17,11,0],[-19.48,11,0]);
 ball('fad025',-16.97,8,0,1.28,1.28,.173)
}
function takeoff(){
 const t=phase==='done'?1:clamp(phaseTime/8),lift=clamp((t-.34)/.66);
 const x=stops[1]-38+174*t*t,y=42*lift*lift;
 draw(sights.airport,stops[1]);draw(sights.jet,x,y,-55,0,true,.231*clamp((t-.29)*5));
 camera([x+28-54*t,5.51+y*.66,-9],[x+2,4+y,-55],innerWidth<innerHeight?65:39);
 render([x,y,-55],[x,0,-55],0,false,weather)
}
