// The last leg runs from the station to the park by bus.
function zooBuild(){
 const sand='edc071',graphite='2e3b46';
 sights.bus=mesh(()=>{
  box('fab623',0,1.55,0,9.21,2.52,2.29);
  box('fff0cf',0,2.935,0,9.11,.26,2.27,.93);
  box('dcdfe3',-.85,3.126,0,4,.186,1.54);
  for(let s of [-1,1]){
   box('202b39',0,2.085,1.156*s,9.202,1.385,.062);
   for(let j=0;j<7;j++){
    box('376483',-3.928+1.285*j,2.086,1.193*s,1.162,1.104,.056)
   }
   for(let x of [-2.817,2.835]){
    rod('252428',[x,.501,.94*s],[x,.501,1.256*s],.556,.556,16);
    rod('adb4bf',[x,.501,1.25*s],[x,.501,1.286*s],.36,.36,16);
    rod(slate,[x,.501,1.281*s],[x,.501,1.322*s],.174)
   }
   for(let j of [3.586,4.105]){box('132b37',j,1.535,s*1.225,.502,2.2,.056);box('527591',j,1.66,s*1.264,.395,1.89,.038)}
   rod(iron,[4.409,2.768,1.125*s],[4.436,2.716,1.514*s],.042);
   box('202b39',4.453,2.497,1.514*s,.127,.477,.183);
   box('df521e',-4.635,.793,.899*s,.082,.566,.277);
   for(let j=0;j<6;j++)box('774123',-3.98,.713+j*.081,1.151*s,.938,.047,.028);
   for(let x of [-2.817,2.835])for(let i=0;i<8;i++)rod('74818b',[x+.244*cos(i*PI/4),.501+.244*sin(i*PI/4),1.284*s],[x+.244*cos(i*PI/4),.501+.244*sin(i*PI/4),1.312*s],.034);
   box(ivory,4.618,.812,.755*s,.066,.234,.53)
  }
  box('27384b',4.596,1.98,0,.074,1.677,2.31);
  box('477489',4.64,1.801,0,.04,1.146,2.103);
  for(let s of [-1,1])rod(iron,[4.676,1.26,s*.364],[4.676,2.14,s*.837],.024);
  box(ivory,4.708,.478,0,.045,.162,.71);
  box(graphite,4.598,.46,0,.18,.251,2.22);
  sign(7,-.022,.92,1.166,3.643,.517)
 });
 sights.park=mesh(()=>{
  box(ground(),0,-1.03,0,420,1.924,240);
  box('767a80',0,-.116,3,200,.22,6.1);
  for(let x=-80;x<90;x+=4)box('fff4cc',x,.01,4.7,1.87,.018,.112);
  box('dcc090',0,-.014,-4,8,.112,8.061);
  for(let j=-14;j<=14;j++){
   let x=j*3.1;
   if(abs(j)>1){
    rod('8d5937',[x,-.21,-.67],[x,1.264,-.67],.154);
    for(let y of [.327,.928])box('c78948',x+Math.sign(x)*1.55,y,-.67,3.21,.198,.153)
   }
  }
  for(let s of [-1,1]){
   for(let z of [-3.23,-1.6])rod('87532e',[s*3.7,0,z],[s*3.7,5.61,z],.361);
   box('9d653a',s*3.7,.404,-2.36,1.028,.914,2.68);
   box('794528',s*3.7,4.98,-2.35,.963,.544,2.36)
  }
  box('99613d',0,4.8,-2.18,9.455,1.481,1.3);
  box('245b40',0,5.782,-2.16,10.192,.608,2.271,.863);sign(6,0,4.787,-1.514,9.114,1.325);
  for(let j=0;j<126;j++)woodland(rand()*140-90,-19-rand()*33,7+rand()*12,rand()>.21);
  for(let j=0;j<9;j++)ball('5c8650',j*21-108,-9,-64,28,21+rand()*11,25,11,7);
  for(let j=0;j<62;j++)ball(pick(['498346','699237','42622e']),rand()*63-30,.274,-12-rand()*4,1.44,.95+rand()*1.04,1.84,7,5);
  for(let z of [-13,-12.2])rod(iron,[-56,7.61,z],[40,14.01,z],.088);
  for(let x of [-15,15]){
   let h=7.61+(x+56)/15;
   rod('656f73',[x,-.216,-12.51],[x,h,-12.51],.33,.16);
   box(iron,x,h,-12.51,.64,.442,2.37)
  }
 });
 sights.gondola=mesh(()=>{
  rod(iron,[0,-1.278,0],[0,0,0],.086);box('d72d21',0,-1.218,0,2.72,.31,1.956);
  box('2f474f',0,-1.904,0,2.392,1.212,1.771);box('e94b25',0,-2.929,0,2.699,.889,1.95,1.064);
  for(let i=-1;i<=1;i++)box('f19f25',i*1.116,-1.871,.897,.112,1.271,.08)
 });
 buildSafariAnimals()
}
function buildSafariAnimals(){
 for(let kind of ['giraffe','elephant'])sights[kind]=safariAnimal(kind,1)
}
function safariAnimal(kind,scale){
 const amberFur='f5ae3c',brown='994526';
 return mesh(()=>{
 if(kind==='giraffe'){
  for(let s of [-1,1])for(let q of [-1,1]){
   let x=.993*s,z=.449*q;
   rod(amberFur,[x,.176,z],[x*.87,2.632,z],.15,.237);
   rod('54322d',[x,.018,z],[x,.24,z],.171,.16);
   oval(amberFur,x*.94,1.103,z,.204,.21,.205);
   for(let y of [1.32,1.89])oval(brown,x*.91,y,z+q*.119,.156,.23,.123)
  }
  oval(amberFur,0,2.671,0,1.625,.91,.811,26,16);
  rod(amberFur,[1,2.8,0],[1.562,5.835,.24],.537,.317,10);
  // Spots follow the curvature of the flanks, including the far side.
  for(let s of [-1,1]){
   for(let row=-1;row<=1;row++)for(let j=0;j<6;j++){
    const u=-1.24+.463*j+(row?.164:0),v=row*.418+.045*sin(j*4);
    if((u/1.625)**2+(v/.91)**2>.79)continue;
    const surface=(dx,dy)=>[u+dx,2.671+v+dy,s*.826*sqrt(max(.001,1-((u+dx)/1.625)**2-((v+dy)/.91)**2))];
    for(let k=0;k<7;k++){
     const tip=i=>surface(.191*cos(i*2*PI/7+j),.174*sin(i*2*PI/7+j));
     tri(j%3?'a9501d':brown,surface(0,0),tip(k),tip(k+1))
    }
   }
   for(let i=0;i<6;i++)oval(brown,1.121+i*.086+(i%2?.103:-.123),3.493+i*.396,.062+i*.032+s*(.424-.031*i),.161,.163,.068);
   oval(ivory,1.824+s*.296,6.11,.754,.026)
  }
  for(let i=0;i<14;i++)rod(brown,[.594+.059*i,3.319+i*.179,.037+i*.014],[.346+.068*i,3.409+i*.179,.05+i*.014],.111,.036,6);
  rod('c88631',[-1.402,2.86,0],[-1.841,1.584,.17],.073,.036);
  oval(brown,-1.84,1.48,.17,.078,.237,.076);
  oval(amberFur,1.704,5.983,.215,.695,.597,.503);
  oval('ffdb93',1.983,5.78,.612,.542,.356,.428);
  for(let s of [-1,1]){
   rod(brown,[1.688+s*.24,6.253,.245],[1.688+s*.27,6.84,.245],.066);
   oval(brown,1.688+s*.27,6.868,.245,.103);
   oval(amberFur,1.72+s*.679,6.273,.274,.316,.171,.16);
   oval(ink,1.808+s*.303,6.077,.672,.092);
   oval(brown,2.023+s*.185,5.846,.985,.059)
  }
 }else{
  const grey='879194';
  for(let s of [-1,1])for(let q of [-1,1])rod(grey,[s*1.18,0,q*.788],[s*1.103,2.205,q*.76],.422,.573,10);
  rod(grey,[1.954,2.878,0],[2.537,.981,.29],.097,.047);
  oval('504851',2.527,.94,.299,.083,.237,.077);
  for(let s of [-1,1])for(let q of [-1,1]){
   oval(grey,s*1.18,.233,q*.788,.465,.306,.46);
   for(let i=-1;i<=1;i++)oval('d8c6b5',s*1.18+.188*i,.152,q*(1.223-.046*abs(i)),.094,.118,.043)
  }
  oval(grey,0,2.219,0,2.253,1.633,1.189,14,9);
  for(let s of [-1,1]){
   oval('747d85',-1.6+s*1.152,2.713,1,1.121,1.175,.345);
   oval('a98985',-1.6+s*1.224,2.742,1.277,.689,.805,.138)
  }
  oval('939ca1',-1.6,2.731,1.09,1.234,1.228,1.029,14,9);
  for(let s of [-1,1]){
   oval(ink,-1.6+s*.577,2.932,2.021,.115);
   oval(ivory,-1.58+s*.577,2.967,2.123,.032);
   rod('616a73',[-1.6+s*.433,3.15,2.02],[-1.6+s*.76,3.08,1.896],.043);
   rod(ivory,[-1.6+s*.49,2.328,1.87],[-1.6+s*.64,1.755,2.517],.138,.077);
   rod(ivory,[-1.6+s*.64,1.755,2.517],[-1.6+s*.735,1.741,2.903],.078,.011)
  }
  let p=t=>[-1.6-.742*t*t,2.53-2.057*sin(t*2.03),1.834+1.671*t];
  for(let j=0;j<18;j++){
   const r=.454-.014*j;
   rod('959fa4',p(j/18),p((j+1)/18),r,r-.014,12);
   rod('7a858d',p(j/18),p((j+.15)/18),r+.005,r+.003,12)
  }
  for(let s of [-1,1])oval('535a5f',-2.345+s*.069,.732,3.534,.047,.045,.04)
 }
 if(scale!==1)for(let k=0;k<usedFloats;k+=11)for(let j=0;j<3;j++)geom[k+j]*=scale
 })
}
function zooScene(){
 const done=phase==='done',t=done?1:clamp(phaseTime/6.1),f=1-(1-t)**2;
 const aspect=innerWidth/innerHeight,portrait=aspect<.9;
 let bx=mix(-48,-11.33,1-(1-clamp(t*1.39))**2),follow=clamp((t-.34)/.456),cx=mix(bx+1,0,follow*follow*(3-2*follow));
 camera([cx+7*(1-f),mix(3.43,5.49,f),portrait?mix(24,39,f):mix(13.78,19.2,f)],[cx,mix(1.54,2.11,f),-1.52],portrait?61:aspect<1.46?46:37);
 draw(sights.park);draw(sights.bus,bx,0,2.17);
 for(let i=0;i<5;i++){
  let x=(time*1.65+25*i)%100-60;
  draw(sights.gondola,x,7.61+(x+56)/15,-12.62)
 }
 draw(sights.giraffe,-7.59,0,-4.519,.21+.084*sin(time));
 draw(sights.giraffe,-11.237,0,-6.14,.32);
 draw(sights.elephant,8.03,0,-5.61,.12*sin(time));
 if(t>.70)for(let i=0;i<6;i++){
  const walk=clamp((t-.70)*5.32-i*.097);
  if(walk>0)draw(people[i],mix(-7.93,-1.92+i*.762,walk),.11*abs(sin(walk*PI*9)),mix(1,-2+i%2*.877,walk),walk===1?PI:-1.84)
 }
 render([cx,0,0],[cx,0,0],0,false,weather)
}

