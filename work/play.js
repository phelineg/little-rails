// UI and audio
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
let sound=true,ac,bus,motor,gain;
function audioStart(){
 if(!sound)return;
 if(!ac){
 ac=new AudioContext();bus=ac.createGain();bus.gain.value=.45;bus.connect(ac.destination);
 gain=ac.createGain();gain.gain.value=0;gain.connect(bus);
 motor=ac.createOscillator();motor.type='triangle';motor.connect(gain);motor.start();wheelsSound()
 }
 if(ac.state!=='running')ac.resume()
}
function tone(hz,len=.15,vol=.16,delay=0,wave='sine',end=hz){
 if(!ac||!sound)return;
 let t=ac.currentTime+delay,o=ac.createOscillator(),g=ac.createGain();
 o.type=wave;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+len);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+min(.055,len*.25));g.gain.exponentialRampToValueAtTime(.0001,t+len);
 o.connect(g);g.connect(bus);o.start(t);o.stop(t+len+.01)
}
function chime(notes){notes.forEach((v,i)=>tone(v,.62,.27,i*.16))}
let blast=-2;
function honk(){
 blast=time;answerHorn();
 if(route===14){for(let f of [311,415])tone(f,.92,.19,0,'triangle',f*.966);return}
 if(route===15){chime([987,784,659]);tone(711,.74,.12,.02,'sine',767);return}
 if(route===12){for(let f of [440,554,659])tone(f,1.25,.17,0,'triangle',f*1.04);return}
 if(route===13){for(let f of [277,349,415])tone(f,1.12,.21,0,'triangle',f*.985);return}
 if(route>=9){
  if(route===10){tone(392,.58,.21,0,'sine',740);tone(740,.87,.19,.4,'sine',330)}
  else chime(route===9?[784,1047,1047]:[523,784,1047,1319]);
  return
 }
 if(route===8){for(const f of [293,369,440]){tone(f,2.1,.19,0,'triangle',f*1.029);tone(f*2,1.88,.067,.04,'sine',f*2.045)}return}
 for(let d of [0,.28])for(let f of [[293.66,369.99,440],[293.66,369.99,440],[392,493.88,587.33],[349.23,440,523.25],[261.63,329.63,392],[494,659],[330,415,494],[660,784]][route]){
 tone(f,d?.96:.44,.16,d,route===2?'sine':'triangle',f*.96);tone(f*2,.4,.037,d)
 }}
$('audio').onclick=()=>{
 sound=!sound;endCall();if(!paused&&!inspecting)audioStart();if(!sound&&window.speechSynthesis)speechSynthesis.cancel();
 if(bus){bus.gain.cancelScheduledValues(ac.currentTime);bus.gain.setValueAtTime(sound?.45:0,ac.currentTime)}
 $('audio').innerHTML=icon(sound?'sound':'mute');$('audio').setAttribute('aria-pressed',sound);tone(720)
};
$('expand').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{}};
if(!document.fullscreenEnabled)$('expand').hidden=true;
function resize(){
 const scale=min(1.6,devicePixelRatio,(touchDevice?1440:1800)/max(innerWidth,innerHeight));
 const w=max(1,Math.round(innerWidth*scale)),h=max(1,Math.round(innerHeight*scale));
 for(const cvs of [$('scene'),$('fx')]){
  if(cvs.width!==w)cvs.width=w;
  if(cvs.height!==h)cvs.height=h
 }
 fx.setTransform(scale,0,0,scale,0,0);
 if(inspecting)inspectionDirty=true
}
const fx=$('fx').getContext('2d');
addEventListener('resize',resize);resize();
function setup(){
 let r=routes[route];
 stops=r.dist||classicStops;
 $('line').innerHTML='<i id="progress"></i>'+'<b></b>'.repeat(stops.length);
 $('rail').textContent=r.name+'  ·  '+r.train;
 $('flag').src=nations[r.code].flag;
 $('journey').textContent=r.stations[0]+' → '+r.stations.at(-1)+(route===4?' Zoo':'');
 document.body.className=['sun','rain','snow','storm','night','fog'][weather];
 Array.from($('weather').children).forEach((el,i)=>el.setAttribute('aria-pressed',weather===i));
 if(!menu)build()
}
Array.from($('weather').children).forEach((el,i)=>el.onclick=()=>{
 audioStart();tone(700+i*90);if(weather!==i){weather=i;setup()}
});
// Stops are forgiving. Go can queue a departure while passengers board.
let menu=true,time=0,pos=0,speed=0,target=0,stop=0,phase='wait',phaseTime=0,doors=0,light=false,peopleCount=0,view=0,queued=0,confetti=[];
function reset(isMenu){
 if(graphicsPaused)return;
 release();cancelSceneCheck();stops=routes[route].dist||classicStops;
 endCall();calledStop=-1;window.speechSynthesis?.cancel();
 $('finish').classList.remove('zoo');menu=isMenu;pos=speed=target=stop=phaseTime=doors=peopleCount=view=queued=0;view=1;parkedCab=false;light=false;blast=-2;phase='wait';
 confetti=[];$('finish').close();$('menu').hidden=!menu;$('cab').hidden=menu;
 resetTripEffects();resetRailway();calibrate();light=weather>=4;
 if(!menu){
  try{build()}catch(error){if(!gl.isContextLost())graphicsFailure(error);return}
  verifyNextFrame=true;audioStart();chime([523,659,784])
 }else{
  trimSections(0);overview()
 }
 updateUI()
}
$('drive').onclick=$('again').onclick=()=>reset(false);
$('home').onclick=$('back').onclick=()=>reset(true);
function changePhase(what){phase=what;phaseTime=0}
function openDoors(){
 if(phase==='wait'||phase==='ready'){
 changePhase(phase==='wait'?'board':'reopen');chime([880,660]);return
 }
 if(phase==='reopen'){shut();return}
 if(phase==='travel'){tone(330,.22);$('doors').animate([{transform:'rotate(-9deg)'},{transform:'rotate(9deg)'},{transform:'none'}],250)}
}
function shut(){if(phase==='closing')return;changePhase('closing');chime([740,740])}
function depart(){
 parkedCab=false;stop++;changePhase('travel');target=queued||min(100,targetSpeed());queued=0;chime([660,880])
}
function promptDoors(){
 tone(493,.19,.085);
 $('doors').animate([{scale:'1'},{scale:'1.21'},{scale:'1'}],430)
}
function faster(){
 if(phase==='wait'){promptDoors();return}
 if(['board','closing','reopen'].includes(phase)&&stop<lastStop()){
 queued=clamp(queued?queued+40:100,0,targetSpeed());if(phase==='reopen')shut();return
 }
 if(phase==='ready'){depart();return}
 if(phase==='travel'){
 target=target===0?min(100,targetSpeed()):min(targetSpeed(),target+40);tone(340+target,.13,.09)
 }
}
function slower(){
 queued=0;
 if(phase==='travel'){easeTurbo();target=max(0,Math.round((min(target,speed)-38)/10)*10);if(target<25)target=0;tone(370,.18,.13,0,'sine',260)}
}
let parkedCab=false;
function switchView(){
 if(phase!=='travel'&&view===1&&!parkedCab)parkedCab=true;
 else{parkedCab=false;view=(view+1)%3}
 tone(530)
}
function toggleLights(){light=!light;tone(light?900:580,.11)}
const actions={turbo:boost,doors:openDoors,go:faster,brake:slower,horn:honk,speak:announce,light:toggleLights,view:switchView};
let hold='',repeat=0;
function press(key){
 if(menu||paused||phase==='bus'||$('finish').open)return;
 audioStart();actions[key]();
 if(key==='go'||key==='brake'){hold=key;repeat=.42}
 $(key).classList.add('down')
}
function release(){hold='';document.querySelectorAll('.down').forEach(el=>el.classList.remove('down'))}
for(let key of Object.keys(actions)){
 let el=$(key);
 el.onpointerdown=e=>{if(e.button!==0)return;el.setPointerCapture(e.pointerId);press(key)};
 el.onclick=e=>{if(e.detail===0){press(key);release()}}
}
for(let e of ['pointerup','pointercancel','blur','keyup'])addEventListener(e,release);
addEventListener('contextmenu',e=>e.preventDefault());
const keys={ArrowUp:'go',ArrowRight:'go',ArrowLeft:'brake',ArrowDown:'brake',Space:'horn',KeyT:'turbo',KeyH:'horn',KeyA:'speak',KeyL:'light',KeyD:'doors',KeyC:'view'};
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||document.querySelector('dialog[open]'))return;
 if(inspecting){modelKeys(e);return}
 if(phase==='bus'){if(e.code==='Escape')reset(true);return}
 if(!paused&&!menu&&e.code==='KeyI'){if(!e.repeat)openDisplay();return}
 if(paused){if(['Escape','Enter','KeyM'].includes(e.code)){e.preventDefault();resumeRide()}return}
 if(e.code==='Escape'){reset(true);return}
 if(!menu&&e.code==='KeyM'){locationMap();return}
 if(menu){if(e.code==='Enter'&&document.activeElement===document.body){if(active<0)choose(max(0,routes.findIndex(r=>r.code===shelfCountry)));else reset(false)};return}
 if(keys[e.code]){e.preventDefault();if(!e.repeat)press(keys[e.code])}
});
$('finish').oncancel=()=>reset(true);
function complete(){
 endCall();
 if((route===4||route===6)&&phase!=='bus'){
  changePhase('bus');release();$('cab').hidden=true;chime([523,784,1047]);return
 }
 changePhase('done');chime([523,659,784,1047,784,1047]);
 $('finish').querySelector('h2').textContent='Great driving!';
 $('finish').querySelector('p').textContent='Welcome to '+routes[route].stations.at(-1)+'!';
 if(route===4){$('finish').classList.add('zoo');$('finish').querySelector('p').textContent='Welcome to Kolmården Zoo!'}
 if(route===6)$('finish').classList.add('zoo');
 $('finish').showModal();
 confetti=Array.from({length:120},()=>[rand(),rand()*-1.6,.24+rand()*.36,pick(['#ffb32a','#33ac81','#e75655','#5288ff'])])
}
function tick(dt){
 time+=dt;if(menu)return;
 phaseTime+=dt;
 tickStorm(dt);
 if(phase==='bus'){if(phaseTime>=(route===6?8:6.38))complete();return}
 if(hold){repeat-=dt;if(repeat<0){actions[hold]();repeat=.24}}
 if(phase==='travel'){
 runRail(dt);updateTraffic(dt);
 
 }else if(phase==='board'||phase==='reopen'){
 doors=clamp(doors+dt*1.95);
 if(phase==='board'){
 peopleCount=stop===0?0:crowd();
 for(let i=0;i<crowd();i++){
  const {leaving,progress}=passengerPlan(i);
  if(leaving&&progress>.04)peopleCount--;
  if(!leaving&&progress===1)peopleCount++
 }
 if(phaseTime>=durationAtStop())shut()
 }else if(phaseTime>2.2)shut()
 }else if(phase==='closing'){
 doors=clamp(doors-dt*1.76);
 if(!doors){if(stop===lastStop())complete();else if(queued)depart();else changePhase('ready')}
 }
 updateUI()
}
function updateUI(){
 let riding=phase==='travel',hint=phase==='wait'?'doors':phase==='ready'||riding&&target===0&&speed<2?'go':'';
 spotPanel();
 if(!hint&&promptCall())hint='speak';
 for(let id of ['go','doors','speak'])$(id).classList.toggle('hint',hint===id);
 $('doors').setAttribute('aria-pressed',doors>0);$('light').setAttribute('aria-pressed',light);
 $('speed').textContent=Math.round(speed);turboPanel();instruments();
 $('station').textContent=(riding?'→ ':'')+routes[route].stations[stop];
 $('number').textContent=peopleCount;
 $('progress').style.width=legProgress()*100+'%';
 document.querySelectorAll('#line b').forEach((el,i)=>el.classList.toggle('here',pos>=stops[i]));
 if(ac){motor.frequency.value=40+speed*.61;gain.gain.setTargetAtTime(min(330,speed)*.00033,ac.currentTime,.075)}
}
// Boarding times start after the door has cleared the opening.
const changing=()=>stop>0&&stop<lastStop();
const durationAtStop=()=>route===5?3.04:changing()?4.94:4.08;
function passengerPlan(i){
 const count=crowd()/2,lane=i%count,leaving=stop===lastStop()||changing()&&i<count;
 if(route===5){
  const second=i>=count,delay=.59+lane*.022+(second?(changing()?1.13:.77):0);
  return {lane,leaving,second,progress:phase==='board'?clamp((phaseTime-delay)/1.07):0}
 }
 const second=i>=3;
 const delay=.74+lane*.084+(second?(changing()?2.16:1.168):0);
 const duration=second&&!changing()?1.665:1.565;
 const progress=phase==='board'?clamp((phaseTime-delay)/duration):0;
 return {lane,leaving,second,progress}
}
function drawPeople(){
 if(menu||!['travel','wait','board','closing','ready','reopen'].includes(phase))return;
 const approaching=phase==='travel',station=stops[stop];
 // Families seeing the train off stand clear of both door queues.
 if(boardingPoints[0]>7&&!(route>=9&&route<=11)){
  for(const u of stops){
   if(u-pos>82||pos-u>53)continue;
   const near=u-boardingPoints[0];
   drawTraveller(7,near-3.77,3.713,2.267,0,true);
   drawTraveller(route===12?1:4,near-2.86,3.543,1.881,0,true);
   if(boardingPoints[0]>11){
    drawTraveller(3,u-4.15,4.729,.93,0,true);
    drawTraveller(1,u-3.213,4.533,.91,0,true)
   }
  }
 }
 if(approaching&&station-pos>boardingPoints.at(-1)+80)return;
 const after=!approaching&&phase!=='wait'&&phase!=='board';
 for(let i=0;i<crowd();i++){
  const {lane,leaving,second,progress}=passengerPlan(i);
  const p=after?1:progress;
  if(leaving&&p<=0||!leaving&&p===1)continue;
  const w=p*p*(3-2*p),t=leaving?w:1-w;
  let waitBack=second&&!changing();
  let x=station-boardingPoints[lane]+t*t*(leaving?(waitBack?-1.44:-3.19):waitBack?2.71:1.49);
  let z=1.25+t*(leaving?(waitBack?3.81:4.53):waitBack?3.9:2.28);
  if(approaching&&abs(x-pos)>76)continue;
  const id=([0,2,6,3,7,0,5,4,2,0,6,3,4,2,6,0][route]+lane*2+(second?1:0)+2*(leaving?stop-1:stop))%people.length;
  const waitAngle=(waitBack?2.45:2.68)+.22*sin(i*8);
  const angle=leaving?PI+.65*t:mix(waitAngle,-.46,clamp(p*4));
  drawTraveller(id,x,z,angle,p,p===0)
 }
}
function inCab(){return phase==='travel'?(view===1||enclosedAt(pos)):parkedCab&&!['bus','done'].includes(phase)}
function placeCamera(dt){
 if(route===15)return mountainCamera();
 if(route>=9&&route<=11)return funCamera();
 let aspect=innerWidth/innerHeight,narrow=aspect<.76;
 const a=slope(pos),cx=cos(a),sz=sin(a),z=bend(pos);
 function local(x,y,d){return [pos+x*cx-d*sz,y,z+x*sz+d*cx]}
 let fov=narrow?76:aspect<1.25?61:49;
 const driving=phase==='travel'||inCab();
 let eye,aim;
 if(route===5&&enclosedAt(pos)&&!driving){
 eye=local(2.94,3.48,8.76);aim=local(-8.27,1.71,1.67);fov=narrow?81:60
 }else if(!driving&&view===1&&(phase!=='wait'&&phase!=='ready'||stop>0&&phase==='wait')){
 eye=local(cabFocus()+4.88,4.27,narrow?13.6:11.42);aim=local(cabFocus()+.36,.63,2.38);
 }else if((view===0&&!inCab())||!driving&&view===1){
 eye=local(10.79,route===4?3.4:2.77,narrow?10.2:7.23);aim=local(route===2?-7.45:-6.5,route===4?1.11:.87,0);fov=narrow?70:aspect<1.25?48:route===4?38:35;
 }else if(inCab()){ 
 let shake=.000107*speed,look=route===2?clamp((pos-315)/235)*clamp((895-pos)/168):0;
 eye=local(.27,3.21+shake*sin(pos*.56),.04*sin(pos*.16));let city=route===3?clamp((pos-stops[stop]+303)/87)*clamp((stops[stop]-pos-69)/47):0;aim=local(32,.75+look*2.85+city*2.62,look*4.8-city*4.92);fov=narrow?78:60;
 if(route===14&&!gentleMotion){
  for(const [x,side,rise] of [[240,-1,9],[5700,1,7],[5360,1,0]]){
   const f=clamp((x-pos)/34)*clamp((pos-x+185)/76);
   aim[1]+=f*rise;
   aim[2]+=f*side*9.38
  }
 }
 if(route===7){eye=local(.26,2.95,0);aim=local(32,-2.36,0)}
 if(route===12){
  // Stay ahead of the cab wall, aligned with the engine's chord through tight bends.
  const a=Math.atan2(z-bend(pos-10.4),10.4);
  eye=[pos-6.42*cos(a)-1.34*sin(a),3.37,z-6.42*sin(a)+1.34*cos(a)];
  aim=[pos+21,1.45,bend(pos+21)+2.17]
 }
 if(route===13&&pos>2810&&pos<3190&&!gentleMotion){
  const turn=clamp((pos-2810)/105)*clamp((3190-pos)/83);
  aim[2]-=turn*6.86
 }
 if(route===8){eye=local(-7.93,3.77,1.43);aim=local(25,2.54,2.61)}
 // A gentle glance towards tall sights, with the rails still in view.
 if(!gentleMotion)for(const [x,type] of places[route]){
  const d=x-pos;
  if(d< -12||d>152)continue;
  const pan=type==='arena'?-10:type==='cruise'?12:type==='falls'?10:type==='boats'?6:0;
  if(pan){
   const f=clamp((152-d)/97)*clamp((d+12)/54),v=pan*f*f*(3-2*f);
   aim[0]-=v*sz;aim[2]+=v*cx
  }
 }
 }else{
 if(route>=5){
  if(route===12){
  const over=clamp((pos-252)/41)*clamp((465-pos)/44);
  eye=local(8+4*over,7.26+5.2*over,12+14*over);aim=local(-12,.83-over*3,0);fov=narrow?76:49
 }else{
 eye=local(8,route===8?9.4:7.17,route===7?16:13);aim=local(-9.8,1.84,0);fov=narrow?77:49
 }
 }else if(route===2&&pos>310&&pos<1230){
  eye=local(-39,10.64,-18);aim=local(-12,5.51,3);fov=narrow?79:57
 }else{
  eye=local(-37,16.3,13.21);aim=local(-5,-1.7,0);fov=narrow?79:55
 }
 }
 if(driving&&route<3&&!inCab()&&pos>4920&&pos<5690){
  // Pull the high camera out across the inlet. Keep the nose camera
  // inside the cables as it passes between the bridge pylons.
  let t=clamp(min(pos-4920,5690-pos)/155);t=t*t*(3-2*t);
  const remote=view===2;
  const from=remote?local(-60,33,38):local(8,4.14,2.61);
  const to=remote?local(-19,.77,-6):local(-5,1.585,0);
  eye=eye.map((v,i)=>mix(v,from[i],t));aim=aim.map((v,i)=>mix(v,to[i],t));
  fov=mix(fov,remote?(narrow?75:51):(narrow?70:42),t)
 }
 camera(eye,aim,fov+(boostFactor-1)*(gentleMotion?0:8))
}
function effects(dt){
 const w=innerWidth,h=innerHeight;
 fx.clearRect(0,0,w,h);
 fx.save();
 if(inCab()){
  const b=desk.edge;
  fx.beginPath();fx.roundRect(.09*w,h*.11,.82*w,b-.11*h,h*.04);
  fx.rect(w*.729,h*.114,w*.175,h*.166);fx.clip('evenodd')
 }
 if(!inCab()&&!$('cab').hidden){
  fx.beginPath();fx.rect(0,0,w,desk.edge);fx.clip()
 }
 if(weather>0&&weather<4&&!enclosedAt(pos)&&!(route===6&&['bus','done'].includes(phase))){
 fx.lineWidth=1.7;fx.strokeStyle='rgba(232,250,255,.55)';fx.fillStyle='rgba(255,255,255,.92)';
 fx.beginPath();
 for(let i=1;i<=(weather===3?478:240);i++){
 let x=((i*.618034+sin(i+time*.75)*.022+2-time*.013%1)%1)*w,y=((i*97.451+time*(weather===2?.094:1.04)*(1+i%4*.13))%1)*h;
 if(weather!==2){fx.moveTo(x,y);fx.lineTo(x-(weather===3?12:3),y+(weather===3?23:14))}
 else {fx.moveTo(x,y);fx.arc(x,y,1+i%4*.68,0,PI*2)}
 }
 if(weather!==2){
  if(weather===3){fx.lineWidth=1.28;fx.strokeStyle='rgba(185,221,255,.44)'}
  fx.stroke()
 }else fx.fill()
 }
 fx.restore();if(!menu&&inCab())cockpit(w,h);
 if(!menu&&!inCab()&&phase!=='bus'&&phase!=='done'){
 for(let xyz of noseLamps()){
 let [x,y,d]=project(xyz);
 if(light&&d>1&&view!==2&&x>-32&&x<w+32){
 let size=h/d*.65,g=fx.createRadialGradient(x,y,0,x,y,size);
 g.addColorStop(0,'#ffffe9');g.addColorStop(.24,'#fff797ce');g.addColorStop(1,'#ffec6500');
 fx.fillStyle=g;fx.fillRect(x-size,y-size,size*2,size*2)
 }
 }
 }
 
 for(let bit of confetti){
 bit[1]+=dt*bit[2];fx.save();fx.translate(w*bit[0]+sin(bit[1]*9)*24,h*bit[1]);fx.rotate(bit[1]*13);fx.fillStyle=bit[3];fx.fillRect(-6,-4,12,8);fx.restore()
 }
}
function frame(dt){
 tick(dt);
 if((route===4||route===6)&&(phase==='bus'||phase==='done')){if(route===4)zooScene();else takeoff();effects(dt);return}
 placeCamera(dt);world(pos,time,menu);
 runConsist(pos);
 drawPeople();if(route===8||route===12)steamTrail();
 let focusX=pos-(phase==='board'||phase==='closing'||phase==='reopen'?boardingPoints[0]:5);
 render([focusX,funHeight(focusX),bend(focusX)],[pos,funHeight(pos),bend(pos)],slope(pos),light,enclosedAt(pos)?0:weather);
 effects(dt)
}
let last=0;
function loop(ms){
 requestAnimationFrame(loop);
 const dt=last?min(.12,(ms-last)/1000):0;last=ms;
 if(document.hidden||graphicsPaused||gl.isContextLost())return;
 try{
  if(sceneQuery)checkScene();
  if(inspecting)showDisplay();else if(menu||paused)paintMap(ms);else frame(dt)
 }catch(error){
  if(!gl.isContextLost())graphicsFailure(error)
 }
}
function thumbnails(){
 if(!menu||graphicsPaused||gl.isContextLost())return;
 const old=route;
 gl.canvas.width=420;gl.canvas.height=214;
 try{
 for(let i=0;i<routes.length;i++){
 route=i;clean();if(!i||i>=13)labels();rollingStock();
 if(i>=12)camera([i===12?7.2:9.6,3.54,8.52],[-5.23,2.1,0],28);
 else if(i>=9)camera([5.9,3.2,6.1],[-3.4,i===10?2.17:1.88,0],i===10?34:31);else camera([9.64,3.23,8.38],[i===2?-6.5:-5.54,i===4?2.22:1.98,0],i===4?30:26);
 runConsist(0,false,true);let strip=mesh(()=>{if(i===7){for(const z of [-5.25,0])box('a8b5bd',-10,-.62,z,21,.98,1.2);box('37bdd1',-10,-7,0,110,.4,110);return}track(false,i>=8);box('7b9759',-13,-1,0,100,.8,100);for(let n=0;n<11;n++){if(i===2){if(n%2===0)sakura(-n*4,-11,6.104)}else if(i===3){cypress(-n*4,-11,8+rand()*3);if(n===6)tuscan(-8,-18)}else woodland(-n*4,-11,5+rand()*5,swedish())}});draw(strip);draw(strip,-20);
 render([0,0,0],[0,0,0],0,false,0);
 updatePreview(i,gl.canvas.toDataURL())
 }
 }finally{clean();route=old;resize()}
}
document.addEventListener('visibilitychange',()=>{release();if(document.hidden){endCall();ac?.suspend()}else if(!graphicsPaused&&!paused&&!inspecting&&sound&&ac)ac.resume()});
// A soft pulse gives a child a way to find the pointer after a pause.
const finder=document.createElement('div');finder.id='finder';document.body.append(finder);
let idlePointer;
function clearFinder(){clearTimeout(idlePointer);finder.getAnimations().forEach(x=>x.cancel())}
addEventListener('pointermove',e=>{
 clearFinder();
 if(e.pointerType!=='mouse'||e.buttons)return;
 const x=e.clientX,y=e.clientY;
 idlePointer=setTimeout(()=>{
  finder.style.left=x+'px';finder.style.top=y+'px';
  finder.animate([{scale:'.61',opacity:0},{scale:'.89',opacity:.87,offset:.29},{scale:'1.34',opacity:0}],{duration:1250,iterations:2})
 },1640)
});
addEventListener('blur',clearFinder);document.addEventListener('pointerleave',clearFinder);
const halo=document.createElement('div');halo.id='tapHalo';document.body.append(halo);
addEventListener('pointerdown',e=>{
 clearFinder();halo.style.cssText='display:block;left:'+e.clientX+'px;top:'+e.clientY+'px';
 halo.getAnimations().forEach(x=>x.cancel());
 halo.animate([{scale:'.45',opacity:1},{scale:'1.5',opacity:0}],{duration:420,fill:'forwards'})
},{capture:true});
initRenderer();setup();requestAnimationFrame(loop);setTimeout(thumbnails,80)
