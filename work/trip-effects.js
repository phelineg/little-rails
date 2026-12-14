// A charge lasts ten seconds of driving time. Maps and inspection freeze both clocks.
const gentleMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
let charges=2,boostLeft=0,boostFactor=1;
function turboRoom(){
 return stops[stop]-pos-approachDistance()
}
function canBoost(){
 return !menu&&!paused&&!inspecting&&phase==='travel'&&charges>0&&!boostLeft&&target>0&&speed>1&&turboRoom()>max(45,speed*1.1)
}
function boost(){
 if(!canBoost())return;
 charges--;boostLeft=10;
 tone(244,.71,.18,0,'triangle',976);tone(488,.63,.1,.09,'sine',1464);
 turboPanel()
}
function easeTurbo(){boostLeft=min(boostLeft,10-boostLeft,1.25)}
function advanceTurbo(dt){
 if(!boostLeft)return;
 if(!target||turboRoom()<=max(24,speed*.87))easeTurbo();
 boostLeft=boostLeft<=dt+1e-8?0:boostLeft-dt;
 const t=clamp(min(10-boostLeft,boostLeft)/1.25);
 boostFactor=1+t*t*(3-2*t)
}
function turboPanel(){
 const button=$('turbo'),active=boostLeft>0;
 if(button.dataset.charges!==String(charges)){
  button.dataset.charges=charges;
  button.setAttribute('aria-label','Turbo · '+charges+' left');
 }
 button.setAttribute('aria-disabled',!canBoost());
 button.setAttribute('aria-pressed',active);
 $('dash').classList.toggle('boost',active)
}
let untilBolt=4,boltAge=20,boltSide=.25,boltLight=0,thunderSource;
function resetTripEffects(){
 charges=2;boostLeft=0;boostFactor=1;
 untilBolt=4;boltAge=20;boltSide=.25;boltLight=0;
 if(thunderSource){thunderSource.stop();thunderSource=null}
}
function rumble(){
 if(!ac||!sound||liveCall)return;
 const t=ac.currentTime,noise=ac.createBufferSource(),filter=ac.createBiquadFilter(),amp=ac.createGain();
 noise.buffer=trackNoise.buffer;
 filter.type='lowpass';filter.frequency.setValueAtTime(190,t);filter.frequency.exponentialRampToValueAtTime(54,t+2.55);
 amp.gain.setValueAtTime(.0001,t);
 amp.gain.linearRampToValueAtTime(.65,t+.21);amp.gain.linearRampToValueAtTime(.27,t+.49);
 amp.gain.linearRampToValueAtTime(.43,t+.73);amp.gain.exponentialRampToValueAtTime(.0001,t+2.77);
 noise.connect(filter);filter.connect(amp);amp.connect(bus);
 noise.start();thunderSource=noise;
 noise.onended=()=>{if(thunderSource===noise)thunderSource=null}
}
function tickStorm(dt){
 if(weather!==3||phase==='done'||enclosedAt(pos)){boltLight=0;boltAge=20;return}
 untilBolt-=dt;
 if(untilBolt<=0){
  boltSide=-Math.sign(boltSide)*(.28+Math.random()*.32);
  untilBolt=10+Math.random()*7;boltAge=0
 }
 const past=boltAge;boltAge+=dt;
 if(past<1.17&&boltAge>=1.17)rumble();
 const k=clamp(min(boltAge/.19,(1.02-boltAge)/.83));
 boltLight=k*k*(3-2*k)*(gentleMotion?.35:1)
}
