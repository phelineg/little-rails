// Speed is in km/h, distance is in metres. The driver sets cruise speed.
// The instructor reduces the target near platforms and through slower sections.
let acceleration=0,effective=0,speedLimit=80,braking=false,trackNoise,rollGain,muffle;
function targetSpeed(){return routes[route].max}
function calibrate(){
 $('throttle').max=targetSpeed();setDial(false);
 acceleration=effective=0;speedLimit=min(80,targetSpeed());braking=false
}
let dialScale=1;
// The speed readout is always in the same pod. A physical pointer, a digital
// arc or a horizontal scale follows the same speed and turbo range.
let gauge, lastFace='';
function setDial(double){
 dialScale=double?2:1;
 const top=targetSpeed(),style=consoles[route][4];
 const dash=$('dash');
 dash.dataset.style=style;
 $('trainNumber').textContent=['X 2000','TGV','N700S','ETR 1000','ER1','C30','X3','MONO','482','No. 1','BOO','DRAGON','3A','SGR','e320','MONT'][route];
 const steam=route===8||route===12,air=route===6,rail=route===0,tgv=route===1;
 const ink=steam?'#292323':'#eef7fa';
 const point=(x,y,r,degrees)=>[x+r*sin(degrees*PI/180),y-r*cos(degrees*PI/180)];
 const arc=(r,from,to,color,width,attrs='')=>'<path d="M'+point(110,110,r,from)+' A'+r+' '+r+' 0 '+(to-from>180?1:0)+' 1 '+point(110,110,r,to)+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" '+attrs+'/>';
 const textAt=(label,x,y,size,color=ink,extra='')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" text-anchor="middle" '+extra+'>'+label+'</text>';
 const line=(x,y,X,Y,color,w=2)=>'<path d="M'+x+' '+y+' L'+X+' '+Y+'" fill="none" stroke="'+color+'" stroke-width="'+w+'"/>';
 const circle=(x,y,r,c,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" '+extra+'/>';
 const turn=a=>'transform="rotate('+a+' 110 110)"';
 const screen=$('clock');
 let out='';
 const sweep=[260,268,0,278,254,232,272,216,252,242,265,231,252,268,277,242][route];
 const led=['#adbfc9','#85efb7','#ffe85f','#f3d16b','#55d7fa','#72e6fd','#ffce21','#74ffd0','#b03620','#fff3b0','#9cffda','#ffdd75','#bf4931','#ffbc65','#ffdb43','#fcebd3'][route];
 if(route===2){
  // Shinkansen: a linear ATC speed indication and large yellow numerals.
  out+=textAt('ATC',28,25,15,'#99f7b7')+textAt('N700S',176,25,15,'#afc6db','font-style="italic"');
  for(const mark of [0,70,140,210,top]){
   const x=17+186*mark/top;
   out+=textAt(mark*dialScale,x,52,14)+line(x,57,x,67,'#b8ced4',2)
  }
  out+='<rect x="17" y="69" width="186" height="13" fill="#404e5d"/><rect id="fillSpeed" x="17" y="69" height="13" width="0" fill="#ffda3a"/>';
  for(let j=1;j<39;j++)out+=line(17+186*j/39,69,17+186*j/39,82,'#112535',1.2);
  out+='<path id="goal" d="M-8 92H8L0 82Z" fill="#64ffd0"/>'+line(15,182,205,182,'#4e697d');
  // Tiny train diagram under the readout, linked to the doors.
  out+='<g id="unitLights" fill="#95d7f0">';
  for(let i=0;i<8;i++)out+='<rect x="'+(22+i*22)+'" y="194" width="20" height="10" rx="'+(i===0||i===7?5:1)+'"/>';
  out+='</g>'
 }else{
  const lcd=[3,4,5,7].includes(route),half=sweep/2;
  const r=lcd?86:94;
  if(steam){
   out+=circle(110,110,104,'none','stroke="#674626" stroke-width="2"')+circle(110,110,100,'none','stroke="#755535"');
   for(let x of [37,183])out+=circle(x,166,4,'#a08252')+line(x-3,165,x+3,167,'#433428',1.4);
   out+=textAt(route===12?'P. B. R.':'D & S',110,73,13,ink,'font-family="Georgia"')+textAt(route===12?'3A':'482',110,87,10);
  }else if(air){
   out+=arc(99,-half,half,led,3)+textAt('X3',110,78,15,led,'font-style="italic"');
  }else if(tgv){
   out+=arc(99,-half,half,'#4a917a',4)+textAt('TVM',110,80,13,'#8de6bd')
  }else if(rail){
   out+=arc(99,-half,half,'#a0bbc4',2)+textAt('SJ',110,81,16,'#c7ddd5','font-style="italic"')
  }else{
   const width=route===3?8:route===4?6:14;
   out+=arc(r+6,-half,half,'#344e64',width)+arc(r+6,-half,half,led,width,'id="fillSpeed" pathLength="100" stroke-dasharray="0 100"');
   if(route===3)out+=textAt('ETCS',192,208,12,'#c1d6e0')+textAt('FS',26,201,14,'#ffe469');
   if(route===5)out+=textAt('11',110,75,18,'#8bdaff');
   if(route===7)out+=textAt('SENTOSA',110,77,12,led);
   if(route===4)out+=textAt('km/h',110,79,13,'#b5ccde')
  }
  const span=top<=80?10:top>200?30:20;
  for(let v=0;v<=top;v+=5){
   const a=sweep*(v/top-.5),marked=v%span===0,t=a*PI/180;
   if(route===7&&!marked)continue;
   const len=marked?12:v%10?5:8;
   if(route!==7)out+='<path d="M110 '+(110-r)+'v'+len+'" stroke="'+(marked?ink:steam?'#765239':'#92acb4')+'" stroke-width="'+(marked?2.45:1.55)+'" '+turn(a)+'/>';
   if(marked)out+=textAt(v*dialScale,110+(r-24)*sin(t),115-(r-24)*cos(t),steam?15:13,ink)
  }
  out+='<path id="goal" d="M103 8h14l-7 12Z" fill="'+(steam?'#05776c':'#65ffd0')+'"/>';
  if(![5,7].includes(route)){
   const inner=route===3?45:0;
   out+='<path id="needle" d="M105 '+(114-inner)+'L108 '+(119-r)+'L112 '+(119-r)+'L115 '+(114-inner)+'Z" fill="'+(air?'#ffcd21':tgv?'#99ffdb':route===3?'#fafafa':steam?'#882610':'#ff6337')+'"/>';
   if(!inner)out+=circle(110,110,10,steam?'#987444':'#526273')+circle(110,110,6,steam?'#302517':'#c8d1d2')
  }
  if(route===5||route===7||route===4){
   const n=stops.length,step=route===5?26:34,x=110-(n-1)*step/2;
   out+=line(x,181,220-x,181,led,3);
   for(let i=0;i<n;i++)out+=circle(x+step*i,181,6,'#162737','stroke="'+led+'" stroke-width="2" class="stationDot"')
  }
 }
 screen.innerHTML=out;
 gauge={sweep,needle:$('needle'),goal:$('goal'),fill:$('fillSpeed'),cars:$('unitLights'),stops:screen.querySelectorAll('.stationDot')};
 lastFace='';
}
function moveDial(top,setting){
 const ratio=clamp(speed/(top*dialScale)),mark=clamp(setting*boostFactor/(top*dialScale));
 const key=[Math.round(ratio*1000),Math.round(mark*1000),stop,doors>0,phase].join('/');
 if(lastFace===key)return;
 lastFace=key;
 const {needle,goal,fill,sweep,cars}=gauge;
 const rotate=v=>'rotate('+sweep*(v-.5)+' 110 110)';
 if(needle)needle.setAttribute('transform',rotate(ratio));
 goal.setAttribute('transform',sweep?rotate(mark):'translate('+(17+186*mark)+' 0)');
 if(fill){
  if(sweep)fill.setAttribute('stroke-dasharray',ratio*100+' 100');
  else fill.setAttribute('width',ratio*186)
 }
 if(cars)cars.setAttribute('fill',doors>0?'#ffc459':'#9bdde9');
 gauge.stops.forEach((dot,i)=>dot.setAttribute('fill',i===stop?'#fff':i<stop?'#38cfab':'#182535'))
}
function instruments(){
 let top=targetSpeed(),setting=target||queued;
 $('remain').textContent=route===15?'▲ '+Math.round(1035+878*alpineHeight(pos)/alpineHeight(0))+' m':phase==='travel'?Math.ceil(max(0,(stops[stop]-pos))/10)*10+' m':'';
 $('limitSign').textContent=speedLimit;
 const boosted=boostFactor>1;
 if(dialScale!==(boosted?2:1))setDial(boosted);
 moveDial(top,setting);
 $('effort').style.setProperty('--load',clamp(abs(acceleration)/1.2)*100+'%');
 $('effort').style.setProperty('--tint',acceleration<0?'#ff8e4a':'#46ffb7');
 $('readout').textContent=braking?'BRAKE':boosted?'TURBO':doors>.01?'DOORS':'SET';
 $('setting').textContent=Math.round(setting*boostFactor);$('throttle').value=setting;
 if(ac&&rollGain){
 let enclosed=enclosedAt(pos);
 rollGain.gain.setTargetAtTime((enclosed?.31:.18)*sqrt(speed/200)+(!menu&&!enclosed?(weather===3?.091:weather===1?.036:0):0),ac.currentTime,.12);
 muffle.frequency.setTargetAtTime((enclosed?520:370)+speed*5,ac.currentTime,.18)
 }
}
$('throttle').oninput=e=>{
 const value=+e.target.value;
 if(value<target)easeTurbo();
 if(!value){queued=target=0;return}
 if(phase==='wait'){promptDoors();return}
 if(phase==='ready')depart();
 if(phase==='travel')target=value;
 else if(stop!==lastStop())queued=value
};
function wheelsSound(){
 let buf=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),arr=buf.getChannelData(0);
 for(let i=0;i<arr.length;i++)arr[i]=Math.random()*2-1;
 trackNoise=ac.createBufferSource();trackNoise.buffer=buf;trackNoise.loop=true;
 muffle=ac.createBiquadFilter();muffle.type='lowpass';muffle.frequency.value=220;
 rollGain=ac.createGain();rollGain.gain.value=0;
 trackNoise.connect(muffle);muffle.connect(rollGain);rollGain.connect(bus);trackNoise.start()
}
function runRail(dt){
 // Integrate the normal braking curve in rail time. The dial shows ground speed.
 speed/=boostFactor;
 const previous=boostFactor;
 advanceTurbo(dt);
 dt*=(previous+boostFactor)*.5;
 const remaining=stops[stop]-pos,old=pos,from=pos-stops[stop-1],top=targetSpeed();
 let maxV=route>=5&&route!==6?top:remaining<170?80:from<125?80:top;
 if(route<5&&stop===1&&pos>1380&&pos<1690)maxV=140;
 if(route===14&&pos>=channel[0]&&pos<channel[1])maxV=160;
 speedLimit=maxV;
 // Preview slower sections far enough ahead to keep deceleration gentle.
 let cap=maxV/3.6;
 const restrict=(dist,to)=>sqrt((to/3.6)**2+2*.93*max(0,dist));
 if(route<5&&stop===1&&pos<1380)cap=min(cap,restrict(1380-pos,140));
 cap=min(cap,sqrt(max(0,2*.979*remaining)));
 if(route===14&&pos<channel[0])cap=min(cap,restrict(channel[0]-pos,160));
 if(route===11)cap=min(cap,Math.sqrt(max(0,(top/3.6)**2-14*funHeight(pos))));
 effective=min(cap,target/3.6);
 let v=speed/3.6;
 let tractive=([1.13,1.24,1.3,1.27,1.42,1.58,1.46,1.33,.89,1.52,1.43,3.54,.99,1.24,1.38,1.05][route])/(1+.00022*v*v);
 let desired=clamp((effective-v)*1.45,-1.34,tractive);
 if(cap<=v+.4&&remaining<max(2,v*v/.979*.54)&&target>0)desired=-v*v/max(remaining*2,.01);
 acceleration+=clamp(desired-acceleration,-dt*1.65,dt*1.3);
 if(effective<v&&effective===0)acceleration=min(acceleration,0);
 let next=max(0,v+dt*acceleration);
 if(abs(next-effective)<.06&&abs(desired)<.12){next=effective;acceleration=0}
 if(remaining<1.6&&target>0)next=max(.71,min(next,sqrt(2*remaining)));
 if(next<.05&&target===0){next=0;acceleration=0}
 braking=acceleration<-.19;
 pos+=(v+next)*.5*dt;speed=next*3.6*boostFactor;
 if((route===8||route===12)&&Math.floor(pos/2.39)!==Math.floor(old/2.39))puff();
 if(route!==7&&(pos/23|0)!==(old/23|0)){
 tone(105,.099,.085,0,'triangle',43);tone(83,.109,.065,.09,'triangle',38)
 }
 if(old<stops[stop]-approachDistance()&&pos>=stops[stop]-approachDistance()){
  if(liveCall?.index===stops.length+stop)calledStop=stop;
  else chime([[660,493],[660,493],[784,880,1175,988,784],[523,659,784,1047],[659,880,659],[988,740],[784,988,1175],[1047,1319,1568],[523,392],[784,988,1175],[659,784,622,659],[523,659,784,1047],[659,880,659,523],[523,659,784],[523,659,784,1047],[1047,880,659]][route])
 }
 if(stops[stop]-pos<.19){
 pos=stops[stop];speed=target=queued=acceleration=0;braking=false;
 boostLeft=0;boostFactor=1;changePhase('wait');chime([784,659,523]);release()
 }
}
// Drops grow back gradually behind the blade. Keep the centre of the view clear.
function windshieldDrops(g,w,h,angle,edge,reach){
 const N=weather===3?168:83;
 g.save();g.lineWidth=max(.74,h*.00112);
 const spots=[];
 for(let i=1;i<=N;i++){
  const phase=(time*.24+i*.618)%1;
  let x=w*((i*.75487766)%1),y=h*.095+(edge-h*.095)*(((i*.381966)%1)+.072*phase**3);
  const dx=x-w*(x<w*.56?.385:.83),dy=edge-y;
  const a=Math.atan2(dx,dy);
  if(abs(a-angle+.023)<.21&&Math.hypot(dx,dy)<.52*reach)continue;
  const r=h*(.0012+.0018*(i%7)/6)*sin(phase*PI);
  spots.push([x,y,r]);
 }
 for(const s of [-1,1]){
  g.strokeStyle=s<0?'rgba(207,233,247,.58)':'rgba(18,45,68,.49)';g.beginPath();
  for(let [x,y,r] of spots){
   g.moveTo(x-r*s,y);g.ellipse(x,y,r,1.52*r,0,s<0?0:PI,s<0?-PI:0,true)
  }
  g.stroke()
 }
 g.restore()
}
function cockpit(w,h){
 const g=fx,T=h*.084,B=h*.84;
 g.save();
 const edge=desk.edge,reach=min(h,w*.76);
 g.beginPath();g.roundRect(w*.083,T+h*.037,w*.834,edge-T-h*.037,h*.057);
 g.rect(w*.729,h*.114,w*.175,h*.166);g.clip('evenodd');
 let tint=g.createLinearGradient(0,T,0,h*.36);
 tint.addColorStop(0,'#224c65a5');tint.addColorStop(1,'#5e829301');
 g.fillStyle=tint;g.fillRect(0,T,w,h*.34);
 g.beginPath();g.moveTo(w*.19,T);g.lineTo(w*.245,T);g.lineTo(w*.39,B);g.lineTo(w*.35,B);g.closePath();g.fillStyle='#ffffff0a';g.fill();
 const rainy=(weather===1||weather===3)&&!enclosedAt(pos);
 const a=rainy?-.22+sin(time*(weather===3?4.6:2.96))*.82:-1.23;
 if((route===8||route===12)&&!rainy){g.restore();return}
 if(rainy)windshieldDrops(g,w,h,a,edge,reach);
 for(let side of [-1,1]){
 g.save();g.translate(w*(side===1?.83:.385),edge+.01*reach);g.rotate(a);
 g.strokeStyle='#161c1f';g.lineCap='round';g.lineWidth=max(3,reach*.008);
 g.beginPath();g.moveTo(0,reach*.047);g.lineTo(-.025*reach,-.32*reach);g.stroke();
 g.lineWidth=max(5,reach*.013);g.beginPath();g.moveTo(.046*reach,-.12*reach);g.lineTo(-.086*reach,-.51*reach);g.stroke();g.restore()
 }
 g.restore()
}
