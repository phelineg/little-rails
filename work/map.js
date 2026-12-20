// Geographic atlas in plate carrée projection. Longitudes are corrected
// for local scale as the map zooms in. The cabin uses a shorter scenic line.
const routePaths=[
 [[18.057,59.33],[18.06,59.29],[17.95,59.22],[17.66,59.16],[17.57,59.1],[17.31,59.05],[17.01,59.08],[16.59,59.06],[16.21,59.0],[15.87,59.05],[15.36,59.05],[15.11,59.07],[14.62,58.99],[14.36,58.85],[14.126,58.709],[13.93,58.51],[13.855,58.39],[13.55,58.18],[13.21,58.08],[13.02,58.08],[12.63,57.93],[12.43,57.89],[12.27,57.77],[12.1,57.73],[11.974,57.709]],
 [[2.32,48.841],[2.28,48.8],[2.257,48.725],[2.17,48.65],[2.03,48.54],[1.9,48.4],[1.88,48.25],[1.8,48.2],[1.6,48.17],[1.35,48.16],[1.07,48.15],[.81,48.12],[.57,48.05],[.3,48.01],[.193,47.995],[.086,47.96],[-.17,47.87],[-.33,47.83],[-.39,47.62],[-.55,47.47],[-.8,47.38],[-1.18,47.37],[-1.35,47.31],[-1.542,47.217]],
 [[139.767,35.681],[139.738,35.628],[139.617,35.507],[139.153,35.256],[139.078,35.103],[138.912,35.127],[138.664,35.142],[138.388,34.971],[138.014,34.769],[137.735,34.704],[137.383,34.763],[137.06,34.968],[136.936,35.036],[136.903,35.143],[136.882,35.171],[136.686,35.316],[136.294,35.315],[135.981,35.012],[135.758,34.985],[135.591,34.83],[135.5,34.733]],
 [[9.204,45.486],[9.235,45.425],[9.692,45.087],[10.296,44.86],[10.782,44.692],[11.343,44.506],[11.27,44.189],[11.203,43.889],[11.248,43.776],[11.553,43.514],[11.884,43.418],[11.855,43.03],[12.04,42.725],[12.379,42.31],[12.53,41.91],[12.501,41.901]],
 [[18.057,59.33],[18.06,59.29],[17.95,59.22],[17.66,59.16],[17.57,59.1],[17.45,58.948],[17.24,58.88],[17.1,58.799],[16.994,58.756],[16.907,58.752],[16.645,58.746],[16.453,58.692],[16.37,58.671]],
 [[17.913,59.415],[17.952,59.389],[17.974,59.366],[17.999,59.359],[18.004,59.347],[18.029,59.332],[18.059,59.331]],
 [[18.057,59.33],[18.03,59.366],[17.942,59.423],[17.916,59.556],[17.929,59.65]],
 [[103.8218,1.264],[103.8209,1.2588],[103.8205,1.2568],[103.8196,1.2545],[103.8174,1.2514]],
 [[-107.881,37.268],[-107.862,37.358],[-107.807,37.46],[-107.803,37.49],[-107.79,37.539],[-107.692,37.64],[-107.67,37.738],[-107.665,37.81]],
 null,null,null, // Fun Rides have their own park illustration.
 [[145.356,-37.909],[145.367,-37.917],[145.383,-37.922],[145.398,-37.92],[145.428,-37.932],[145.44,-37.933]],
 [[36.925,-1.364],[37.06,-1.47],[37.49,-1.83],[37.98,-2.69],[38.3,-3.02],[38.55,-3.39],[38.99,-3.73],[39.34,-3.91],[39.59,-4.02]],
 [[2.355,48.88],[2.55,49.05],[2.74,49.6],[2.81,50.09],[2.99,50.63],[2.58,50.74],[1.81,50.92],[1.12,51.097],[.872,51.14],[.324,51.44],[.15,51.515],[-.127,51.53]],
 [[6.919,45.931],[6.91,45.926],[6.897,45.918],[6.877,45.919]]
];
const geoCanvas=$('earth'),mp=geoCanvas.getContext('2d',{alpha:false}),relief=new Image();
const nations={},worldFocus={x:0,y:-4,z:1};
let paused=false;
let W,H,dpr,mx,my,ppm,sy,active=-1,selected='',geoState={...worldFocus},flight=null,refresh=true,labelsAt=[],hover='';
const routeColors=['#087951','#db2451','#9d3e87','#118251','#963eac','#125adc','#e79800','#008c94','#ad4920','#078365','#7838b9','#d32c50','#12764b','#de4c12','#1545a0','#b43123'];
for(let [code,[name,flag,polygons]] of Object.entries(geoData)){
 const path=new Path2D();let area=0,center;
 for(let rings of polygons)for(let pts of rings){
 let wrap=false;for(let i=2;i<pts.length;i+=2)if(abs(pts[i]-pts[i-2])>180000)wrap=true;
 if(wrap&&code!=='AQ'){let shifted=pts.map((v,i)=>i%2===0&&v<0?v+360000:v);pts=shifted;for(let i=0;i<pts.length;i+=2){if(i)path.lineTo(pts[i]*.001-360,pts[i+1]*.001);else path.moveTo(pts[i]*.001-360,pts[i+1]*.001)}path.closePath()}
 let x1=180,x2=-180,y1=90,y2=-90;
 for(let i=0;i<pts.length;i+=2){
 let x=pts[i]*.001,y=pts[i+1]*.001;
 if(i===0)path.moveTo(x,y);else path.lineTo(x,y);
 x1=min(x,x1);x2=max(x,x2);y1=min(y,y1);y2=max(y,y2)
 }
 path.closePath();
 if((x2-x1)*(y2-y1)>area){
 area=(x2-x1)*(y2-y1);center=[(x1+x2)/2,(y1+y2)/2]
 }
 }
 nations[code]={path,name,flag:'data:image/png;base64,'+flag,code,area,center}
}
const nationIds=[0,1,2,3,7,8,12,13];
let shelfCountry='';
const routeCards=['sv','fr','jp','it','er','metro','fly','mono','steam','choo','ghost','dragon','billy','madaraka','eurostar','montenvers'];
const localDiagram=i=>i>=5&&i<=7||i===12||i===15;
const pointIds=i=>({5:[0,2,3,4,5,6],6:[0,4],7:[0,2,3,4],14:[0,11],15:[0,3]})[i]||[0,routes[i].via,routePaths[i].length-1];
const atlasLabels=Object.values(nations).sort((a,b)=>b.area-a.area);
const positions={CA:[-108,-57],US:[-101,-38],BR:[-52,10],RU:[96,-61],AU:[134,25],CN:[103,-36],IN:[79,-22],NO:[8,-61],SE:[15,-61],FR:[2,-46.3],DK:[9.3,-56.1],FI:[26,-64],IT:[12,-43],GB:[-2.7,-53.8],ES:[-4,-40],DE:[10,-51],NL:[5.6,-52],JP:[138,-36],MX:[-102,-23],ID:[115,2],NZ:[171,43],CL:[-71,34],EG:[29,-26],ZA:[24,30],AR:[-65,38],GL:[-42,-73],MG:[46,20]};
const wideLabels=[['NORTH AMERICA',-106,-46],['SOUTH AMERICA',-59,12],['ASIA',91,-46],['AFRICA',18,-6],['OCEANIA',138,25],['EUROPE',36,-50],['Pacific Ocean',-139,5],['Atlantic Ocean',-33,-23],['Indian Ocean',77,20]];
const geoXY=(lon,y)=>[mx+(lon-geoState.x)*ppm,my+(y-geoState.y)*sy];
const mapPoint=(x,y)=>[geoState.x+(x-mx)/ppm,geoState.y+(y-my)/sy];
function fitScale(){return W/(360*max(W/360,H*.79/180))}
function metrics(){
 mx=W/2;my=(H-($(active===-1?'choices':'ticket').offsetHeight+H*.043))*.5+min(25,H*.035);
 let base=max(W/360,H*.79/180);
 ppm=base*geoState.z;
 sy=ppm*mix(1,1/max(.45,cos(geoState.y*PI/180)),clamp((geoState.z-1)/13));
 if(geoState.z<=1&&W/H<1.46)sy=min(sy,(2*my)/180);
 const limitX=max(0,180-W/2/ppm),l=-90+my/sy,r=90-(H-my)/sy;
 geoState.x=clamp(geoState.x,-limitX,limitX);
 geoState.y=l<r?clamp(geoState.y,l,r):my<90*sy?-90+my/sy:-5
}
function mapSize(){
 const overviewScale=!W||(!flight&&active<0&&!shelfCountry&&geoState.z<=fitScale()+.005);
 W=innerWidth;H=innerHeight;geoState.z=overviewScale?fitScale():max(fitScale(),geoState.z);dpr=min(devicePixelRatio,2,(touchDevice?1600:2400)/max(W,H));
 const w=Math.round(W*dpr),h=Math.round(H*dpr);
 if(geoCanvas.width!==w)geoCanvas.width=w;
 if(geoCanvas.height!==h)geoCanvas.height=h;
 metrics();refresh=true
}
function locate(code){
 const [x,y]=positions[code]||nations[code].center;
 return geoXY(x,y)
}
function identify(x,y){
 if(shelfCountry==='FUN')return '';
 let [a,b]=mapPoint(x,y);
 const mat=mp.getTransform();for(let c of atlasLabels)if(mp.isPointInPath(c.path,a*mat.a,b*mat.d,'evenodd'))return c.code;
 return ''
}
function centerOn(state){
 flight={from:{...geoState},to:state,at:performance.now()};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){geoState={...state};flight=null}
 refresh=true
}
function fitTrip(i){
 if(routes[i].code==='FUN'){flight=null;refresh=true;return}
 let points=shelfCountry==='FR'&&active<0?[1,14,15].flatMap(k=>routePaths[k]):routePaths[i],xx=points.map(a=>a[0]),yy=points.map(a=>-a[1]);
 let x=(min(...xx)+max(...xx))/2,y=(min(...yy)+max(...yy))/2;
 let avail=H-($('ticket').offsetHeight||88)-min(H*.14,94);
 let z=clamp(min(W*.62/(max(...xx)-min(...xx)),avail*.64*cos(y*PI/180)/(max(...yy)-min(...yy)))/max(W/360,H*.79/180),4,99);
 centerOn({x,y,z:localDiagram(i)?(i===7?30:18):z})
}
function hideFact(){$('countryTitle').hidden=!shelfCountry||active>=0;selected='';$('fact').hidden=true;refresh=true}
function country(code){
 if(shelfCountry==='FUN'&&code!=='FUN')return;
 if(paused){fitTrip(route);return}
 hideFact();if(!code)return;
 let playable=routes.findIndex(r=>r.code===code);if(playable>=0){openCountry(code);return}
 let n=nations[code];
 $('countryTitle').hidden=true;selected=code;$('fact').querySelector('img').src=n.flag;
 $('fact').querySelector('strong').textContent=n.name;
 $('fact').hidden=false;audioStart();tone(520);
 if(sound&&window.speechSynthesis){
 const local=speechSynthesis.getVoices().find(v=>v.localService&&/^en[-_]/.test(v.lang));
 if(local){speechSynthesis.cancel();let name=new SpeechSynthesisUtterance(n.name);name.voice=local;name.rate=.91;speechSynthesis.speak(name)}
 }
}
function overview(){
 if(paused){centerOn({...worldFocus,z:fitScale()});return}
 active=-1;shelfCountry='';showShelf();hideFact();$('choices').hidden=false;$('ticket').hidden=true;
 centerOn({...worldFocus,z:fitScale()})
}
function choose(i){
 hideFact();active=i;audioStart();tone(615);
 if(i===10&&route!==10){previousWeather=weather;weather=4}
 else if(i!==10&&route===10)weather=previousWeather;
 route=i;
 $('choices').hidden=true;$('ticket').hidden=false;
 shelfCountry=routes[i].code;$('countryTitle').hidden=true;
 $('ticket').style.setProperty('--accent',routeColors[i]);
 $('ticketTrain').src=$(routeCards[i]).querySelector('.preview').src;
 setup();fitTrip(i)
}
function zoom(f,x=mx,y=my){
 if(shelfCountry==='FUN')return;
 let a=mapPoint(x,y);flight=null;geoState.z=clamp(geoState.z*f,fitScale(),108);metrics();
 let b=mapPoint(x,y);geoState.x+=a[0]-b[0];geoState.y+=a[1]-b[1];refresh=true;
 if(geoState.z<=fitScale()+.005)overview()
}
let fingers=new Map(),initial=null,dragged=false;
function pinch(){
 const [a,b]=[...fingers.values()];return [hypot(a.x-b.x,a.y-b.y),(a.x+b.x)*.5,(a.y+b.y)*.5]
}
geoCanvas.onpointerdown=e=>{
 geoCanvas.setPointerCapture(e.pointerId);fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});flight=null;
 if(fingers.size===1){initial={x:e.clientX,y:e.clientY};dragged=false}else dragged=true
};
geoCanvas.onpointermove=e=>{
 const x=e.clientX,y=e.clientY;
 if(!fingers.has(e.pointerId)){
 if(e.pointerType==='mouse'){
 const c=identify(x,y);
 if(hover!==c){hover=c;geoCanvas.title=nations[c]?.name||'';refresh=true}
 }
 return
 }
 const prev=fingers.get(e.pointerId),before=fingers.size===2?pinch():null;
 fingers.set(e.pointerId,{x,y});
 if(hypot(x-initial.x,y-initial.y)>6)dragged=true;
 if(before){let p=pinch();zoom(p[0]/max(1,before[0]),p[1],p[2])}
 else if(dragged){geoState.x-=(x-prev.x)/ppm;geoState.y-=(y-prev.y)/sy;refresh=true}
};
geoCanvas.onpointerleave=()=>{hover='';refresh=true};
geoCanvas.onpointerup=e=>{
 fingers.delete(e.pointerId);
 if(!dragged)country(identify(e.clientX,e.clientY))
};
geoCanvas.onpointercancel=e=>fingers.delete(e.pointerId);
geoCanvas.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-clamp(e.deltaY,-150,150)*.0025),e.clientX,e.clientY)},{passive:false});
$('zin').onclick=()=>zoom(1.7);$('zout').onclick=()=>zoom(1/1.7);
$('whole').onclick=$('brand').onclick=$('countryTitle').onclick=overview;
$('map').onclick=()=>openCountry(routes[route].code);
$('dismiss').onclick=hideFact;
const mapFlag=code=>'<img alt="" class="flag" src="'+nations[code].flag+'">';
nations.FUN={flag:'data:image/svg+xml,'+encodeURIComponent(parkIcon),name:'Fun Rides'};
const funButton=document.createElement('button');
funButton.id='funButton';funButton.innerHTML=parkIcon+'Fun Rides';
funButton.onclick=()=>openCountry('FUN');
$('menu').append(funButton);
function showShelf(){
 funButton.hidden=!!shelfCountry;
 $('navpad').hidden=shelfCountry==='FUN';
 const ids=routes.map((r,i)=>i).filter(i=>routes[i].code===shelfCountry);
 const el=$('choices');el.classList.toggle('countries',!shelfCountry);
 el.style.setProperty('--cards',ids.length||nationIds.length);
 $('countryTitle').hidden=!shelfCountry;
 for(let i of nationIds)$('dest'+i).hidden=!!shelfCountry;
 routeCards.forEach((id,i)=>$(id).hidden=!ids.includes(i));
 if(shelfCountry)$('countryTitle').innerHTML=icon('nextI')+mapFlag(shelfCountry)+routes[ids[0]].name;
 refresh=true
}
function openCountry(code){
 if(paused)return;
 audioStart();tone(587);active=-1;shelfCountry=code;hideFact();
 $('choices').hidden=false;$('ticket').hidden=true;showShelf();
 const i=routes.findIndex(r=>r.code===code);
 if(code==='SE')centerOn({x:15.28,y:-58.67,z:min(27,27*W/H,45*H/W)});
 else fitTrip(i)
}
function updatePreview(i,src){
 $(routeCards[i]).querySelector('.preview').src=src;
 if($('dest'+i))$('dest'+i).querySelector('img').src=src;
 if(active===i)$('ticketTrain').src=src
}
for(const [i,r] of routes.entries()){
 const card=document.createElement('button');card.className='service';card.id=routeCards[i];
 card.style.setProperty('--accent',routeColors[i]);
 card.innerHTML='<img class="preview" alt=""><span class="destination"><span class="nation"><i></i>'+r.train+'</span><strong>'+r.stations[0]+' <span>→</span> '+r.stations.at(-1)+(i===4?' Zoo':'')+'</strong></span>';
 card.onclick=()=>choose(i);card.setAttribute('aria-label',r.name+' · '+r.train+' '+r.stations.join(', '));$('choices').append(card)
}
for(const i of nationIds){
 const r=routes[i],el=document.createElement('button');el.id='pin'+i;el.className='pin';
 el.style.setProperty('--accent',routeColors[i]);
 el.innerHTML=mapFlag(r.code)+r.name;
 el.onclick=()=>openCountry(r.code);$('pins').append(el);
 const countryCard=document.createElement('button');countryCard.id='dest'+i;countryCard.className='service';
 countryCard.innerHTML='<img class="preview" alt=""><span class="nation">'+el.innerHTML+'</span>';
 countryCard.onclick=el.onclick;$('choices').append(countryCard)
}
showShelf();
$('route').onclick=()=>fitTrip(route);
function stamp(text,x,y,ocean=false,wide=false){
 if(x<-20||y<0||x>W+20||y>H-25||x>W-175&&y<88||x<238&&y<80)return;
 const s=clamp(W*.011,11,19);
 mp.save();mp.textAlign='center';mp.textBaseline='middle';
 mp.font=(ocean?'italic 500 ':wide?'750 ':'650 ')+s+'px Segoe UI, sans-serif';
 mp.letterSpacing=wide?max(1,s*.14)+'px':'0px';
 let w=mp.measureText(text).width+14;
 if(labelsAt.some(b=>abs(b[0]-x)<(b[2]+w)/2&&abs(b[1]-y)<b[3]+s)){mp.restore();return}
 labelsAt.push([x,y,w,s*.58]);
 mp.lineJoin='round';mp.strokeStyle=ocean?'#19699a88':'#ffffef99';mp.lineWidth=2.9;
 mp.strokeText(text,x,y);mp.fillStyle=ocean?'#f2fcff':'#273f45';mp.fillText(text,x,y);mp.restore()
}
function routeLine(i){
 const path=routePaths[i].map(([x,y])=>geoXY(x,-y)),col=routeColors[i];
 mp.lineCap='round';mp.lineJoin='round';mp.beginPath();
 for(let [x,y] of path)mp.lineTo(x,y);
 for(let [size,color] of [[11,'#17243c45'],[9,'white'],[5,col]]){
 mp.lineWidth=size;mp.strokeStyle=color;mp.stroke()
 }
 let stopsHere=pointIds(i).map(j=>path[j]);
 for(let [j,[x,y]] of stopsHere.entries()){
 let s=clamp(W*.0155,13,22);
 mp.font='bold '+s+'px Segoe UI';mp.textAlign='center';mp.textBaseline='middle';
 let name=routes[i].stations[j],w=mp.measureText(name).width+s*1.52;
 let X=clamp(x,10+w/2,W-10-w/2),Y=y+((j===0)!==(i===8)?-1:1)*s*2.15;
 if(i===14){Y=y+(j?-1:1)*s*1.72}
 else if(j===1&&i===13){X=x-w*.8;Y=y+s*.81}
 else if(j===1&&i===4){X=clamp(x+w*.58,w/2+7,W-w/2-7);Y=y-s*2.35}
 else if(j===1){X=clamp(x+(i?1:-1)*(w/2+s*1.1),w/2+4,W-w/2-4);Y=y+(i===2?-s*2.35:i?s*1.78:0)}
 mp.shadowColor='#18253e66';mp.shadowBlur=10;mp.shadowOffsetY=3;
 mp.fillStyle=j===1?'white':'#102941';mp.beginPath();mp.roundRect(X-w/2,Y-s,X+w/2-(X-w/2),2*s,s*.63);mp.fill();
 mp.shadowBlur=mp.shadowOffsetY=0;mp.fillStyle=j===1?'#152f47':'white';mp.fillText(name,X,Y);
 labelsAt.push([X,Y,w,s*1.3]);mp.beginPath();mp.arc(x,y,j===1?6:9,0,PI*2);mp.fillStyle=col;mp.fill();mp.strokeStyle='#fff';mp.lineWidth=3.5;mp.stroke()
 }
}
function positionMarker(){
 const points=routePaths[route],ids=pointIds(route),j=max(0,stop-1);
 const f=clamp((pos-stops[j])/(stops[j+1]-stops[j]));
 const leg=points.slice(ids[j],ids[j+1]+1);
 const lengths=leg.slice(1).map(([x,y],j)=>hypot((x-leg[j][0])*cos(y*PI/180),y-leg[j][1]));
 const sum=n=>lengths.slice(0,n).reduce((a,b)=>a+b,0);
 let m=f*sum(),i=0;
 if(route===14){
  const [a,b]=channel;
  m=pos<a?sum(6)*pos/a:pos<b?mix(sum(6),sum(7),(pos-a)/(b-a)):mix(sum(7),sum(),(pos-b)/(stops[1]-b))
 }
 while(i<lengths.length-1&&lengths[i]<m){m-=lengths[i++]}
 let t=clamp(m/lengths[i]);
 let [x,y]=geoXY(mix(leg[i][0],leg[i+1][0],t),-mix(leg[i][1],leg[i+1][1],t));
 mp.save();mp.translate(x,y);
 mp.fillStyle='#ffcf38';mp.strokeStyle='#112941';mp.lineWidth=2.7;
 mp.beginPath();mp.arc(0,0,17,0,PI*2);mp.fill();mp.stroke();
 mp.fillStyle='#152a3a';mp.beginPath();mp.roundRect(-8,-11,16,17,4);mp.fill();
 mp.fillStyle='#fff';mp.fillRect(-6,-8,12,6);mp.fillRect(-5,1,3,2);mp.fillRect(2,1,3,2);
 mp.beginPath();mp.moveTo(-7,10);mp.lineTo(-4,6);mp.lineTo(4,6);mp.lineTo(7,10);mp.stroke();mp.restore()
}
function locationMap(){
 if(menu||$('finish').open)return;
 endCall();release();paused=true;active=route;hideFact();hover='';
 $('menu').hidden=false;$('menu').classList.add('paused');$('cab').hidden=true;$('resume').hidden=false;
 if(ac)ac.suspend();
 mapSize();fitTrip(route)
}
function resumeRide(){
 paused=false;$('menu').hidden=true;$('menu').classList.remove('paused');
 $('cab').hidden=false;$('resume').hidden=true;flight=null;
 if(sound&&ac)ac.resume()
}
$('resume').onclick=resumeRide;
$('status').onclick=locationMap;
$('status').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();locationMap()}};
function pins(){
 for(const i of nationIds){
 let el=$('pin'+i);el.hidden=active>=0||!!shelfCountry||geoState.z>5;
 if(el.hidden)continue;
 let [x,y]=geoXY(routePaths[i][0][0],-routePaths[i][0][1]);
 if(x<0||y<0||x>W||y>H){el.hidden=true;continue}
 let w=el.offsetWidth,h=el.offsetHeight;
 let tiny=W<620,pad=tiny?10:21;
 let left=clamp(x+((i===1||i===2)?-w-pad:pad),7,W-w-7);
 let top=clamp(y+({0:-h-8,1:6,2:-h-4,3:10,7:9,8:-h-8,12:7,13:10})[i],7,H-h-6);
 if(i===12||i===7&&W<=H*1.25)left=clamp(x-w-pad,7,W-w-7);
 if(i===12&&W<=H)top=y+h+6;
 if(i===7&&W<=H)left=clamp(x-w*.69,7,W-w-7);
 if(i===13&&W<=H*1.25){left=clamp(x-w-pad,7,W-w-7);top=y+max(h+21,51)}
 if(i===8&&W<=H)top=clamp(y-h-24,7,H-h-6);
 if(i===2&&W<700)left=clamp(left-20,6,W-w-45);
 if(i===3&&tiny)top+=5;
 el.style.left=left+'px';el.style.top=top+'px';
 labelsAt.push([left+w/2,top+h/2,w,h/2+6]);
 mp.beginPath();mp.moveTo(x,y);mp.lineTo(left+w/2,top+h/2);
 mp.lineWidth=5;mp.strokeStyle='white';mp.stroke();
 mp.strokeStyle=routeColors[i];mp.lineWidth=2.4;mp.stroke();
 mp.beginPath();mp.arc(x,y,7,0,PI*2);mp.fillStyle=routeColors[i];mp.fill();mp.strokeStyle='white';mp.lineWidth=3;mp.stroke()
 }
}
function paintMap(ms){
 if(!refresh&&!flight)return;
 if(flight){
 let t=clamp((ms-flight.at)/790),k=t*t*(3-2*t);
 for(let key of ['x','y','z'])geoState[key]=mix(flight.from[key],flight.to[key],key==='z'?k*k:k);
 if(t>=1)flight=null
 }
 metrics();labelsAt=[];refresh=false;
 mp.save();mp.setTransform(dpr,0,0,dpr,0,0);
 if(shelfCountry==='FUN'){
  for(const i of nationIds)$('pin'+i).hidden=true;
  parkMap();if(active>=9)diagram(active);mp.restore();return
 }
 let backdrop=mp.createLinearGradient(0,0,0,H);backdrop.addColorStop(0,'#386893');backdrop.addColorStop(.59,'#85bcd6');backdrop.addColorStop(1,'#c7e1ef');mp.fillStyle=backdrop;mp.fillRect(0,0,W,H);
 mp.save();mp.translate(mx-geoState.x*ppm,my-geoState.y*sy);mp.scale(ppm,sy);
 if(relief.naturalWidth){mp.imageSmoothingQuality='medium';mp.drawImage(relief,-180,-90,360,180);if(geoState.z<=1.55&&W/H>1.3)mp.drawImage(relief,0,relief.height-3,relief.width,3,-180,89.97,360,150)}
 mp.strokeStyle='#ffffff2d';mp.lineWidth=.55/ppm;
 for(let x=-180;x<180;x+=15){mp.beginPath();mp.moveTo(x,-90);mp.lineTo(x,90);mp.stroke()}
 for(let y=-75;y<90;y+=15){mp.beginPath();mp.moveTo(-180,y);mp.lineTo(180,y);mp.stroke()}
 mp.lineWidth=(geoState.z>3?.95:.63)/ppm;mp.strokeStyle='#ffffffa3';mp.lineJoin='round';
 for(let c of atlasLabels){
 if(c.code===selected||c.code===hover||routes.some(r=>r.code===c.code)){
 mp.fillStyle=c.code===selected?'#ffbf2c9c':c.code===hover?'#ffffa15a':geoState.z>5?'#ffde6f22':c.code==='SE'?'#028aff66':c.code==='IT'?'#19884666':'#f2415652';mp.fill(c.path,'evenodd')
 }
 mp.stroke(c.path)
 }
 if(geoState.z>3.5){
 mp.lineWidth=1.1/ppm;mp.strokeStyle='#4d9acaaa';mp.stroke(rivers);mp.fillStyle='#62a3c6';mp.fill(lakes,'evenodd')
 }
 mp.restore();
 if(!flight){
 pins();
 if(geoState.z<1.66){
 if(ppm>2.2)for(let [label,x,y] of wideLabels)stamp(label,...geoXY(x,y),label.endsWith('Ocean'),true)
 }else{
 if(active>=0&&geoState.z>3.5){
 if(!localDiagram(active))routeLine(active);
 const nearby=active===14?[['Lille',3.08,50.63],['Calais',1.85,50.96],['Kent',.48,51.22],['Amiens',2.3,49.89]]:active===13?[['Tsavo',38.36,-2.63],['Malindi',40.12,-3.22],['Nakuru',36.08,-.3]]:active===2?[['Kyoto',135.76,35.01],['Yokohama',139.64,35.44],['Hamamatsu',137.74,34.71],['Mt Fuji',138.73,35.36],['Kobe',135.19,34.69]]:active===3?[['Verona',10.99,45.43],['Bologna',11.34,44.49],['Venice',12.33,45.44],['Pisa',10.4,43.72],['Siena',11.33,43.32],['Naples',14.27,40.86]]:active===1?[['Rennes',-1.68,48.11],['Angers',-.55,47.47],['Tours',.69,47.39],['Chartres',1.49,48.44],['Caen',-.37,49.18],['Orléans',1.91,47.9],['Bordeaux',-.58,44.84],['Rouen',1.1,49.44],['Lyon',4.84,45.76]]:[['Örebro',15.21,59.27],['Uppsala',17.64,59.86],['Oslo',10.75,59.91],['Västerås',16.54,59.61],['Jönköping',14.16,57.78],['Linköping',15.62,58.41],['Karlstad',13.5,59.38],['Kalmar',16.36,56.67],['Malmö',13,55.6],['Borlänge',15.43,60.48]];
 for(let [name,x,y] of nearby){let [X,Y]=geoXY(x,-y);stamp(name,X,Y-11)}
 }
 for(let c of atlasLabels){
 if(c.area*ppm*sy<2200||c.code===selected||c.code===routes[active]?.code)continue;
 let [x,y]=locate(c.code);if(x>0&&x<W&&y>0&&y<H&&identify(x,y)===c.code)stamp(c.name,x,y)
 }
 }
 }else{for(const i of nationIds)$('pin'+i).hidden=true}
 if(!flight){
  if(active<0&&shelfCountry)countryLines();
  if(localDiagram(active))diagram(active);
  else if(paused)positionMarker()
 }
 mp.restore()
}
addEventListener('resize',mapSize);
relief.onload=()=>refresh=true;relief.src=touchDevice?tabletReliefURL:reliefURL;
mapSize()
