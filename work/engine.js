'use strict';
const $=s=>document.getElementById(s), PI=Math.PI, {sin,cos,hypot,min,max,abs,sqrt}=Math;
const clamp=(v,l=0,h=1)=>max(l,min(h,v)),mix=(a,b,t)=>a+(b-a)*t;
const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,n)=>a.map(v=>v*n);
const unit=a=>mul(a,1/(hypot(...a)||1)),cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
let seed=55;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const pick=a=>a[Math.floor(rand()*a.length)];
const touchDevice=navigator.maxTouchPoints>0;
const gl=$('scene').getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:false});
if(!gl){$('fallback').hidden=false;throw Error("WebGL 2 unavailable")}
function program(v,f){
 let p=gl.createProgram();
 for(let [type,src] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
 let sh=gl.createShader(type);gl.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+src);gl.compileShader(sh);
 if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
 gl.attachShader(p,sh);gl.deleteShader(sh)}
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 return p
}
const baseShader=`
layout(location=0) in vec3 position;
layout(location=1) in vec3 norm;
layout(location=2) in vec3 color;
layout(location=3) in vec2 uv;
uniform vec3 move,focus;
uniform vec2 rot,spin;
vec3 turn(vec3 p){p.xy=vec2(dot(p.xy,vec2(spin.x,-spin.y)),dot(p.xy,spin.yx));return vec3(p.x*rot.x-p.z*rot.y,p.y,p.z*rot.x+p.x*rot.y);}
uniform float breeze;
vec3 scenePoint(){
 vec3 p=turn(position)+move;
 // Only the upper vertices of foliage cards move, in both rendering passes.
 if(uv.x>=0.&&uv.y>.5&&fract(uv.y*4.)<.1&&breeze>0.){
   float t=breeze+.35*p.x+.13*p.z;
   p.x+=clamp(position.y*.013,.012,.137)*(sin(t)+.37*sin(2.1*t));
 }
 return p;
}
vec3 lightSpace(vec3 p){
 p-=focus;
 return vec3(dot(p,vec3(.5665,0.,.824)),dot(p,vec3(-.652,.611,.448)),dot(p,vec3(-.503,-.791,.346))*.43)/37.;
}`;
let shadowProgram,mainProgram,p,depth,fb,tex;
const sz=touchDevice?1024:2048;
const atlas=document.createElement('canvas'),ctx=atlas.getContext('2d');
atlas.width=atlas.height=sz;
ctx.scale(sz/2048,sz/2048);
// All of these handles become invalid together when WebGL is interrupted.
function initRenderer(){
shadowProgram=program(baseShader+`
out vec2 coord;void main(){coord=uv;gl_Position=vec4(lightSpace(scenePoint()),1.);}`,`in vec2 coord;uniform sampler2D labels;void main(){if(coord.y>.5&&(coord.y<.515||texture(labels,coord).a<.45))discard;}`);
mainProgram=program(baseShader+`
uniform vec3 eye,X,Y,Z;
uniform vec2 lens;
uniform float fogScale;
out vec3 N,C,S,P;
out vec2 T;
void main(){
 P=scenePoint(); N=turn(norm); C=color; T=uv;
 if(uv.x< -2.5)T.y=position.x;
 S=lightSpace(P)*.5+.5;
 vec3 rel=P-eye;
 float d=dot(rel,Z);
 // Increase depth precision for small markings in the full-length view.
 float nearZ=fogScale<.5?1.8:.10;
 float f=(720.+nearZ)/(720.-nearZ);
 gl_Position=vec4(dot(rel,X)*lens.x,dot(rel,Y)*lens.y,f*d-(f+1.)*nearZ,d);
}`,`
in vec3 N,C,S,P;
in vec2 T;
uniform highp sampler2DShadow depth;
uniform sampler2D labels;
uniform vec3 eye,haze,front,skyState;
uniform float stationX,underground;
uniform vec2 channelEnds;
uniform vec2 heading;
uniform float occupancy;
uniform float oldTunnel,lamps,wet,storm,flash,clockTime,tailEnd,fogScale;
uniform sampler2D grain;
float noiseAt(vec2 xy){return texture(grain,xy).r;}
out vec4 outColor;
void main(){
 vec3 n=normalize(gl_FrontFacing?N:-N);
 vec3 v=eye-P;float d=length(v);v/=d;
 float nd=max(dot(n,vec3(.503,.791,-.346)),0.);
 float sh=1.;
 float border=max(abs(S.x-.5),abs(S.y-.5));
 if(border<.499 && nd>.0){
    float z=S.z-.0005-.0009*(1.-nd);
    vec2 k=vec2(.00039,0);
    sh=(texture(depth,vec3(S.xy+k.xy,z))+texture(depth,vec3(S.xy-k.xy,z))+texture(depth,vec3(S.xy+k.yx,z))+texture(depth,vec3(S.xy-k.yx,z)))*.25;
    sh=mix(sh,1.,smoothstep(.41,.499,border));
 }
 if(T.x< -1.46&&T.x> -1.49){
   float f=T.y;
   float cloud=noiseAt(P.xz*.011+P.yy*.018-clockTime*.006);
   float mass=smoothstep(.04,1.,abs(dot(v,n)))*(1.-f)*(.23+.3*cloud);
   vec3 tint=mix(vec3(.48,.53,.58),vec3(.95,.97,1.),smoothstep(.0,.56,f));
   outColor=vec4(tint*(.94+.16*cloud-.23*storm),mass);
   return;
 }
 float insideGlow=0.;
 vec3 col=C;
 if(T.x>=0.){
    vec4 ink=texture(labels,T);
    if(ink.a<.45||(T.y>.5&&T.y<.515))discard;
    col=ink.rgb;if(T.y>.5)col*=.95+.13*sin(P.x*5.+P.z*8.);
 }
 float lit=nd*sh*(1.-.78*wet);
 vec3 ambient=vec3(.692,.747,.824)+n.y*.084+wet*vec3(-.13,-.11,-.085);
 vec3 c=col*(ambient+vec3(.465,.419,.348)*lit);
 c+=vec3(.045,.033,.014)*pow(max(0.,dot(n,normalize(vec3(.503,.791,-.346)+v))),16.)*sh;
 if(C.b>.37 && C.r<.29 && C.g<.49 && T.x<0.)c+=vec3(.17,.28,.33)*pow(1.-max(0.,dot(n,v)),3.);
 if(T.x< -1.5){
   // Train materials: enamel, brushed stainless steel and laminated glass.
   float sky=clamp(.52+n.y*.49,0.,1.);
   vec3 refl=reflect(-v,n);
   float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
   float glint=pow(max(0.,dot(refl,vec3(.503,.791,-.346))),42.);
   vec3 env=mix(vec3(.20,.24,.21),vec3(.81,.88,.94),smoothstep(-.19,.1,refl.y));
   env=mix(env,vec3(.32,.54,.73),smoothstep(.15,.83,refl.y));
   float exposed=.61+.39*sh;
   float ao=smoothstep(.04,1.43,P.y);
   c=col*(vec3(.50,.54,.6)+sky*.34+vec3(.42,.39,.33)*lit)*(.67+.33*ao);
   bool pane=T.x< -2.5;
   if(pane)col=vec3(.074,.141,.205);
   float glass=step(.09,col.b-col.r)*step(col.r,.175)*step(col.b,.56);
   if(glass>.5){
     vec2 skyUV=refl.xz*(.018/(max(.015,refl.y)+.04))+clockTime*.00025;
     float band=noiseAt(skyUV);
     float cloud=smoothstep(.43,.71,band*.64+noiseAt(skyUV*3.)*.36);
     env=mix(env,vec3(.85,.89,.92),cloud*.63);
     float trees=smoothstep(.025,.076,refl.y-.164*band);
     vec3 reflectance=mix(vec3(.041,.077,.092)+band*vec3(.11,.15,.13),env,trees);
     float high=smoothstep(1.7,3.55,P.y);
     c=col*.48+reflectance*(.26+.39*rim+.15*band+.16*high)*exposed;
     c+=.11*high*vec3(.51,.68,.85);
     c+=.045*vec3(.21,.5,.75)*(1.+sin(P.y*6.));
     if(pane){
       float seat=(T.y-.23*dot(v.xz,vec2(n.z,-n.x)))*1.12;
       float center=T.y-(C.x-.5)*C.z*1.835;
       float row=step(fract(abs(center)*1.887+.31),occupancy);
       float u=.5*row+.5*fract(seat*.125);
       float y=clamp(1.-C.y+.26*v.y,.045,.952);
       vec3 inside=textureLod(labels,vec2(u,(902.+y*88.)/2048.),clamp(log2(d*.054),0.,3.)).rgb;
       insideGlow=.07+inside.r*.69;
       float edge=smoothstep(0.,.07,min(min(C.x,1.-C.x),min(C.y,1.-C.y)));
       c=mix(c*.63,c*.74+inside*vec3(.54,.55,.55)*(1.-.84*rim),edge);
       c+=.125*vec3(.83,.94,1.)*smoothstep(.781,.795,C.y);
     }
     if(wet>.85&&d<26.){
       float drops=noiseAt(vec2(P.x+P.z,P.y*.53+clockTime*.031)*.233);
       c+=vec3(.19,.21,.23)*smoothstep(.72,.93,drops);
     }
   }else{
     float metal=step(.34,col.r)*step(abs(col.b-col.r),.118);
     float shine=noiseAt(P.xz*.0006+refl.xz*.038);
     float polish=smoothstep(.13,.32,col.r)*(.84-.55*smoothstep(.68,.95,col.r));
     float streak=1.-smoothstep(.0,.034,abs(refl.y-.1+.09*shine));
     c+=env*(.031+metal*.039+rim*.22+polish*(.038+streak*.165))*exposed*ao;
     c*=.992+.021*noiseAt(P.xz*.245+P.yy*.35);
     c+=glint*vec3(.57,.48,.41)*exposed;
   }
   if(col.r>.97&&col.g>.64&&col.b<.31&&P.y>2.2)c+=vec3(.33,.19,.04);
   if(col.r>.993&&col.g>.89&&col.b>.73&&col.b<.88){
     c=tailEnd>.5?vec3(.18,.21,.23):mix(vec3(.92,.9,.81),vec3(1.,.99,.92),lamps);
   }
   if(tailEnd>.5&&P.y<2.22&&abs(col.r-.51)<.009&&abs(col.g-.286)<.009)c=vec3(1.,.06,.04);
 }else if(T.x<0.){
    vec2 uv=P.xz+P.yy;
    if(col.g>col.r*1.065&&col.g>col.b*1.08){
       float m=noiseAt(uv*.00092)*.26+noiseAt(uv*.013)*.34+noiseAt(uv*.048)*.42+noiseAt(uv*.24)*.44;
       c*=vec3(.97,.92,.87)*(.48+.7*m);c+=vec3(.025,.013,.012);
    }else if(P.y<-.245&&abs(col.r-.533)<.01&&abs(col.b-.54)<.02){
       c=vec3(.47,.433,.409)*(.22+noiseAt(uv*.035)*.83+noiseAt(uv*.094)*1.02)*(.69+lit*.26);
    }else if(P.y< -3.5&&n.y>.95&&abs(col.r-.69)<.01&&abs(col.g-.796)<.01){
       c=vec3(.69,.806,.88)*(.91+.12*noiseAt(uv*.041));
    }else if(P.y< -3.5&&n.y>.95&&col.b>.57){
       float m=noiseAt(uv*vec2(.004,.023)+clockTime*.0013)+.48*noiseAt(uv*vec2(.012,.061)-clockTime*.002);
       c=mix(vec3(.09,.32,.41),vec3(.59,.78,.85),pow(clamp(m*.9-.24,0.,1.),1.8))+.12*abs(v.y);
       c*=.81+.3*sh;
    }else if(col.b>.36&&col.r<.30&&col.g<.51){
       c=mix(c,vec3(.39,.60,.77),.19+.23*max(0.,dot(v,n)));c*=.59+.42*smoothstep(2.42,3.54,P.y);
    }else{
       c*=.981+.038*noiseAt(uv*.04);
    }
    if(col.r>.97&&col.g>.92&&col.b>.63&&col.b<.86)c+=vec3(.13,.1,.05);
 }
 float night=skyState.x,amber=skyState.y;
 float station=(1.-smoothstep(8.,39.,P.x-stationX))*smoothstep(-242.,-201.,P.x-stationX);
 float illumination=night+.37*amber;
 if(illumination>.001){
   bool train=T.x< -1.5;
   vec3 tint=mix(vec3(1.),vec3(1.05,.74,.632),amber);
   c*=mix(tint,train?vec3(.39,.482,.68):vec3(.201,.303,.527),night);
   float platform=station*(1.-smoothstep(3.,16.,abs(P.z-4.)));
   float pool=1.-smoothstep(0.,9.,length(vec2(mod(P.x-stationX+16.,20.)-10.,P.z-6.)));
   c+=illumination*platform*(.27+.54*pool)*vec3(1.,.78,.53)*col;
   if(T.x< -2.5)c+=vec3(.98,.78,.47)*insideGlow*illumination;
   if(T.x< -1.5&&col.r>.985&&col.g>.66&&col.b>.14)c+=illumination*vec3(.85,.67,.38);
   if(T.x>=0.&&T.y<.5)c=mix(c,col*.85,illumination*.92);
   if(T.x<0.&&!train&&P.y>.72&&col.b>col.g&&col.b>.357&&col.r<.375&&col.g>.282&&abs(n.y)<.2){
    float cell=fract(sin(dot(floor(P/vec3(2.2,2.4,2.4)),vec3(78.14,53.01,112.13)))*721.);
    c+=illumination*step(.28,cell)*vec3(.93,.63,.24)*(.57+.41*cell);
   }
   if(T.x<0.&&!train&&col.r>.975&&col.g>.9&&col.b>.55)c+=illumination*vec3(.74,.59,.32);
   if(P.y< -3.48&&n.y>.95&&col.b>.51)c+=vec3(.3,.46,.59)*night*pow(max(0.,dot(reflect(-v,n),normalize(vec3(1.,.276,.387)))),58.);
 }
 if(T.x<0.&&C.r>.97&&C.g<.4&&P.y>.8&&C.b<.22)c+=vec3(.39,.05,.009);
 if(lamps>.0){
   vec3 a=P-front;float f=dot(a.xz,heading);
   float w=abs(dot(a.xz,vec2(-heading.y,heading.x)));
   c+=vec3(.54,.42,.18)*smoothstep(-.4,.15,f)*(1.-smoothstep(4.,75.,f))*(1.-smoothstep(1.45,3.8+max(0.,f)*.163,w))*(1.-smoothstep(1.7,3.,a.y));
 }
 if(storm>0.){
   float wetSurface=smoothstep(.72,1.,n.y)*smoothstep(.2,.8,noiseAt(P.xz*vec2(.009,.058)));
   c=mix(c*vec3(.69,.76,.88),vec3(.34,.43,.58),.31*wetSurface);
   c+=vec3(.26,.29,.39)*flash*(.38+.62*max(0.,n.y));
 }
 if(underground>.5&&P.y<6.&&P.y>-.6)c+=col*vec3(.088,.115,.138);
 float shade=oldTunnel*(smoothstep(1419.,1440.,P.x)-smoothstep(1660.,1682.,P.x));
 if(channelEnds.x>0.){
   shade=smoothstep(channelEnds.x,channelEnds.x+22.,P.x)*(1.-smoothstep(channelEnds.y-22.,channelEnds.y,P.x));
   if(C.r>.93&&C.g>.8&&C.b>.6&&P.y>2.)shade*=.09;
   c+=shade*vec3(.16,.237,.34)*(.35+.65*abs(cos(P.x*.15708)));
 }
 float head=dot(P.xz-front.xz,heading);
 c*=1.-shade*((channelEnds.x>0.?.73:.845)-lamps*.65*(1.-smoothstep(12.,83.,head)));
 if(T.x> -2.5&&C.r>.995&&C.g>.91&&C.b<.61)c+=vec3(.44,.41,.38);
 if(T.x> -2.5&&C.g>.99&&C.r<.16)c+=vec3(.12,.79,.23);
 c=mix(c,haze,1.-exp(-pow(d*fogScale*(T.x< -1.2&&T.x> -1.45?.00195:.0049)*(1.+wet*.88),2.45)));
 outColor=vec4(c,1.);
}`);
depth=gl.createTexture();fb=gl.createFramebuffer();
gl.activeTexture(gl.TEXTURE0);
gl.bindTexture(gl.TEXTURE_2D,depth);
gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,sz,sz,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
for(let [k,v] of [[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,depth,0);
gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
gl.bindFramebuffer(gl.FRAMEBUFFER,null);
gl.enable(gl.DEPTH_TEST);
gl.depthMask(true);gl.depthFunc(gl.LESS);gl.clearDepth(1);
tex=gl.createTexture();
gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex);
gl.texStorage2D(gl.TEXTURE_2D,1+Math.log2(sz),gl.RGBA8,sz,sz);
gl.activeTexture(gl.TEXTURE0);
initSky();initDriver();
}
const uniformLocations=new WeakMap();
function loc(k){
 let uniforms=uniformLocations.get(p);
 if(!uniforms){uniforms=new Map();uniformLocations.set(p,uniforms)}
 if(!uniforms.has(k))uniforms.set(k,gl.getUniformLocation(p,k));
 return uniforms.get(k)
}
const u3=(k,v)=>gl.uniform3fv(loc(k),v),u2=(k,x,y)=>gl.uniform2f(loc(k),x,y);
function printSign(i,txt,col='#fff',bg='',font='bold 86px Arial',custom){
 let x=(i%2)*1024,y=Math.floor(i/2)*128;
 ctx.save();ctx.translate(x,y);
 if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,1024,128)}
 ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=font;
 if(custom)custom(ctx);else ctx.fillText(txt,512,69,990);
 ctx.restore()
}
function updateLabels(){
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex);
 gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,atlas);
 gl.generateMipmap(gl.TEXTURE_2D);gl.activeTexture(gl.TEXTURE0)
}
// Reuse one CPU staging buffer across streamed scenery tiles and replays.
let geom=new Float32Array(65536),usedFloats=0,meshes=[],draws=[],cam;
const colors={};
function rgb(c){if(Array.isArray(c))return c;return colors[c]??=(c.match(/../g).map(a=>parseInt(a,16)/255))}
function vertex(point,n,k,uv){
 geom.set(point,usedFloats);geom.set(n,usedFloats+3);geom.set(k,usedFloats+6);
 geom[usedFloats+9]=uv?.[0]??-1;geom[usedFloats+10]=uv?.[1]??0;
 usedFloats+=11
}
function tri(c,a,b,d,uv){
 if(usedFloats+33>geom.length){
  const next=new Float32Array(geom.length*2);next.set(geom);geom=next
 }
 let n=unit(cross(sub(b,a),sub(d,a))),k=rgb(c);
 vertex(a,n,k,uv?.[0]);vertex(b,n,k,uv?.[1]);vertex(d,n,k,uv?.[2])
}
function quad(c,a,b,d,e){tri(c,a,b,d);tri(c,d,e,a)}
function label(i,a,b,c,d){
 let u=(i%2)*.5+.001,v=Math.floor(i/2)/16+.001,r=u+.498,t=v+.0605;
 tri('ffffff',a,b,c,[[u,v],[r,v],[r,t]]);tri('ffffff',c,d,a,[[r,t],[u,t],[u,v]])
}
function sign(i,x,y,z,w,h){label(i,[x-w/2,y+h/2,z],[x+w/2,y+h/2,z],[x+w/2,y-h/2,z],[x-w/2,y-h/2,z])}
function join(c,A,B){for(let i=0,j=A.length-1;i<A.length;j=i++)quad(c,A[j],A[i],B[i],B[j])}
function cap(c,a){for(let i=2;i<a.length;i++)tri(c,a[0],a[i-1],a[i])}
function box(c,x,y,z,w,h,l,top=1){
 let [A,B]=[-1,1].map(s=>{let k=(s>0?top:1)*.5;return [[x-w*k,y+s*h*.5,z-l*k],[x+w*k,y+s*h*.5,z-l*k],[x+w*k,y+s*h*.5,z+l*k],[x-w*k,y+s*h*.5,z+l*k]]});
 join(c,A,B);quad(c,...A);quad(c,...B)
}
function rod(c,a,b,r,R=r,n=8){
 let axis=unit(sub(b,a)),u=unit(cross(axis,abs(axis[1])>.9?[1,0,0]:[0,1,0])),v=cross(axis,u);
 let A=[],B=[];
 for(let i=0;i<n;i++){let t=i*2*PI/n,k=add(mul(u,sin(t)),mul(v,cos(t)));A.push(add(a,mul(k,r)));B.push(add(b,mul(k,R)))}
 join(c,A,B);cap(c,A);cap(c,B)
}
function ball(c,x,y,z,w,h=w,l=w,n=8,m=5){
 let last;
 for(let j=0;j<=m;j++){
 let t=PI*j/m,k=sin(t),row=[];
 for(let i=0;i<n;i++){let a=2*PI*i/n;row.push([x+w*k*cos(a),y+h*cos(t),z+l*k*sin(a)])}
 if(last)join(c,last,row);
 last=row
 }}
function mesh(fn){
 usedFloats=0;fn();
 let vao=gl.createVertexArray(),b=gl.createBuffer();
 gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,geom.subarray(0,usedFloats),gl.STATIC_DRAW);
 for(let i=0;i<4;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i===3?2:3,gl.FLOAT,false,44,12*i)}
 let o={vao,b,n:usedFloats/11};meshes.push(o);usedFloats=0;return o
}
function disposeMesh(m){
 gl.deleteVertexArray(m.vao);gl.deleteBuffer(m.b);
 if(m.element)gl.deleteBuffer(m.element)
}
function clean(){
 gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,null);
 for(const m of meshes)disposeMesh(m);
 for(const part of library.values())disposeMesh(part);
 clearSceneRefs()
}
function clearSceneRefs(){
 meshes=[];library.clear();draws=[];usedFloats=0;
 sections?.clear();displayLine=null;builtScene=null
}
function draw(m,x=0,y=0,z=0,a=0,shadow=true,roll=0,rear=false){draws.push([m,[x,y,z],a,shadow,roll,rear])}
function camera(eye,target,angle){
 let Z=unit(sub(target,eye)),X=unit(cross(Z,[0,1,0])),Y=cross(X,Z),fy=1/Math.tan(angle*PI/360);
 cam={eye,Z,X,Y,fy,fx:fy*gl.canvas.height/gl.canvas.width}
}
function project(a){
 let v=sub(a,cam.eye),dot=b=>v.reduce((r,x,i)=>r+x*b[i],0),d=dot(cam.Z);
 return [(1+dot(cam.X)*cam.fx/d)*innerWidth/2,(1-dot(cam.Y)*cam.fy/d)*innerHeight/2,d]
}
function render(center,front,dir,lamps,weather,fog=1){
 let {eye,X,Y,Z,fx,fy}=cam;
 for(let shadow of [true,false]){
 p=shadow?shadowProgram:mainProgram;gl.useProgram(p);
 gl.bindFramebuffer(gl.FRAMEBUFFER,shadow?fb:null);
 gl.viewport(0,0,shadow?sz:gl.canvas.width,shadow?sz:gl.canvas.height);
 gl.clear(shadow?gl.DEPTH_BUFFER_BIT:gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 u3('focus',center);
 gl.uniform1f(loc('breeze'),gentleMotion||menu?0:time*(weather===3?3.7:1.04)+.001);
 if(shadow)gl.uniform1i(loc('labels'),1);
 if(!shadow){
 if(!menu)drawSky(eye,X,Y,Z,fx,fy,weather);
 p=mainProgram;gl.useProgram(p);
 u3('eye',eye);u3('X',X);u3('Y',Y);u3('Z',Z);u2('lens',fx,fy);
 lightingUniforms();u3('haze',hazeColor(weather));u3('front',front);
 gl.uniform1f(loc('stationX'),stops.reduce((a,b)=>abs(b-pos)<abs(a-pos)?b:a));
 gl.uniform1f(loc('underground'),route===5&&pos>150?1:0);u2('heading',cos(dir),sin(dir));u2('channelEnds',...(route===14?channel:[0,0]));
 gl.uniform1f(loc('oldTunnel'),route<5?1:0);gl.uniform1f(loc('fogScale'),weather===5?fog*2.85:fog);gl.uniform1f(loc('lamps'),+lamps);gl.uniform1f(loc('wet'),[0,1,.21,1,0,0][weather]);
 gl.uniform1f(loc('storm'),weather===3?1:0);gl.uniform1f(loc('flash'),weather===3?boltLight:0);
 gl.uniform1f(loc('occupancy'),menu?0:peopleCount/crowd());
 gl.uniform1i(loc('grain'),2);gl.uniform1f(loc('clockTime'),time);gl.uniform1i(loc('labels'),1);gl.uniform1i(loc('depth'),0)
 }
 // Only test solid geometry. A successfully drawn sky can hide a failed first frame.
 const probe=!shadow&&verifyNextFrame&&!menu&&draws.length>0;
 if(probe)beginSceneCheck();
 const tailLocation=shadow?null:loc("tailEnd");
 let blending=false;
 for(let [m,pos,a,cast,roll,rear] of draws){
 if(shadow&&!cast)continue;
 if(m.steam&&!blending){
   blending=true;gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false)
 }
 u3('move',pos);u2('spin',cos(roll),sin(roll));u2('rot',cos(a),sin(a));
 if(!shadow)gl.uniform1f(tailLocation,+rear);
 gl.bindVertexArray(m.vao);if(m.element)gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_SHORT,m.offset||0);else gl.drawArrays(gl.TRIANGLES,0,m.n)
 }
 if(blending){gl.depthMask(true);gl.disable(gl.BLEND)}
 if(probe&&sceneQuery)gl.endQuery(gl.ANY_SAMPLES_PASSED);
 }
 if(!menu&&!inspecting&&!$('cab').hidden){
  const inside=inCab();
  if(inside)rearMonitor();
  drawDriver(inside)
 }
 draws=[]
}
