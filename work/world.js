const routes=[
 {name:'Sweden',code:'SE',train:'X 2000',unit:'SJ X 2000 · 2008',key:'X2000',max:200,via:16,dist:[0,2600,6500],stations:['Stockholm','Skövde','Göteborg'],title:['CENTRALSTATION','SKÖVDE C','GÖTEBORG C']},
 {name:'France',code:'FR',train:'TGV',unit:'TGV inOui · 4704',key:'TGV',max:300,via:14,dist:[0,2600,6500],stations:['Paris','Le Mans','Nantes'],title:['MONTPARNASSE','LE MANS','NANTES']},
 {name:'Japan',code:'JP',train:'Shinkansen',unit:'Shinkansen · N700S',key:'N700S',max:285,via:14,dist:[0,2600,6500],stations:['Tokyo','Nagoya','Shin-Osaka'],title:['東京   TOKYO','名古屋   NAGOYA','新大阪   SHIN-OSAKA'],fleet:[28.1,25,6,[13.857,26.67],[1.328,23.672]]},
 {name:'Italy',code:'IT',train:'Frecciarossa',unit:'Frecciarossa 1000',key:'ETR1000',max:300,via:8,stations:['Milan','Florence','Rome'],title:['MILANO CENTRALE','FIRENZE S.M.N.','ROMA TERMINI'],fleet:[25.9,24.653,6,[24.25],[1.721,22.932]]},
 {name:'Sweden',code:'SE',train:'Mälartåg',unit:'Mälartåg · ER1',key:'ER1',max:200,via:8,stations:['Stockholm','Nyköping','Kolmården'],title:['CENTRALSTATION','NYKÖPING C','KOLMÅRDEN'],fleet:[26.5,26,2,[7.51,21.189],[5.193,20.689]]},
 {name:'Sweden',code:'SE',train:'Blå linjen',unit:'Tunnelbana · C30',key:'C30',max:80,stations:['Akalla','Näckrosen','Solna centrum','Västra skogen','Fridhemsplan','T-Centralen'],dist:[0,690,1150,1630,2200,2740],fleet:[18.3,17.4,2,[4.34,9.94,15.54],[3.1,8.7,14.3]]},
 {name:'Sweden',code:'SE',train:'Arlanda Express',unit:'Arlanda Express · X3',key:'X3',max:200,stations:['Stockholm','Arlanda'],dist:[0,2770],fleet:[23.5,22,2,[5.6,21.5],[1.98,20.02]]},
 {name:'Singapore',code:'SG',train:'Sentosa Express',unit:'Sentosa Express · Monorail',key:'Sentosa',max:60,stations:['VivoCity','Resorts World','Imbiah','Beach'],dist:[0,640,1020,1450],fleet:[13.2,0,0,[4.25,10.64],[]]},
 {name:'USA',code:'US',train:'Durango Steam',unit:'Durango & Silverton · 482',key:'Steam',max:80,via:3,stations:['Durango','Rockwood','Silverton'],dist:[0,1230,2710],fleet:[17.8,15.6,4,[],[1.12,14.48]]}
];
const swedish=()=>routes[route].code==='SE';
const classicStops=[0,2200,4580];
let stops=classicStops;
const lastStop=()=>stops.length-1, crowd=()=>route===5?18:6;
const enclosedAt=x=>route===14?x>channel[0]&&x<channel[1]:route===5?x>=150:route<5&&x>1420&&x<1680;
function legProgress(){
 const leg=max(0,stop-1);
 return (leg+clamp((pos-stops[leg])/(stops[leg+1]-stops[leg])))/lastStop()
}
let route=0,weather=0,train,car,door,sections,stations,platform,platformSigns,people,cloud,balloon,fields,boat;
const iron='354759',slate='415570',ivory='fff1cc',ink='19314f',red='d84a39',pine='217764',gold='ffbe34',wood='985236';
const ground=()=>weather===2?'eaf6ff':'779e52', snow=c=>weather===2?'f5fbff':c;
const longBends=[[1980,2350,12],[2720,3420,-41],[3440,4190,46],[4200,4990,-38],[5530,6250,36]];
function bend(x){
 if(route>=14)return frenchBend(x);
 if(route>=12)return wildBend(x);
 if(route>=9)return funBend(x);
 if(route>=5){
  const distances=routes[route].dist;
  for(let i=1;i<distances.length;i++){
   let start=distances[i-1]+54,end=distances[i]-(route===5?143:route===7?84:219);
   if(x>start&&x<end)return (i%2?1:-1)*min(route===5?9:route===6?55:route===7?17:47,(end-start)*.051)*sin(PI*(x-start)/(end-start))**2;
  }
  return 0
 }
 if(route<3&&x>=1980){
  // Leave straight track for the new platforms and cable bridge.
  for(const [a,b,r] of longBends)if(x>a&&x<b)return (route===1?-1:1)*r*sin(PI*(x-a)/(b-a))**2;
  return 0
 }
 let segments=route===2?[[120,660,-20],[700,1380,23],[1710,1960,-9],[2320,2880,-32],[2920,3550,16],[3590,4330,31]]:route===3?[[110,620,19],[640,1380,-41],[1710,1960,11],[2340,3070,37],[3120,3610,-29],[3640,4320,27]]:route===4?[[130,720,-29],[750,1390,43],[1720,1960,-8],[2310,3040,44],[3050,3630,-29],[3650,4330,-38]]:route?[[85,470,21],[490,1170,-48],[1180,1410,8],[1700,1980,12],[2330,3100,-50],[3110,3670,25],[3740,4360,-42]]:[[65,710,42],[720,1390,-59],[1690,1980,14],[2310,2650,22],[2680,3230,-46],[3270,3810,39],[3820,4360,-33]];
 for(let [a,b,r] of segments)if(x>a&&x<b)return r*sin(PI*(x-a)/(b-a))**2;
 return 0
}
function slope(x){return Math.atan((bend(x+1)-bend(x-1))*.5)}
function labels(){
 ctx.clearRect(0,0,2048,2048);
 routes[route].stations.forEach((v,i)=>{
 printSign(i,v,'white','#173756','bold 100px Arial');
 if(route<5)printSign(i+3,routes[route].title[i],'#253a49','','bold 104px Arial')
 });
 if(route===4){printSign(6,'KOLMÅRDEN','#fffde4','#1d7147','900 92px Segoe UI');printSign(7,'ZOO  •  KOLMÅRDEN','#ffdb62','#10292e','bold 83px Segoe UI')}
 if(route>=14)frenchLabels();
 if(route===13){
  printSign(6,'KENYA RAILWAYS','#9b271c','#f3f1e7','bold 103px Arial');
  printSign(7,'MADARAKA','#fff8e4','#75271b','bold 105px Arial');
  saloon()
 }
 if(route>=9){canopy();updateLabels();return}
 if(route>=5)specialLabels();
 saloon();canopy();updateLabels()
}
function flag(x,y,z,size=1){
 rod(iron,[x,y,z],[x,y+3.45*size,z],.05);
 ball(gold,x,y+3.46*size,z,.12);
 y+=2.63*size;
 function stripe(c,u,v,w,h,d=0){box(c,x+(u+w/2)*size,y+v*size,z+d,w*size,h*size,.036)}
 if(route===2){stripe('fcfaf6',0,0,2.24,1.4);rod('d62246',[x+1.12*size,y,z-.042],[x+1.12*size,y,z+.042],.411*size,.411*size,24)}
 else if(!swedish()){[route===3?'169457':'2046a1','ffffff','ef3646'].forEach((c,i)=>stripe(c,i*.72,0,.725,1.39))}
 else{stripe('0073ba',0,0,2.24,1.4);stripe('ffcf18',.66,0,.285,1.41,.03);stripe('ffcf18',0,0,2.25,.274,.035)}
}
function clockFace(x,y,z,r){
 for(let [d,c,R] of [[0,iron,1.14],[.08,'e0ad4a',1.06],[.16,'fff5d5',.95]])rod(c,[x,y,z+d],[x,y,z+d+.085],r*R,r*R,32);
 for(let i=0;i<12;i++){
 let a=i*PI/6;
 rod(ink,[x+r*.73*sin(a),y+r*.73*cos(a),z+.261],[x+r*.85*sin(a),y+r*.85*cos(a),z+.261],.037)
 }
 for(let a of [-1.04,.7])rod(ink,[x,y,z+.28],[x+.61*r*sin(a),y+.61*r*cos(a),z+.28],.059)
}
function windowArch(x,y,z,w,h){
 box(ivory,x,y,z,w+.33,h,.23);box('305274',x,y,z+.12,w,h,.14);
 for(let [r,c,d] of [[w*.5+.17,ivory,.011],[w*.5,'305274',.146]]){
 for(let i=0;i<12;i++){
 let p=t=>[x+r*cos(t*PI/12),y+h/2+r*sin(t*PI/12),z+.05+d];
 tri(c,[x,y+h/2,z+.05+d],p(i),p(i+1))
 }}
 box(ivory,x,y+.31,z+.215,.10,h+.6,.08);box(ivory,x,y+h/2,z+.227,w,.1,.06)
}
function terminal(i){
 const tint=route===3?'e2bd91':route===2?'bf6249':!swedish()?'edd9b7':['ffd386','e88853','ffb161'][i],roof=snow(route?slate:'436574');
 const z=-11;
 if(route===2||route===3||route===4&&i>0)regionalStation(i);else{
 box(tint,0,3.81,z-3,53,8.52,6);
 box(roof,0,9.21,z-3,54,2.62,7,.82);
 for(let x=-24;x<=24;x+=3){
 if(abs(x)<9)continue;
 windowArch(x,4.95,z,1.42,2.67);
 box(ivory,x,2.74,z,2.14,.31,.52);
 box(ivory,x+1.5,4,z,.39,8,.27);
 box(ivory,x,8.1,z,3.35,.46,.88);
 box(roof,x,9.47,z-.2,1.6,1.45,1.45);
 box('84bacc',x,9.5,z+.55,.84,.83,.08)
 }
 box(tint,0,5,z-2.27,16.9,10.38,7);
 for(let x=-6;x<=6;x+=3){
 windowArch(x,4.05,z+1.26,1.98,4.83);
 for(let s of [-1,1]){
 box(ivory,x+s*1.38,4.76,z+1.45,.29,7.23,.5);
 box(ivory,x+s*1.38,7.83,z+1.47,.53,.45,.6)}
 }
 for(let y of [1,8.29,10.19])box(ivory,0,y,z+1.25,17.74,.44,.95);
 box(roof,0,11.67,z-2.1,18.3,2.77,8.16,.74);
 box(ivory,0,9.25,z+1.48,15,1.5,.27);
 sign(i+3,0,9.24,z+1.64,13.55,1.18);
 box(tint,0,11.62,z+.51,4.25,2.45,2.81);
 tri(tint,[-2.13,12.77,z+1.92],[2.13,12.77,z+1.92],[0,14.23,z+1.92]);
 for(let s of [-1,1]){
 rod(roof,[0,14.38,z+2],[s*2.52,12.7,z+2],.22);
 flag(s*7,12.45,z-1,1.3);
 box(ivory,s*8,5.23,z+1.46,.75,9.79,.76)
 }
 clockFace(0,11.98,z+2,1.27);
 }
 box('bbb9a9',-6,.16,-6.42,89,1.35,8.91);
 box('fff4cc',-6,.85,-2.29,89,.06,.52);
 for(let x of [-39,-20,8.4,22]){
  for(let s of [-1,1])box(slate,x+s*2.73,2.24,-3,.114,3.37,.11);
  box(ink,x,3.64,-3,6.43,1.27,.25);sign(i,x,3.64,-2.86,6.39,1.19)
 }
 for(let x of [-33,-25,-14,-7,11,18,28]){
 rod(iron,[x,.87,-3.68],[x,5.59,-3.68],.098);
 rod(iron,[x,5.46,-3.68],[x,5.46,-2.76],.099);
 box(iron,x,5.36,-2.93,.86,.14,.67);
 box('fff7c0',x,5.23,-2.93,.76,.14,.58)
 }
 for(let x of [-34,-25,19,29]){tree(x,-6.5,4.5,false);box('ae6645',x,1.2,-6.5,1.7,.86,1.7,1.25)}
}
const platformLength=214, platformEnd=2.5;
function approachSigns(i){
 // Overhead name boards face the oncoming cab, clear of the door area.
 for(const x of [-192,-102,-51]){
  for(const z of [3.39,7.65])box(slate,x,2.38,z,.106,3.05,.106);
  box(ink,x,3.74,5.52,.17,1.08,4.87);
  box('f1f3ed',x,4.32,5.52,.27,.12,4.95);
  const u=x-.097;
  label(i,[u,4.23,3.12],[u,4.23,7.92],[u,3.25,7.92],[u,3.25,3.12])
 }
}
function boarding(){
 const center=platformEnd-platformLength/2;
 box('a49384',center,.04,5.05,platformLength,1.5,6.6);
 box('ede2c9',center,.82,5.05,platformLength,.11,6.6);
 box('fff4cc',center,.875,1.86,platformLength,.055,.22);
 // Paving joints, slatted benches, baggage and illuminated station clocks.
 for(let x=-210;x<=2;x+=3.5)box('beb5a4',x,.877,5.441,.022,.012,5.783);
 for(let z of [2.83,6.14,8.16])box('bfaf9b',center,.877,z,platformLength,.014,.026);
 for(let x of [-170,-120,-65,-43]){
  box(iron,x,2.52,7.92,.1,3.54,.12);
  box(iron,x,4.27,7.38,.093,.122,1.21);
  const start=usedFloats;clockFace(0,0,0,.616);
  for(let i=start;i<usedFloats;i+=11){
   const X=geom[i];geom[i]=x-geom[i+2];geom[i+2]=6.967+X;geom[i+1]+=3.711;
   const nx=geom[i+3];geom[i+3]=-geom[i+5];geom[i+5]=nx
  }
  box('80503a',x+2,1.129,7.19,1.731,.59,.79,.87);
  for(let j=0;j<7;j++){
   const k=x+1.26+j*.24;
   ball('367944',k,1.473,7.18,.268,.256,.281,6,4);
   ball(j%2?'ffc04b':'df4862',k,1.684,7.113,.108,.103,.117,6,4)
  }
 }
 for(let x=-206;x<=-46;x+=20){
  box(iron,x,3.16,7.88,.14,4.62,.14);
  box(slate,x,5.46,7.43,.34,.15,1.31);
  box('fff7bf',x,5.34,7.12,.32,.12,.65)
 }
 for(let x=-211;x<3;x+=1.1)box(gold,x,.89,2.4,.95,.029,.21);
 for(let x of [-201,-173,-140,-114,-81,-59,-31,-12]){
 for(let i=0;i<4;i++){
  box(wood,x,1.49,6.59+i*.192,2.91,.142,.169);
  box(wood,x,1.713+i*.148,7.16,2.91,.117,.13)
 }
 for(let t of [-1,1])box(slate,x+t*1.08,1.858,7.22,.084,.783,.075);
 if(x===-31||x===-114){
  box('166585',x+2.2,1.293,6.74,.61,.743,.389);
  for(let i=-1;i<=1;i++)box('0b4a66',x+2.2+.148*i,1.31,6.527,.043,.594,.056);
  for(let s of [-1,1]){
   box(iron,x+2.2+s*.191,1.808,6.849,.026,.419,.03);
   ball(iron,x+2.2+s*.211,.957,6.68,.083)
  }
  box(iron,x+2.2,2.035,6.849,.45,.069,.061)
 }
 for(let s of [-1,1])box(slate,x+s,1.36,6.94,.13,.97,.45)
 }
}
function tree(x,z,h,fir){woodland(x,z,h*1.3,fir)}
function house(x,z,h,w,city=false){
 let c=pick(!swedish()?['ffebb9','ffd5bc','f2cca2','ffe8cc']:city?['f6b765','ffda91','ee9770','f8ca83']:['b73f36','dc5035','f8bb4a','bb3729']);
 let roof=snow(route?slate:pick(['923d32','c95434','395567']));
 box(c,x,h/2-.23,z,w,h+.46,5.4);
 box(roof,x,h+.91,z,w+.51,1.97,6,.47);
 box(wood,x+w*.24,h+1.98,z,.59,1.65,.63);
 if(!city)for(let a of [-1,1]){
 let X=x+w*.5*a;
 for(let d of [-1.5,1.5]){
 box(ivory,X,h-1.6,z+d,.17,1.5,1.21);
 box('41779b',X+a*.1,h-1.6,z+d,.083,1.25,1)
 }
 box(ivory,X,1,z,.23,3.21,1.6);box(wood,X+a*.12,1,z,.09,2.96,1.36)
 }
 for(let i=0;i<min(5,Math.floor(h/2.5));i++)for(let a of [-.29,0,.29]){
 let y=h-1.42-i*2.45,s=z>0?-1:1;
 box(ivory,x+a*w,y,z+s*2.71,1.21,1.72,.15);
 box('467190',x+a*w,y,z+s*2.80,.96,1.42,.09);
 if(!city)box(ivory,x+a*w,y,z+s*2.86,.084,1.5,.07)
 }
}
function landmark(){
 if(swedish()){
 box('b45939',0,10,0,6.7,21,6.7,.88);
 for(let x of [-1.8,0,1.8])windowArch(x,17,3.19,1.07,2.75);
 box('347463',0,21,0,7.5,2,7.5,.62);box('4f887a',0,24,0,4.45,4.5,4.45,.84);
 box('377261',0,27,0,5.37,2,5.37,.48);
 rod('487864',[0,27.7,0],[0,31,0],1.29,.21);
 rod(gold,[0,30,0],[0,33,0],.106);
 for(let i of [-1,0,1])ball(gold,i*.61,32.27+.54*(i===0),0,.41)
 }else{
 const a=[0,9,16,30,37],b=[7.8,3.7,2.05,.81,.21];
 for(let i=0;i<4;i++){
 let y=a[i],Y=a[i+1],w=b[i],W=b[i+1];
 for(let s of [-1,1])for(let t of [-1,1]){
 rod('785145',[s*w,y,t*w],[s*W,Y,t*W],w*.21,W*.25,4);
 if(i>0)rod('9a6751',[s*w,y,t*w],[-s*W,Y,t*W],.25)
 }
 if(i<3)box('693e35',0,Y,0,2.75*W,1.27,2.75*W)
 }
 rod(iron,[0,37,0],[0,41,0],.19)
 }}
function track(water,solo=false){
 // Slice long beams so every adjacent rail, deck and wire shares its endpoints on a curve.
 function beam(c,y,z,h,w){
 for(let k=-10;k<10;k+=2)box(c,k+1,y,z,2,h,w)
 }
 if(water&&(route===2||route===3)){
 const shade=route===3?'b49a7d':'b1bec4';
 beam(shade,-.95,-2.62,.76,11.16);
 for(let z of [2.77,-8.01]){
  beam(shade,-.07,z,.826,.324);beam(route===3?'835331':'587380',.493,z,.136,.125);
  for(let i=-9;i<10;i+=2)box(slate,i,.364,z,.101,.347,.107)
 }
 box(shade,0,-3.81,-2.62,2.127,6.11,7.47);
 if(route===3){
  for(let s of [-1,1])for(let i=0;i<9;i++){
   let x=(i+.5)/9,h=4.2*(1-sqrt(1-(1-x)**2));
   box(shade,(i+.5)*s,-1.27-h/2,-2.62,1.04,h+.412,9.85)
  }
 }else box('9fa7a7',0,-1.535,-2.62,5.21,1.27,9,.631)
 }else if(water){
 beam(slate,-.89,0,.55,5.6);
 for(let s of [-1,1]){
 beam(iron,-.36,2.64*s,.55,.25);
 beam(red,.64,2.64*s,.17,.13);
 for(let j=-10;j<10;j+=2)box(red,j,.17,s*2.64,.1,.89,.1)
 }
 box('858e96',0,-2.62,0,2.2,3.4,4.5)
 }

 for(let center of solo?[0]:[0,-5.25]){
 for(let z of [center-.787,center+.787]){
 beam('53483e',-.13,z,.22,.11);
 beam('abb8bd',-.018,z,.084,.144);
 beam('4c4540',-.211,z,.046,.25)
 }
 for(let x=solo?-10:-9.5;x<10;x+=solo?.625:1)box(pick(['807871','928b81','aba397']),x,-.278,center,.32,.151,2.93);
 beam('88858a',-.455,center,.39,5.25)
 }
 if(route===12)for(let j=2;j<usedFloats;j+=11)geom[j]*=.635;
 if(water&&route!==2&&route!==3){
 beam(slate,-.89,-5.25,.55,5.6);beam('6d777e',-.36,-7.89,.55,.25);
 beam(iron,.64,-7.89,.1,.1);box('858e96',0,-2.62,-5.25,2.2,3.4,4.5)
 }
}
function chunk(x){
 if(route>=5)return excursionChunk(x);
 seed=(x+999)*12813+(route?977:8);
 let z=bend(x),water=route<3&&x>=5100&&x<=5480||spans.some(([a,b])=>x>=a&&x<=b);
 let terrain=mesh(()=>{
 if(water){
 if(route===3&&x>620){
  box('819843',x,-7.11,0,20,1.86,346);
  for(let s of [-1,1]){
   ball('8aa64d',x,-10,s*77+z,28,21+rand()*12,38,12,8);
   for(let j=0;j<4;j++)cypress(x-7+5*j,z+29*s,10)
  }
  return
 }
 if(route===2||route===4)for(let s of [-1,1]){
   if(route===2&&x<650&&s>0)continue;
   ball(route===4?'416749':'4f8766',x,-6,s*118+z,34,10+rand()*9,28,13,7);
   for(let j=-1;j<3;j++)woodland(x+5*j,z+s*107,12+rand()*10,route===4)
 }
 box(weather===2&&swedish()?'b0cbdd':weather===1||weather===3?'5592b2':'37bad5',x,-3.75,0,20,.17,350);
 for(let i=0;i<8;i++)box(weather===2&&swedish()?'eefbff':'6aa2b3',x+rand()*19-9.5,-3.645,rand()*130-65,rand()*3+.5,.03,.21)
 }else{
 box(x>1410&&x<1690?'665f57':ground(),x,-2.2,0,20,3.2,370);
 if(nearRoad(x))return;
 if((x<1400||x>1690)&&!stops.some(st=>x>st-207&&x<st+14))verge(x);
 if(reserveLookout(x))return;
 if(route>=2){if(x<1400||x>1700)specialTerrain(x,z);return}
 for(let s of [-1,1]){
 let town=stops.some(st=>x>st-215&&x<st+83);
 for(let j=0;j<3;j++){
 let X=x+rand()*20-10,Z=z+s*((s<0&&(farms.some(u=>abs(x-u)<67))?65:35)+rand()*56);
 if(town)house(X,Z,4+rand()*8,6+rand()*5,true);
 else ball(snow(pick(['487141','3e6844','637e46'])),X,-6,Z,19,7+rand()*11,19,13,9)
 }
 if(s<0&&(town||farms.some(u=>abs(x-u)<49)))continue;
 if(!town&&rand()>.51)house(x,z+19*s,5+rand()*3,7);
 for(let i=0;i<6;i++){
 let X=x+rand()*20-10,Z=z+s*(14+rand()*22),h=3+rand()*6,conifer=swedish()&&rand()>.38;
 if(abs(Z-z)>24||abs(Z-z)<15)tree(X,Z,h,conifer)
 }
 if(!(x>=1410&&x<=1690))for(let i=0;i<18;i++){
 let X=x+rand()*20-10,Z=z+s*(19+rand()*22);
 if(i<10&&!town)woodland(X,Z,6+rand()*10,route?rand()>.86:rand()>.23);
 let z0=bend(X)+s*(s===1?3.5:8.6);
 if(!town&&i<6)woodland(X,z0+s*(rand()*3+1),.6+rand()*1.35,false);
 }
 }
 }
 for(let s of [-1,1])ball(snow('6ab499'),x,-4,115*s,37,rand()*19+12,39,9,5);
 });
 let rails=mesh(()=>{
 track(water);
 if(x%40===0){
 for(let side of [-8.59,stops.some(st=>x>=st-210&&x<=st+4)?8.8:3.34]){
 box('576062',0,2.84,side,.14,7.44,.15);
 box('8c8d88',0,-.07,side,.41,1.08,.41);
 let dir=side<0?1:-1,z0=side<0?-5.25:0;
 if(side>6)box('536066',0,6.53,4.27,.125,.186,9.3);
 rod('494e50',[0,4.93,side],[0,6.16,z0],.044);
 rod('494e50',[0,6.36,side],[0,6.05,z0+.62*dir],.061);
 rod('343e41',[0,5.55,z0],[0,6.25,z0],.055);
 for(let y of [5.02,6.31])rod('182833',[0,y,side],[0,y+.105,side+dir*.36],.105,.105,6);
 }
 }
 for(let offset of [0,-5.25])for(let k=-10;k<10;k+=5){
 const sag=t=>6.13+.42*cos(PI*t/20);
 rod('383939',[k,5.54,offset],[k+5,5.54,offset],.023,.023,4);
 rod('383939',[k,sag(x+k),offset],[k+5,sag(x+k+5),offset],.02,.02,4);
 rod('383939',[k,sag(x+k),offset],[k,5.54,offset],.012,.012,4)
 }
 for(let j=0;j<usedFloats;j+=11){
 let t=x+geom[j],u=geom[j+2],a=slope(t);
 geom[j]=t-u*sin(a);geom[j+2]=bend(t)+u*cos(a)
 }
 });
 return {x,z,terrain,rails}
}
let builtScene=null;
function build(){
 const key=route+'-'+weather;
 if(builtScene===key)return;
 clean();labels();seed=375;rollingStock();
 if(route>=9){makeDriver();if(route>=14)buildFrance();else if(route>=12)buildWild();else buildFun();builtScene=key;return}
 buildRailway();buildDiscoveries();makeDriver();
 if(route>=5){buildExcursion();builtScene=key;return}
 platform=mesh(boarding);platformSigns=stops.map((_,i)=>mesh(()=>approachSigns(i)));
 stations=stops.map((_,i)=>mesh(()=>{terminal(i);for(let j=1;j<usedFloats;j+=11)geom[j]*=.79}));
 people=makeTravellers();
 sections=new Map();infrastructure();
 fields=mesh(()=>{
 for(let i of [-1,1]){
 for(let j=0;j<12;j++){
 let x=i*(22+j*6.6);house(x,-25,3+rand()*8,6.6,true)
 }
 }
 });
 let loc=mesh(landmark);
 fields.landmark=loc;
  boat=mesh(()=>{
 box('fbf4d5',0,-3.31,0,6.2,1.31,2,1.33);
 rod(wood,[0,-3,0],[0,5,0],.11);
 tri('fff4de',[0,5,0],[0,-2,0],[-3.63,-2,0]);tri('ff6542',[.28,4.01,0],[.28,-2,0],[2.64,-2,0])
 });
 farm();regionalBuild();if(route<3)buildCrossing();builtScene=key
}
function trimSections(mid){
 if(!sections)return;
 for(let [x,o] of sections)if(abs(x-mid)>300){
  for(let m of [o.terrain,o.rails]){disposeMesh(m);meshes.splice(meshes.indexOf(m),1)}
  sections.delete(x)
 }
}
function world(pos,time,menu){
 if(route>=14)return frenchWorld();
 if(route>=12)return wildWorld();
 if(route>=9)return funWorld();
 let mid=Math.round(pos/20)*20;
 trimSections(mid);
 for(let x=mid-260;x<=mid+260;x+=20){
 if(!sections.has(x))sections.set(x,chunk(x));
 if(inCab()&&x<pos-60)continue;
 const {terrain,rails}=sections.get(x);terrain.tileX=rails.tileX=x;
 draw(terrain,0,0,0,0,abs(x-pos)<63);
 draw(rails,0,0,0,0,abs(x-pos)<63)
 }
 drawRailway();drawDiscoveries();
 if(route>=5){drawExcursion();return}
 showSignals(pos);
 stops.forEach((st,i)=>{
 // Cull from the nearest platform edge, allowing the entire approach to fade in through haze.
 const distance=st-pos;
 if(!menu&&distance+platformEnd>=-420&&distance+platformEnd-platformLength<=420){
  const near=distance<platformLength+65&&distance>-65;
  draw(platform,st,0,0,0,near);draw(platformSigns[i],st,0,0,0,near)
 }
 if(abs(distance)<480){
 draw(stations[i],st-9,0,-8,0,abs(distance)<135);if(route<2||route===4&&i===0)draw(fields,st,0,-10);
 if(!i&&(route<2||route===4))draw(fields.landmark,st-68,0,-47)
 }});
 regionalDraw(pos);if(route<3)showCrossing(pos);
 for(let [a,b] of spans)for(let i=0;i<(route===2?2:5);i++){
 let x=a+21+(b-a)*.18*i;
 if(!(weather===2&&swedish())&&!(route===3&&x>620)&&abs(x-pos)<210)draw(boat,x,0,bend(x)+(i%2===0?-1:1)*(25+9*i)+sin(time*.17)*2,.41)
 }
}
