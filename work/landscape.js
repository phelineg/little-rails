// A tileable mipmapped noise field for stone, foliage, water and sky.
const gritPixels=Uint8Array.from({length:256*256},()=>rand()*256);
let grit,skyProgram;
function initSky(){
grit=gl.createTexture();
gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,grit);
gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,256,256,0,gl.RED,gl.UNSIGNED_BYTE,gritPixels);
gl.generateMipmap(gl.TEXTURE_2D);gl.activeTexture(gl.TEXTURE0);
skyProgram=program(`
out vec2 screen;
void main(){
 screen=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 gl_Position=vec4(screen,.99999,1.);
}`,`
in vec2 screen;
uniform vec3 X,Y,Z,skyState;
uniform float nordic;
float star(vec2 uv){
 vec2 cell=floor(uv);
 float a=fract(52.982*fract(dot(cell,vec2(.06711056,.00583715))));
 return step(.959,a)*(1.-smoothstep(.0,.21,length(fract(uv)-.5)))*(.25+.75*fract(a*47.));
}
uniform float time,rain,storm,flash,boltX,mist;
float jag(float y){
 return .096*sin(y*13.)+.045*sin(y*48.)+.019*sin(y*124.)+.009*cos(y*273.)+.004*sin(y*488.);
}
uniform sampler2D field;
out vec4 sky;
float noiseAt(vec2 xy){return texture(field,xy).r;}
void main(){
 vec3 n=normalize(Z+screen.x*X+screen.y*Y);
 float y=max(.001,n.y);
 vec3 sun=normalize(vec3(.503,.791,-.346));
 float glare=pow(max(0.,dot(n,sun)),6.);
 vec3 horizon=mix(vec3(.85,.91,.94),vec3(.69,.73,.77),rain);
 vec3 top=mix(vec3(.16,.42,.71),vec3(.28,.34,.41),rain);
 vec3 base=mix(horizon,top,1.-exp(-y*3.2));
 vec2 uv=n.xz*(.018/(y+.04))+time*.00025;
 float f=noiseAt(uv)*.51+noiseAt(uv*2.15)*.27+noiseAt(uv*4.74)*.13+noiseAt(uv*10.8)*.055+noiseAt(uv*24.)*.035;
 float mass=smoothstep(.48-.15*rain,.655-.11*rain,f);
 vec3 cloud=mix(vec3(1.,.992,.96),vec3(.77,.81,.87),smoothstep(.59,.84,f))*mix(1.,.72,rain);
 base=mix(base,cloud,mass*smoothstep(.012,.19,y));
 base+=vec3(.23,.18,.12)*glare*(1.-rain);
 if(storm>0.){
  float billows=noiseAt(uv*.74+time*.0013)*.52+f*.48;
  vec3 bank=mix(vec3(.085,.128,.202),vec3(.37,.445,.56),smoothstep(.43,.69,billows));
  base=mix(vec3(.398,.46,.564),bank,smoothstep(.01,.34,y));
  if(flash>0.){
   float h=screen.y,x=screen.x-boltX;
   float path=x-.18*h-jag(h+boltX)*.53;
   float fork=path+max(0.,.61-h)*.63+.032*sin(43.*(h-.61));
   float spark=1.-smoothstep(.001,.006,abs(path));
   spark+=.68*(1.-smoothstep(.0007,.003,abs(fork)))*smoothstep(.31,.6,h)*step(h,.61);
   float glow=exp(-abs(path)*48.)*.47+exp(-abs(x)*3.)*.45;
   base+=vec3(.71,.81,1.)*flash*(spark+glow)*smoothstep(-.05,.09,h);
  }
 }
 float night=skyState.x,amber=skyState.y;
 float clear=1.-rain*.91;
 float elevation=n.y;
 vec3 moonDir=normalize(vec3(1.,.276,.387));
 float disc=length(n-moonDir);
 if(amber>0.){
  float morning=skyState.z;
  vec3 horizon=mix(vec3(1.,.46,.21),vec3(1.,.737,.544),morning);
  vec3 dusk=mix(horizon,mix(vec3(.24,.23,.51),vec3(.31,.44,.78),morning),smoothstep(.01,.5,y));
  dusk=mix(dusk,mix(vec3(.94,.48,.41),vec3(.467,.33,.514),smoothstep(.545,.679,f)),mass*.84);
  float radius=length(n-normalize(vec3(1.,.108,mix(-.27,.345,morning))));
  dusk+=vec3(.67,.45,.16)*exp(-radius*5.25)+vec3(1.,1.,.7)*(1.-smoothstep(.038,.041,radius));
  base=mix(base,dusk,amber*(.33+.67*clear));
 }
 if(night>0.){
  vec3 dark=mix(vec3(.126,.218,.36),vec3(.017,.036,.122),1.-exp(-y*6.));
  vec2 dome=n.xz/(1.+y);
  float stars=star(dome*116.)+.57*star(dome*203.+.438);
  dark+=stars*clear*smoothstep(.04,.21,y);
  if(nordic>.5&&clear>.3){
   float u=n.z+.14*n.x;
   float a=y-.238-.064*sin(7.*u+time*.078)-.043*cos(12.*u-time*.09);
   float band=exp(-abs(a)*10.)*smoothstep(-.043,.016,a);
   float rays=.46+.44*noiseAt(vec2(u*.88,time*.003))+.12*sin(167.*u);
   dark+=mix(vec3(.015,.68,.424),vec3(.344,.135,.82),smoothstep(.034,.228,a))*band*rays*clear;
  }
  dark+=vec3(.23,.341,.51)*exp(-disc*15.);
  dark+=vec3(.99,.961,.8)*(1.-smoothstep(.033,.035,disc))*clear;
  dark=mix(dark,vec3(.097,.154,.247)+.07*f,clamp(mass*(.64+.23*rain)+.17*rain,0.,.95));
  base=mix(base,dark,night*(1.-flash*.83));
 }
 sky=vec4(mix(base,vec3(.812,.855,.878),mist*(.98-.3*smoothstep(.0,.48,n.y))),1.);
}`);
}
function drawSky(eye,X,Y,Z,fx,fy,weather){
 p=skyProgram;gl.useProgram(p);gl.bindVertexArray(null);gl.disable(gl.DEPTH_TEST);
 lightingUniforms();u3('X',mul(X,1/fx));u3('Y',mul(Y,1/fy));u3('Z',Z);
 gl.uniform1i(loc('field'),2);gl.uniform1f(loc('time'),time);gl.uniform1f(loc('rain'),[0,1,.62,1,0,.4][weather]);
 gl.uniform1f(loc('mist'),weather===5?1:0);
 gl.uniform1f(loc('storm'),weather===3?1:0);gl.uniform1f(loc('flash'),boltLight);gl.uniform1f(loc('boltX'),boltSide);
 gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.DEPTH_TEST)
}
// Eight foliage cutouts in the bottom half of the existing atlas. Branches
// and clusters share their silhouette in the main view and the shadow map.
function canopy(){
 const saved=seed;
 seed=1777;
 const winter=weather===2;
 const colors=[
  ['244933','396b36','6a913b','a6b858'],['243d2a','436623','709f3b','b0c35b'],
  ['102d2b','17422f','2b6042','538058'],['183937','235548','346e57','649366'],
  ['23452e','397b55','74a76b','adc982'],['403e1d','62642a','8a9039','b6b956'],
  ['a84565','d97896','f6b6c8','ffedf2'],['2b501d','558125','80a635','abbe5e']
 ];
 for(let tile=0;tile<8;tile++){
  const c=winter?['374d51','90a4a8','d6e0e5','fbfcff']:colors[tile];
  const bark=tile===4?'#837763':'#533f32';
  ctx.save();ctx.translate(tile%4*512+256,1024+Math.floor(tile/4)*512+496);
  ctx.beginPath();ctx.rect(-251,-474,502,486);ctx.clip();
  ctx.lineCap='round';
  function line(a,b,x,y,w,color=bark){
   ctx.strokeStyle=color;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(x,y);ctx.lineWidth=w;ctx.stroke()
  }
  function leaf(x,y,w,h,ang,col){
   ctx.fillStyle='#'+col;ctx.beginPath();ctx.ellipse(x,y,w,h,ang,0,PI*2);ctx.fill()
  }
  function crown(x,y,r){
   const fold=tile===4?.76:tile===5?.51:1;
   for(let j=0;j<6;j++){
    const a=rand()*6.28,d=r*sqrt(rand())*.86;
    const px=x+d*cos(a),py=y+d*sin(a)*fold;
    leaf(px,py,r*.38,r*.36*fold,a*.06,c[j<3?0:1]);
    for(let i=0;i<45;i++){
     const t=rand()*2*PI,u=r*sqrt(rand())*.64,dx=u*cos(t),dy=u*sin(t);
     let k=clamp(Math.floor(1.43+rand()*1.36-dy/r*2.7+dx/r*.47-.36),0,3);
     const l=r*(.048+rand()*.125);
     leaf(px+dx,py+dy*fold,l,tile===4?l*.31:l*.64,tile===4?1.31+sin(t)*.43:t,c[k])
    }
   }
  }
  if(tile===2||tile===3){
   line(0,0,0,-445,13);
   for(let j=0;j<84;j++){
    let t=j/84,y=-77-365*t,s=j%2?1:-1;
    const width=(tile===2?158:105)*(1-t*.91)*(.59+rand()*.49),sag=(tile===2?46:32)*(1-t)-26;
    line(0,y,width*s,y+sag,4*(1-t)+.9);
    for(let i=0;i<47;i++){
     let f=rand(),x=width*f*s,Y=y+f*sag+rand()*14;
     line(x,Y,x+s*(4+9*rand()),Y+rand()*(26-16*t)-9,4+rand()*3,'#'+c[Math.floor(rand()*2)]);
     leaf(x,Y-4,5+rand()*12,2+rand()*4,s*.4,c[1+Math.floor(rand()*2.49)])
    }
   }
  }else if(tile<2){
   let lean=tile===1?-31:16;
   for(let i=0;i<5;i++)line((rand()-.5)*34,0,lean*.36,-121,7+i);
   line(lean*.36,-121,lean,-291,12);
   for(let k=0;k<14;k++){
    const s=k%2?-1:1,theta=(k+rand()*.5)/14;
    const x=lean*.38+s*(153-124*theta)*(.58+rand()*.52),y=-166-theta*224;
    const b=lean*.36+s*rand()*40;
    line(lean*.36,-107-76*theta,b,y*.71,8-rand()*3);line(b,y*.71,x,y,4);
    crown(x,y,39+rand()*36);crown(x*.74,y-24,45+rand()*25)
   }
  }else{
   for(let i=0;i<24;i++){
    let a=i*2.4,r=sqrt(rand());
    crown(168*r*cos(a),-234+154*r*sin(a),42+rand()*42)
   }
  }
  ctx.restore()
 }
 seed=saved
}
function frond(tile,x,y,z,w,h,angle){
 const u=(tile%4)*.25+.002,U=u+.246,v=.5+Math.floor(tile/4)*.25+.002,V=v+.246;
 const a=w*.5*cos(angle),b=w*.5*sin(angle);
 const A=[x-a,y+h,z-b],B=[x+a,y+h,z+b],C=[x+a,y,z+b],D=[x-a,y,z-b];
 tri('ffffff',A,B,C,[[u,v],[U,v],[U,V]]);
 tri('ffffff',C,D,A,[[U,V],[u,V],[u,v]])
}
function woodland(x,z,h,fir){
 const q=sin(x*21.317+z*13.333),a=q*.91;
 const tile=h<2.1?7:(fir?2:0)+(q>0?1:0);
 const w=h*(fir?.91:1.04)+h*.115*sin(x);
 // Rotate the planes independently from the rails so the rows don't line up.
 for(let i=0;i<2;i++)frond(tile,x,-.796,z,w,h,a+PI*i/2);
 if(h>4&&abs(z-bend(x))<37){
  rod('543e30',[x,-.755,z],[x,h*.326,z],h*.024,h*.012,6);
  frond(tile,x,-.67,z,w*.87,h*.924,a+2.42)
 }
}
function verge(x,au=false,kenya=false){
 if(weather===2)return;
 if(places[route].some(([u,type])=>abs(x-u)<46&&['scooter','sports','tractor'].includes(type)))return;
 const saved=seed;
 seed=Math.imul(x+13711,9373);
 const w=kenya?['cea64e','e6c46d','a59439']:au?['90bb56','448448','76a346']:['96ae4e','8aa348','6c903e'];
 for(let s of [-1,1]){
  // Low scrub underneath the tree line. Keep the discovery areas and tracks clear.
  if(!reserveLookout(x)&&!(kenya&&x>2820)&&route!==8){
   for(let i=0;i<5;i++){
    const a=x-9+rand()*18,z=bend(a)+s*((s<0&&!au&&!kenya?11:6)+rand()*8),r=.62+rand()*1.08;
    for(let q of [0,1.58])frond(kenya?5:7,a,-.694,z,r*1.78,r,1.2*sin(a)+q)
   }
  }
  if((route<2||au)&&!reserveLookout(x)){
   for(let j=0;j<7;j++){
    let u=x-9+rand()*18,v=bend(u)+s*(au?29+rand()*14:42+rand()*17);
    let h=au?11+rand()*10:4+rand()*8;
    frond(au?4:route===0?2:1,u,-.699,v,h*.97,h,.37*sin(u));
    frond(au?4:route===0?3:0,u,-.699,v,h*.93,h*.96,1.73+.34*sin(u))
   }
  }
  const base=(au||kenya||route===8?3.37:s<0?8.47:3.34);
  for(let j=0;j<32;j++){
   const u=x-10+20*rand(),z=bend(u)+s*(base+rand()**2*5.7);
   const y=-.615,r=.087+rand()*.318;
   for(let i=0;i<6;i++){
    const t=i*2.4,l=r*(.52+rand()),dx=l*cos(t),dz=l*sin(t);
    const a=[u+dx*.33,y,z+dz*.33],b=[a[0]+.048,y,a[2]+.018],top=[u+dx,y+l,z+dz];
    tri(w[i%3],a,b,top)
   }
   if(!kenya&&j%6===0){
    const c=au?'ffe1a0':route===1?'df372e':route===3?'c496e6':j%4?'ffe683':'fff9df';
    for(let k=0;k<3;k++){
     const p=u+k*.139,h=y+.184+rand()*.25;
     tri('61913a',[p-.024,y,z],[p+.021,y,z],[p,h,z]);
     for(let q=0;q<4;q++){
      let a=q*PI/2;
      tri(c,[p,h,z],[p+.065*cos(a),h+.063*sin(a),z+.025],[p+.068*cos(a+1.23),h+.065*sin(a+1.23),z-.026])
     }
    }
   }
  }
 }
 seed=saved
}
const spans=[[360,600],[2850,3070],[3950,4150]],farms=[880,3370];
function railwaySignal(){
 let body=mesh(()=>{
  rod('919a95',[0,-.7,0],[0,4.35,0],.106);
  box('16202b',0,4.12,0,.39,2.25,.84);
  for(let i=0;i<3;i++){
   let y=4.79-i*.67;
   rod('0c161b',[-.27,y,0],[-.18,y,0],.28);
   box('14202b',-.36,y+.278,0,.52,.06,.65)
  }
  box('e7e5d4',0,1.98,0,.28,.66,.42);
  box('827d75',0,-.26,0,.76,.76,.78)
 });
 return {body,lamps:['ff4126','ffef4f','16ff77'].map(c=>mesh(()=>rod(c,[-.28,0,0],[-.318,0,0],.205,.205,16)))}
}
let sig,tunnel,indicator;
function infrastructure(){
 sig=railwaySignal();
 tunnel=mesh(()=>{
 for(let i=0;i<12;i++){
 let a=i*PI/12,b=a+PI/12;
 let edge=(t,x,r)=>[x,1.28+sin(t)*r,-2.61+cos(t)*r];
 for(let x of [0,260]){
 let A=edge(a,x,7.15),B=edge(b,x,7.15),C=edge(b,x,18),D=edge(a,x,18);
 quad('756f66',A,B,C,D);quad('b8ad96',edge(a,x-.07,7.15),edge(b,x-.07,7.15),edge(b,x-.07,7.7),edge(a,x-.07,7.7))
 }
 quad('504e49',edge(a,0,7.15),edge(b,0,7.15),edge(b,260,7.15),edge(a,260,7.15));
 quad('617449',edge(a,0,18),edge(b,0,18),edge(b,260,18),edge(a,260,18))
 }
 for(let s of [-1,1]){
 box('504e49',130,.36,-2.61+s*7.31,260,2.1,.37);
 box('5b6848',130,.36,-2.61+s*12.69,260,2.16,10.69);
 for(let j=5;j<260;j+=14)box('fff173',j,3.54,-2.61+s*6.58,2.43,.17,.22)
 }
 });
 indicator=mesh(()=>{
 rod('696e72',[0,-.6,0],[0,2.64,0],.06);
 box('f1f0dc',0,2.51,0,.11,1.33,.58);
 for(let y of [2.28,2.75])box('2a353d',-.065,y,0,.03,.18,.58)
 })
}
function showSignals(x){
 for(let st of stops)for(let offset of [26,-285,-640]){
 let u=st+offset;
 if(abs(u-x)>245||u<0)continue;
 let a=slope(u),z=bend(u)+3.32,red=offset===26&&st>=pos-1&&st===stops[stop]&&phase!=='ready';
 let idx=red?0:offset===-285&&pos<st?1:2;
 draw(sig.body,u,0,z,a);
 draw(sig.lamps[idx],u,4.79-idx*.67,z,a)
 }
 if(x>1150&&x<1920)draw(tunnel,1420);
 for(let u of [280,710,1280,1840,2600,3200,3830,4320])if(abs(x-u)<200)draw(indicator,u,0,bend(u)+3.1)
}
