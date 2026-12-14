// Regional scenery, built once per journey and instanced along the line.
let sights={};
function sakura(x,z,h=6){
 const bark='563c39';
 rod(bark,[x,-.76,z],[x+.28,h*.57,z],.325,.161);
 for(let i=0;i<6;i++){
  const a=i*PI/3,r=i===5?.12:h*.306,dx=cos(a)*r,dz=sin(a)*r;
  let y=h*(.59+.25*rand()+(i===5?.17:0));
  rod(bark,[x+.13,h*.29,z],[x+dx,y,z+dz],.136,.055,5);
  oval(snow(pick(['ed8caa','feadbf','ffbccf','e87f9d'])),x+dx,y,z+dz,h*.213,h*.136,h*.201,8,5);
  for(let t of [a,a+PI/2])frond(6,x+dx,y-h*.271,z+dz,h*.819,h*.612,t)
 }
}
function pagoda(){
 const beam='ae3221',tile=snow('344452');
 box('868889',0,.66,0,10,2.4,10,.89);
 for(let i=0;i<5;i++){
  let h=2+i*3.35,r=5.81-i*.45;
  box(beam,0,h+1.34,0,r*1.14,3.54,r*1.14);
  for(let s of [-1,1]){
   for(let j of [-2,-1,0,1,2]){
    let v=j*r*.19;
    box(ivory,v,h+1.4,r*.58*s,r*.149,1.52,.146);
    box(ivory,r*.58*s,h+1.4,v,.146,1.52,r*.149);
    for(let k of [-1,1])box(beam,v+k*.21,h+1.4,r*.6*s,.065,1.52,.06)
   }
   for(let q of [-1,1]){
    let P=(u,d)=>[s*u,h+2.42+1.44*(1-d/r)+.938*(u/r)**4,q*d];
    for(let j=0;j<7;j++){
     let a=j*r/7,b=(j+1)*r/7,A=P(a,r),B=P(b,r),top=P(0,0);
     tri(tile,A,B,top);tri(tile,[A[2],A[1],A[0]],[B[2],B[1],B[0]],top);
     rod('545a5d',A,top,.048,.045,4);
     rod(beam,A,B,.124);rod(beam,[A[2],A[1],A[0]],[B[2],B[1],B[0]],.124)
    }
    rod(gold,P(r,r),P(0,0),.071)
   }
  }
  box('ea5c32',0,h+.164,0,r*1.46,.263,r*1.46)
 }
 rod(slate,[0,18,0],[0,24.83,0],.37,.092);
 for(let i=0;i<7;i++)rod(gold,[0,20+i*.46,0],[0,20.18+i*.46,0],.84-i*.068);
 ball(gold,0,24.7,0,.26)
}
function gate(){
 for(let s of [-1,1]){
  rod('d73920',[s*3,-.74,0],[s*2.7,7,0],.46,.353);
  rod('302f36',[s*3,-.77,0],[s*2.94,1.35,0],.48,.46);
  box('ff5822',s*2.72,6.99,0,1.22,.362,1.15);
  rod('29282c',[s*4,7.77,0],[s*5.87,8.16,0],.29,.29,5)
 }
 box('e2381b',0,7.38,0,11.02,.52,.73);
 box('312c2e',0,7.73,0,8.41,.4,.896);
 box('e23f21',0,5.757,0,8.634,.49,.539);
 box(gold,0,6.33,0,1.18,1.77,.33);box(ink,0,6.33,.207,.995,1.53,.168)
}
function tokyoTower(){
 for(let s of [-1,1])for(let t of [-1,1]){
  let node=(i,j=s)=>[j*(.43+6.84*(1-i/12)**2),i*3.03,t*(.43+6.84*(1-i/12)**2)];
  for(let i=0;i<12;i++){
   let c=[1,2,6,9,10].includes(i)?whitePaint:'e64625',a=node(i),b=node(i+1),f=node(i,-s);
   rod(c,a,b,.297,.21,5);
   rod(c,b,f,.097,.097,4);rod(c,[b[2],b[1],b[0]],[f[2],f[1],f[0]],.095,.095,4)
  }
 }
 for(let [y,w] of [[15,8.87],[28,4.23]]){
  box('ef5833',0,y,0,w,2.63,w,.85);box('f9f8ed',0,y+.61,0,w+.12,1.523,w+.12);
  box('475f72',0,y+.68,0,w+.22,.86,w+.22)
 }
 for(let i=0;i<6;i++)rod(i%2?whitePaint:'fc522e',[0,36+i*1.82,0],[0,36+(i+1)*1.82,0],.43-i*.056,.39-i*.054)
}
const whitePaint='fdf9f1';
function fuji(){
 // Concentric ridges with an irregular snowline and exposed rock channels.
 let last;
 for(let j=0;j<8;j++){
  const row=[];
  for(let i=0;i<=128;i++){
   let a=i*PI/64,t=sin(23*a)+.63*sin(43*a)-sin(7*a),erode=sin(31*a)*sin(45*a)*.071;
   let y=[-7,10+t*3,23+3*t,37+2*t,51+4*t+12*erode,56+t*4,67+2*t,73+t*.62][j];
   let r=10.4+122*(max(0,1-y/74))**1.49+(j<7?3*t+10*erode:0);
   row.push([cos(a)*r,y,sin(a)*r*.77])
  }
  if(j)for(let k=0;k<128;k++){
   let c=j>=6?pick(['eaf6ff','f9fbff','c8dbed']):j===5?(k%3?'e0eaf2':'8594b0'):j===4?'54658a':j===3?'506787':j===2?'465f74':'445e57';
   quad(c,last[k],last[k+1],row[k+1],row[k])
  }
  last=row
 }
 cap('edf7ff',last);
 for(let j=0;j<usedFloats;j+=11)geom[j+9]=-1.3
}
function jpBlock(x,z,h){
 let tint=pick(['bac9d0','edf0e7','a9b5b8','d3c7b9','a4b2bb']);
 box(tint,x,h/2-.45,z,8.15,h,7.62);
 for(let i=1.86;i<h-1;i+=2.63){
  for(let s of [-1,1]){
   box('456780',x,i,z+s*3.82,7.45,1.26,.121);
   box('53758b',x+s*4.08,i,z,.121,1.26,6.59)
  }
 }
 box('8c999d',x,h-.15,z,4.74,1.38,3)
}
function machiya(x,z){
 let h=4.525;
 box('e8dfc7',x,1.83,z,7,5,5);
 for(let k of [2.209,h]){
  box('343e49',x,k,z,8.58,1.41,6.49,.62);
  for(let s of [-1,1]){
   box('505761',x,k-.624,z+s*3.22,8.643,.221,.265);
   box('5d423a',x+s*3.482,1.72,z,.27,4.46,5.087);
   box('bea381',x+s*3.629,1.39,z,.041,1.55,3.9);
   for(let a=-2;a<=2;a++)box('694335',x+a*1.282,k-1.383,z+s*2.52,1.007,1.078,.09)
  }
 }
}
function cypress(x,z,h=8){
 rod('534029',[x,-.74,z],[x,h*.46,z],.207);
 oval('244936',x,h*.468,z,h*.073,h*.45,h*.071,7,6);
 for(let t of [x,x+PI/2])frond(7,x,-.736,z,h*.286,h*1.12,t)
}
function tuscan(x,z){
 let tone=pick(['e59657','ffd096','f0bb81','e8ab77']);
 box(tone,x,2.69,z,10.6,6.63,7.79);
 box(snow('ac4734'),x,6.88,z,11.7,2.12,8.805,.52);
 for(let s of [-1,1])for(let k of [0,1]){
  for(let j of [-1,0,1])box('2a5849',x+s*5.344,k*2.944+1.35,z+j*2,.115,1.608,1.009);
  for(let j of [-2,-1,0,1,2])box('31594f',x+2.144*j,k*2.944+1.35,z+s*3.951,.86,1.618,.115)
 }
 box(tone,x-3,6.93,z+1,3.14,5.711,3);
 box(snow('9f3922'),x-3,10.033,z+1,3.862,1.628,3.803,.35)
}
function duomo(){
 box('ffe7c0',0,5,0,16.3,12,23.2);
 for(let j=0;j<5;j++)box('c3b598',0,1+j*2.3,0,16.49,.348,23.6);
 rod('ffd9ac',[0,8,0],[0,15,0],8.83,8.83,8);
 for(let j=0;j<4;j++){
  let r=[9.4,8.98,7.21,4.58,1.67],y=[14,17,20.4,23.12,25.6];
  rod('bf4f34',[0,y[j],0],[0,y[j+1],0],r[j],r[j+1],8);
  for(let i=0;i<8;i++){
   let p=k=>[(r[k]+.145)*sin(i*PI/4),y[k],(r[k]+.145)*cos(i*PI/4)];
   rod(ivory,p(j),p(j+1),.213)
  }
 }
 rod(ivory,[0,25.41,0],[0,28.59,0],1.759,1.332);
 rod('a86938',[0,28.59,0],[0,30.82,0],1.45,.07);
 ball(gold,0,31.12,0,.425);
 box(ivory,12,12,2,5.2,25,5.2);
 for(let i=0;i<6;i++){
  box('638274',12,4*i+1,2,5.62,.76,5.61);
  for(let s of [-1,1])windowArch(12+s*1.03,i*4+2.72,4.611,.83,1.796)
 }
}
function colosseum(){
 for(let j=0;j<36;j++){
  let angle=j*PI/18;
  for(let level=0;level<(j>12&&j<24?2:3);level++){
   function v(t,h,a=16){return [cos(angle+t)*a,h+level*4.063,sin(angle+t)*a*.79]}
   let c=level===2?'d4aa79':'e7bf8f';
   quad(c,v(-.088,-.7),v(-.088,4.16),v(.088,4.16),v(.088,-.7));
   quad('704538',v(-.053,0,16.11),v(.053,0,16.11),v(.053,2.161,16.11),v(-.053,2.161,16.11));
   for(let k=0;k<8;k++){
    let p=t=>v(.053*cos(t*PI/8),2.16+.94*sin(t*PI/8),16.11);
    tri('744b3f',v(0,2.12,16.11),p(k),p(k+1))
   }
   rod('f1d0a1',v(-.083,0,16.02),v(-.083,3.77,16.02),.192,.192,6);
   rod('ba906e',v(-.09,3.84,16.12),v(.09,3.84,16.12),.244,.244,5)
  }
 }
}
function regionalBuild(){
 sights={};
 if(route===2){
  sights.fuji=mesh(fuji);sights.pagoda=mesh(pagoda);sights.tower=mesh(tokyoTower);
  sights.sakura=mesh(()=>sakura(0,0,6.81));sights.gate=mesh(gate)
 }
 if(route===3){
  sights.church=mesh(duomo);sights.rome=mesh(colosseum);
  sights.villa=mesh(()=>{tuscan(0,0);for(let x of [-10,-7,7,10])cypress(x,-2,7+rand()*3)})
 }
 if(route===4)zooBuild()
}

function specialTerrain(x,z){
 const town=stops.some(st=>x>st-170&&x<st+126);
 if(route===2){
  for(let s of [-1,1]){
   if(town){
    for(let i=0;i<2;i++)jpBlock(x-5+10*i,z+s*(42+rand()*18),8+rand()*27);
    if(abs(x)>103&&!stops.some(st=>abs(x-st)<75))machiya(x,z+19*s)
   }else{
    // Raised banks and young rice plants in the irrigated fields.
    box(weather===2?'cee4f2':'6096a2',x,-.486,z+s*37,19.5,.105,47);
    for(let i=0;i<11;i++){
     let Z=z+s*(15.5+i*4.12);
     box(snow(i%5?'90ac47':'749134'),x,-.394,Z,19.259,.18,i%5?.44:1.021);
     box('c8e4df',x+rand()*9,-.424,Z+s*1.019,rand()*8,.018,.19)
    }
    box('91a341',x+9.784,-.377,z+s*37,.556,.35,46.94);
    if(s>0&&x>260&&x<1300){
     ball('567860',x,-9,153,26,12+rand()*11,26,11,7);
     if(x%80===0)machiya(x,z+63)
    }else{
     if(x%80===0)machiya(x,z+s*46);
     ball('56865c',x,-8,z+s*102,36,19+rand()*14,36,12,7)
    }
   }
   if((x%60===0||town)&&!(s>0&&x>350&&x<1100)&&!stops.some(q=>abs(q-x)<41))sakura(x,z+13*s,5.4+rand()*1.7)
   else if(x%60===20&&!(s>0&&x>560&&x<1180))for(let j of [-3,2,6])woodland(x+j,z+s*(21+rand()*8),7+rand()*4,true)
  }
  return
 }
 if(route===3){
  for(let s of [-1,1]){
   if(town){
    if(s>0||!stops.some(st=>abs(x-st+61)<26))for(let i=0;i<2;i++)tuscan(x-6+i*12,z+s*(47+rand()*12))
   }else{
    ball(snow('88994e'),x,-8,z+81*s,36,13+rand()*11,27,13,7);
    for(let i=0;i<7;i++){
     let Z=z+s*(17+i*3.721);
     box(snow(i%2?'628339':'6e9337'),x,.301,Z,19.38,.889,1.15,.793);
     for(let j of [-9,-3,3,9])box('735136',x+j,.23,Z,.115,1.777,.124)
    }
   }
   for(let j of [-6,3])if(!stops.some(q=>abs(x-q)<187))cypress(x+j,z+s*(s>0?10:14),6+rand()*4)
  }
  return
 }
 if(route===4){
  for(let s of [-1,1]){
   for(let j=0;j<13;j++){
    let t=x+rand()*20-10;
    woodland(t,z+s*((town?23:13)+rand()*42),5+rand()*11,rand()<.84)
   }
   if(x%80===0&&!stops.some(q=>abs(q-x)<60))house(x,z+21*s,4.417,7);
   ball('507d5b',x,-5,z+82*s,33,12+rand()*19,32,14,7)
  }
 }
}
function regionalDraw(p){
 function at(m,x,offset,angle=0,y=0){
  if(abs(p-x)<270)draw(m,x,y,bend(x)+offset,angle,abs(p-x)<56)
 }
 if(route===2){
  if(p<1620)draw(sights.fuji,1035,0,151,0,false);
  at(sights.tower,-106,-54);
  for(let x of [-62,777,1872,2928,3740,4530,4930,5620,6170,6450])at(sights.pagoda,x,x<0?-18:-26,-.32,x===2928?-3:0);
  for(let x of [153,689,1200,2740,3456,4310,4760,5666,6150])at(sights.gate,x,-16,.935);
  for(let x of [439,2995,4050])at(sights.gate,x,-19,1.02,-2.61);
  for(let st of stops)for(let x of [-29,-22,-9,4,13,22])at(sights.sakura,st+x,-13.75,.52*x)
 }else if(route===3){
  at(sights.church,2143,-35,1.688);at(sights.rome,4521,-34,1.2);
  for(let x of [-39,318,797,1020,1244,1792,2510,2800,3333,3555,3744,4270]){
   at(sights.villa,x,-26,.521);
  }
  at(sights.villa,-89,-23,-.58)
 }else{
  countryside(p,time,blast);
  if(route===4&&p>4300)draw(sights.bus,4556,.875,-13)
 }
}

function regionalStation(i){
 if(route===3){
  const stone=['e0cba6','da9765','d9c6a9'][i];
  box(stone,0,4.23,-15,66,9.81,7);
  for(let n=-30;n<=30;n+=6){
   box('f1dcb6',n,5.6,-11.54,5.66,11.6,1);
   windowArch(n,4.65,-10.97,3.98,5.5);
   for(let side of [-1,1]){
    let x=n+side*2.47;
    rod('ecd1a3',[x,-.32,-10.887],[x,10.36,-10.887],.431,.334,9);
    box(ivory,x,10.14,-10.82,1,.414,1.14);
    box('f7e3be',x,1.05,-10.82,1.106,1.846,1.33)
   }
  }
  for(let [y,w,h] of [[10.56,68,.76],[11.52,66,1.385],[12.35,67,.331]])box('f7e4c3',0,y,-12.49,w,h,4.76);
  box(stone,0,13.69,-13.21,23,3.485,7.37);
  sign(i+3,0,13.51,-9.491,20.56,2.526);
  for(let x of [-14,14]){
   box(stone,x,13.388,-12.74,4.279,5.719,6.697);
   box('ffe3b4',x,16.3,-12.74,5,.493,7.18);
   clockFace(x,13.879,-9.363,1.463);
   flag(x,16.523,-12,1.25)
  }
  box('984731',0,10.23,-16.135,66.114,3.177,6.225,.832)
 }else if(route===2){
  // Brick bays and domed towers at Tokyo, elevated glazed halls further west.
  if(i===0){
   box('b85036',0,5.401,-15.86,72,12.41,7.749);
   for(let k=-34;k<=34;k+=4){
    for(let y of [2.91,7.772])windowArch(k,y,-11.933,1.592,2.349);
    box('f2dcb2',k+1.846,5.91,-11.866,.412,11.953,.446)
   }
   for(let h of [1,5.33,10.762])box('ecdabd',0,h,-11.789,72,.577,.519);
   box('31495b',0,12.442,-15.56,73,3.008,9.007,.922);
   for(let x of [-24,18]){
    rod('bc5c42',[x,0,-13.26],[x,14.028,-13.26],5.447,5.447,8);
    rod('f1ded3',[x,13,-13.26],[x,14.13,-13.26],5.892,5.892,8);
    ball('374b56',x,14.059,-13.26,5.655,5.029,5.655,12,8);
    rod(gold,[x,18.75,-13.26],[x,20.847,-13.26],.159);
    clockFace(x,10.348,-7.779,1.744)
   }
  }else{
   box('486d86',0,6.387,-14.5,84,14.5,7.47);
   for(let x=-42;x<=42;x+=2.32)box('bcc7d0',x,6.64,-10.706,.181,13.264,.348);
   for(let y of [0,5,10,13])box('efeee1',0,y,-10.83,86,1.116,1.473)
  }
  box(whitePaint,-5,7.38,-8.69,18.9,3.202,.403);
  sign(i+3,-5,7.48,-8.47,18.6,2.28);box('254e88',-5,6.121,-8.42,18.66,.319,.208);
  flag(-6,13.815,-12,1.63)
 }else{
  box('bd4435',0,3,-15,38,7.4,8.5);
  box('413c39',0,8,-15,41,3.84,10.58,.44);
  for(let x=-17;x<18;x+=3.4)windowArch(x,3.85,-10.57,1.62,2.417);
  for(let x of [-18.8,18.8])box(ivory,x,3,-10.56,.357,7.32,.56);
  box(ivory,0,6.44,-9.94,15.72,1.747,.562);
  sign(i+3,0,6.44,-9.621,14.994,1.446);flag(-7,9.1,-13,1.54)
 }
}

