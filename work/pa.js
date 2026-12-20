// Station, welcome, and next-stop calls use the same stop index as the cab display.
function approachDistance(){return route===15?100:route===5?153:route===7||route>=9&&route<=12?122:285}
let calledStop=-1, liveCall=null;
function callIndex(){
 if(phase!=='travel')return stop;
 return stops.length+(pos-stops[stop-1]<min(350,(stops[stop]-stops[stop-1])*.32)?0:stop)
}
function promptCall(){
 return phase==='travel'&&stops[stop]-pos<=approachDistance()&&calledStop!==stop
}
function endCall(){
 const call=liveCall;
 if(!call)return;
 liveCall=null;
 clearTimeout(call.timer);
 if(call.source){call.source.onended=null;call.source.stop();call.source.disconnect()}
 if(call.speech)window.speechSynthesis?.cancel();
 if(bus)bus.gain.setTargetAtTime(sound?.45:0,ac.currentTime,.09);
 $('callout').hidden=true;$('speak').classList.remove('onAir')
}
async function announce(){
 const index=callIndex(),{lang,clips}=announcements[route], [text,encoded]=clips[index];
 if(promptCall()){calledStop=stop;$('speak').classList.remove('hint')}
 if(liveCall?.index===index)return;
 endCall();
 const call=liveCall={index};
 const done=()=>{if(liveCall===call)endCall()};
 $('spoken').lang=lang;$('spoken').textContent=text;
 $('callout').hidden=false;$('speak').classList.add('onAir');
 call.timer=setTimeout(done,sound?9500:3100);
 if(!sound)return;
 bus.gain.setTargetAtTime(.17,ac.currentTime,.06);
 try{
  const bytes=Uint8Array.from(atob(encoded),ch=>ch.charCodeAt(0));
  const audio=await ac.decodeAudioData(bytes.buffer);
  if(liveCall!==call)return;
  const source=call.source=ac.createBufferSource();
  const level=ac.createGain();level.gain.value=.87;
  source.buffer=audio;source.connect(level);level.connect(ac.destination);
  source.onended=()=>{call.timer=setTimeout(done,280)};
  clearTimeout(call.timer);source.start()
 }catch{
  // Keep the text visible even if a device cannot decode the recording.
  if(liveCall!==call||!window.speechSynthesis)return;
  const utterance=call.speech=new SpeechSynthesisUtterance(text);
  utterance.lang=lang;utterance.rate=.94;
  utterance.onend=done;
  speechSynthesis.speak(utterance)
 }
}
