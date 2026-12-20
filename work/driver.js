// The glass and side monitor belong to the cab. The console is shared with exterior views.
let cabProgram,mirrorFB,mirrorImage,mirrorDepth,desk,mirrorTime=-1;
const consoles=[
 ['X 2000','96a49f','52665e','c5d3c3','sj'],
 ['TGV inOui','456590','23344f','6ea4d0','tgv'],
 ['N700S','b4bdc3','737f85','6e9dc0','bullet'],
 ['Frecciarossa','c2c0bc','414448','c72630','etr'],
 ['Mälartåg','97acb5','344351','80b9df','twin'],
 ['SL  ·  C30','8395a0','343941','5698ce','metro'],
 ['Arlanda express','a3a39c','434446','ffd22d','express'],
 ['Sentosa','eeeada','acc5b4','267562','mono'],
 ['No. 482','406753','263933','ffc260','steam'],
 ['Little Choo Choo','20665d','133f42','ffcb42','mono'],
 ['Ghost Train','633788','281e49','a3ffdb','tgv'],
 ['Dragon Coaster','c82d36','651d31','ffbf28','express'],
 ['Puffing Billy','1a5847','12322a','dfac5e','steam'],
 ['Madaraka Express','455567','212e3e','ff712d','tgv'],
 ['Eurostar · e320','374e77','152849','ffd332','tgv'],
 ['Montenvers','ac382b','502e24','f8ca77','sj']
];
function initDriver(){
 cabProgram=program(`
 layout(location=0) in vec3 position;
 layout(location=1) in vec3 norm;
 layout(location=2) in vec3 col;
 layout(location=3) in vec2 uv;
 uniform vec2 viewport,sway,pointerTurn;
 out vec2 surfaceXY;
 out vec3 normal,material;
 out vec2 texcoord;
 void main(){
  normal=norm;material=col;texcoord=uv;surfaceXY=position.xy;
  if(viewport.x>0.){
   vec2 p=position.xy;
   if(uv.x>10.){
    vec2 d=p-uv;
    p=uv+vec2(dot(d,pointerTurn),dot(d,vec2(-pointerTurn.y,pointerTurn.x)));
    texcoord=vec2(-1.,0.);
   }
   vec2 xy=2.*p/viewport+vec2(-1.,1.);
   float z=position.z/viewport.x;
   gl_Position=vec4(xy,-z,1.-.24*z);
  }else{
   gl_Position=vec4(position.xy+sway*(position.z+.36),-position.z,1.-position.z*.38);
  }
 }`,`
 uniform sampler2D mirror;
 uniform float night,clock,setting;
 uniform vec2 indicators;
 in vec2 surfaceXY;
 in vec3 normal,material;
 in vec2 texcoord;
 out vec4 result;
 void main(){
  vec3 n=normalize(normal);
  if(!gl_FrontFacing)n=-n;
  vec3 key=normalize(vec3(-.43,.88,.53));
  vec3 light=vec3(.62,.67,.74)+.48*max(0.,dot(n,key))+.11*n.y;
  vec3 c=material*light+.16*pow(max(0.,dot(n,normalize(vec3(-.32,.56,1.)))),15.);
  c*=mix(vec3(1.),vec3(.46,.59,.79),night);
  if(material.r>.96&&material.g>.48||material.g>.945)c+=.29*material;
  if(texcoord.x< -5.5){
   c=texcoord.y<indicators.y?vec3(.19,.81,.94):vec3(.18,.28,.35);
  }else if(texcoord.x< -4.5){
   float val=texcoord.y<6.?setting:indicators.x;
   c=val>mod(texcoord.y,6.)/6.?(texcoord.y<6.?vec3(.45,.86,1.):vec3(.98,.65,.25)):vec3(.15,.23,.29);
  }else if(texcoord.x< -3.5){
   c=texcoord.y>.5?vec3(.54,1.,.57):vec3(.36,.43,.45);
  }else if(texcoord.x< -2.5){
   vec2 v=surfaceXY;
   float t=v.y+.99*sin(.042*v.x)+2.4*sin(v.x*.017+v.y*.049);
   c*=.93+.055*sin(1.57*t)+.06*sin(.54*t+.26*sin(t*.097))+.04*sin(.194*t+v.x*.028);
  }else if(texcoord.x< -1.5)c=setting>texcoord.y?material*1.12:vec3(.11,.18,.23);
  if(texcoord.x>=0.){
   if(texcoord.x>3.5){
    vec2 st=texcoord-vec2(4.,0.);
    float f=st.y+.19*sin(32.*st.x+clock*5.)+.104*sin(st.x*59.-clock*7.7);
    c=mix(vec3(.33,.041,.002),vec3(1.,.352,.04),smoothstep(.15,.62,f));
    c+=vec3(.5,.52,.109)*smoothstep(.56,1.,f);
   }else c=texture(mirror,vec2(texcoord.x-2.,1.-texcoord.y)).rgb;
  }
  result=vec4(c,1.);
 }`);
 function surface(unit,w,h){
  const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  for(const a of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,a,gl.LINEAR);
  for(const a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,gl.CLAMP_TO_EDGE);
  return t
 }
 mirrorImage=surface(4,240,136);
 mirrorFB=gl.createFramebuffer();mirrorDepth=gl.createRenderbuffer();
 gl.bindFramebuffer(gl.FRAMEBUFFER,mirrorFB);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,mirrorImage,0);
 gl.bindRenderbuffer(gl.RENDERBUFFER,mirrorDepth);
 gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,240,136);
 gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,mirrorDepth);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.activeTexture(gl.TEXTURE0);
 mirrorTime=-1
}
function freeDriver(){
 gl.deleteTexture(mirrorImage);gl.deleteRenderbuffer(mirrorDepth);
 gl.deleteFramebuffer(mirrorFB);gl.deleteProgram(cabProgram)
}
// Reuse the current train, passengers and railway meshes for the side camera.
// Render no extra shadows, cap its distance and refresh it at ten frames/sec.
function rearMonitor(){
 if(time-mirrorTime<.099&&time>=mirrorTime)return;
 mirrorTime=time;
 const old=cam,a=slope(pos),z=bend(pos);
 function local(x,y,d){return [pos+x*cos(a)-d*sin(a),y+funHeight(pos+x),z+x*sin(a)+d*cos(a)]}
 camera(local(2,3.8,2.29),local(-11.8,1.73,3.23),44);
 const {eye,X,Y,Z,fy}=cam,fx=fy*136/240;
 gl.bindFramebuffer(gl.FRAMEBUFFER,mirrorFB);gl.viewport(0,0,240,136);
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 drawSky(eye,X,Y,Z,fx,fy,weather);
 p=mainProgram;gl.useProgram(p);
 u3('eye',eye);u3('X',X);u3('Y',Y);u3('Z',Z);u2('lens',fx,fy);
 for(const [m,v,angle,cast,roll,rear] of draws){
  if(m.steam||v[0]&&abs(v[0]-pos)>85||m.tileX!==undefined&&(m.tileX>pos+10||m.tileX<pos-62))continue;
  u3('move',v);u2('spin',cos(roll),sin(roll));u2('rot',cos(angle),sin(angle));
  gl.uniform1f(loc('tailEnd'),+rear);
  gl.bindVertexArray(m.vao);
  if(m.element)gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_SHORT,m.offset||0);else gl.drawArrays(gl.TRIANGLES,0,m.n)
 }
 cam=old;gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,gl.canvas.width,gl.canvas.height)
}
function makeDriver(){
 const [name,base,trim,accent,style]=consoles[route],steam=route===8||route===12;
 const rubber='111922',aluminium=steam?'da9b49':'a5b1b8';
 desk={base,trim,accent,style};mirrorTime=-1;
 $('dash').dataset.style=style;
 $('dash').setAttribute('aria-label',name+' controls');
 function panel(c,x,y,z,w,h,d=.038,cut=.014){
  const rim=(Z,k)=>[[-1,1],[1,1],[1,-1],[-1,-1]].flatMap(([s,t])=>{
   const a=[x+(w*.5-k-cut)*s,y+(h*.5-k)*t,Z],b=[x+(w*.5-k)*s,y+(h*.5-k-cut)*t,Z];return s*t>0?[a,b]:[b,a]
  });
  const a=rim(z-d,0),b=rim(z-.008,0),c0=rim(z,.005);
  join(c,a,b);join(c,b,c0);cap(c,c0.slice().reverse())
 }
 function inset(x,y,z,w,h,offset=0){
  const A=[x-w/2,y+h/2,z],B=[x+w/2,y+h/2,z],D=[x-w/2,y-h/2,z],E=[x+w/2,y-h/2,z];
  tri('ffffff',A,B,E,[[offset,0],[offset+1,0],[offset+1,1]]);
  tri('ffffff',E,D,A,[[offset+1,1],[offset,1],[offset,0]])
 }
 function disk(c,x,y,z,r,depth=.009){rod(c,[x,y,z-depth],[x,y,z],r,r,28)}
 function instrument(x,y,w,h,which=0){
  panel(trim,x,y,.086,w+.046,h+.059,.11,.015);
  panel(rubber,x,y,.117,w+.025,h+.027,.045,.009);
  inset(x,y,.119,w,h,which);
  for(const s of [-1,1])for(const t of [-1,1])disk(aluminium,x+s*(w/2+.011),y+t*(h/2+.01),.122,.0036)
 }
 desk.body=mesh(()=>{
  // Each windscreen has its own outline, sloping reveal and compression seal.
  const [a,b,k]=[[.84,.93,.056],[.72,.929,.094],[.757,.911,.112],[.689,.928,.141],[.819,.96,.092],[.885,.921,.062],[.782,.953,.084],[.841,.943,.169],[.82,.862,.031]][route]||[.88,.94,.062];
  const outline=(o,z)=>[[-b-o,-1.16,z],[-a-k*.31-o,.814-k,z],[-a+k*.55-o,.814+o,z],[a-k*.55+o,.814+o,z],[a+k*.31+o,.814-k,z],[b+o,-1.16,z]];
  let last=outline(.0,-.074);
  for(const [d,z,c] of [[.031,-.032,rubber],[.039,-.012,aluminium],[.052,0,rubber],[.117,.067,base],[.145,.073,trim],[.44,.125,base]]){
   const next=outline(d,z);
   for(let j=0;j<5;j++)quad(c,last[j],last[j+1],next[j+1],next[j]);
   last=next
  }
  box(trim,0,.974,.007,2.19,.175,.071);
  for(let s of [-1,1]){
   for(let j=0;j<4;j++)disk(aluminium,s*mix(a,b,j*.22+.15)+s*.091,.569-j*.256,.084,.009);
   if(steam||route===0||route===4){
    const u=s*(steam?.78:.86);
    rod(aluminium,[u,.456,.125],[u,-.191,.125],steam?.022:.014);
    for(const y of [.443,-.187])rod(rubber,[u,y,.036],[u,y,.13],.023)
   }else{
    rod(accent,[s*(a+.089),.674,.071],[s*(b+.068),-.344,.071],.009)
   }
  }
  if(route===0||steam||route===15)box(trim,route===0?-.374:-.452,-.061,-.06,.049,1.801,.041);
  if(route===2||route===3||route===6)panel(trim,0,.792,.027,1.031,.076,.059,.032);
  // Permanent cab furniture is outside the touch plane.
  function pipe(c,pts,r){
   for(let j=1;j<pts.length;j++)rod(c,pts[j-1],pts[j],r,r,10)
  }
  function handset(side,color){
   const x=.864*side;
   panel('222a2e',x,-.128,.134,.099,.462,.065,.016);
   panel(color,x,-.119,.174,.059,.342,.071,.016);
   for(const y of [.054,-.281]){
    panel(color,x,y,.197,.09,.124,.058,.018);
    for(let j=-1;j<2;j++)box('282c28',x,y+j*.019,.2,.049,.008,.006)
   }
   let points=[];
   for(let j=0;j<=60;j++)points.push([x+.01*sin(j*PI*.52),-.33-j*.004,.148+.011*cos(j*PI*.52)]);
   pipe('151e24',points,.0056)
  }
  if(route===0||route===4||route===15)handset(-1,route===0?'ecba39':'283237');
  if(route===1||route===14){
   for(const s of [-1,1]){
    panel('1a2e48',s*.811,.293,.074,.072,.414,.056,.021);
    for(let j=0;j<7;j++)box('0d1726',s*.811,.413-j*.044,.08,.04,.019,.016)
   }
   box('172c41',0,.807,.068,1.22,.058,.076)
  }
  if(route===2){
   // Slim blue sun visor and the two pull tabs.
   panel('32597c',0,.76,.048,1.193,.104,.04,.015);
   for(const s of [-1,1])box('172631',s*.543,.707,.069,.056,.038,.033)
  }
  if(route===3){
   for(let s of [-1,1]){
    pipe('252d32',[[s*.786,.621,.085],[s*.832,.211,.085],[s*.886,-.372,.085]],.043);
    pipe('b9bdbe',[[s*.802,.613,.132],[s*.843,.211,.132],[s*.896,-.372,.132]],.012);
   }
  }
  if(route===5){
   for(const s of [-1,1]){
    panel('1c2a33',s*.908,.102,.056,.08,1.264,.041,.018);
    for(let j=0;j<3;j++)box('778893',s*.908,.515-.44*j,.095,.074,.056,.036)
   }
  }
  if(route===6){
   for(const s of [-1,1]){
    const x=s*.86;
    pipe('b0b0a7',[[x,.38,.115],[x,.342,.165],[x,-.291,.165],[x,-.316,.105]],.016);
    rod('dfaf23',[x,.234,.165],[x,-.18,.165],.022)
   }
  }
  if(route===7){
   for(const s of [-1,1]){
    const x=s*.834;
    pipe('88a298',[[x,.429,.083],[x,.382,.127],[x,-.36,.127],[x,-.402,.083]],.023);
    rod('e4e6d9',[x,.305,.127],[x,-.275,.127],.019)
   }
  }
  if(steam){
   for(let s of [-1,1]){
    const x=s*.832;
    pipe('b37340',[[x,.92,.026],[x,.413,.026],[x,.358,.094],[x,-.9,.094]],.025);
    for(let y of [.612,.274,-.091,-.378])rod('e5aa5e',[x,y,.094],[x,y+.05,.094],.036,.036,10)
   }
   // The whistle cord runs through an eye in the lintel.
   rod('bc9b71',[-.694,.865,-.032],[-.694,.463,-.032],.006);
   rod('774328',[-.694,.464,-.032],[-.694,.353,-.032],.017,.023,12);
   box('293932',0,.852,.035,1.73,.064,.089);
   for(let i=0;i<16;i++)disk('a9a487',-.779+i*.103,.852,.088,.011)
  }
  // Passenger-side CCTV is mounted bright and high in its own metal cradle.
  box(trim,.642,.722,.047,.044,.229,.05);
  instrument(.641,.602,.259,.202,2)
 });
}
// The glass and the side camera use a perspective projection. The console
// uses CSS pixel coordinates at its front face so every button fits its socket.
function fitConsole(){
 const dash=$('dash'),r=dash.getBoundingClientRect();
 const W=innerWidth,H=innerHeight,unit=parseFloat(getComputedStyle(dash).fontSize);
 const {base,trim,accent,style}=desk,steam=style==='steam',compact=matchMedia('(max-aspect-ratio:9/10)').matches;
 const alloy=steam?'dfa85e':style==='bullet'?'cadde8':'889ba9';
 const rubber=steam?'2d1b14':'101b24';
 const controls={};
 // offsetLeft/Top stay put while a button is pressed or highlighted.
 for(const el of dash.children){
  const w=el.offsetWidth,h=el.offsetHeight;
  controls[el.id]={x:el.offsetLeft+w/2,y:-r.top-el.offsetTop-h/2,w,h}
 }
 const {meter,doors,turbo,screen}=controls;
 const top=-r.top;
 desk.edge=r.top;
 function disk(c,x,y,z,rad,depth,segments=32){
  rod(c,[x,y,z-depth],[x,y,z],rad,rad,segments)
 }
 function plate(c,x,y,z,w,h,depth,edge){
  const outline=(k,d)=>[[-1,1],[1,1],[1,-1],[-1,-1]].flatMap(([s,t])=>{
   const a=[x+(w*.5-edge-k)*s,y+(h*.5-k)*t,d];
   const b=[x+(w*.5-k)*s,y+(h*.5-edge-k)*t,d];return s*t>0?[a,b]:[b,a]
  });
  const a=outline(0,z-depth),b=outline(0,z-unit*.22),f=outline(unit*.19,z);
  join(c,a,b);join(c,b,f);cap(c,f.slice().reverse())
 }
 function screw(x,y){
  disk(alloy,x,y,-.15*unit,.26*unit,.35*unit,12);
  box(rubber,x,y,-.11*unit,.32*unit,.075*unit,.09*unit)
 }
 function fireplace(x,y,w,h){
  plate(alloy,x,y,-.4*unit,w+.52*unit,h+.52*unit,.62*unit,.4*unit);
  const a=[x-w/2,y+h/2,-.25*unit],b=[x+w/2,y+h/2,-.25*unit],
        c=[x+w/2,y-h/2,-.25*unit],d=[x-w/2,y-h/2,-.25*unit];
  tri('ffffff',a,b,c,[[4,0],[5,0],[5,1]]);
  tri('ffffff',c,d,a,[[5,1],[4,1],[4,0]]);
  for(let i=-3;i<=3;i++)box('321d12',x+w*i*.13,y,-.11*unit,w*.035,h,.21*unit)
 }
 // Material tags and moving parts share a single mesh with the desk.
 // UV.x values -2 through -6 select the speed lamps, wood, TGV chevrons,
 // power/braking and station lights. A pixel pivot marks a rotating pointer.
 function tag(start,x,y=0){
  for(let i=start;i<usedFloats;i+=11){geom[i+9]=x;geom[i+10]=y}
 }
 function smallDial(x,y,rad,watch=false){
  const ivory=watch||steam;
  const line=ivory?'202626':'f3eddd';
  disk(rubber,x,y,-.55*unit,rad+.32*unit,unit*.85);
  disk(steam?'ce964c':alloy,x,y,-.3*unit,rad+.16*unit,unit*.36);
  disk(ivory?'eadfbe':'1e2526',x,y,-.19*unit,rad,unit*.16);
  for(let i=0;i<24;i++){
   const a=PI*i/12;
   if(!watch&&i>=10&&i<=14)continue;
   const at=f=>[x+sin(a)*rad*f,y+cos(a)*rad*f,-.11*unit];
   rod(line,at(i%2?.79:.69),at(.91),unit*(i%2?.032:.059),unit*.047,5)
  }
  if(watch)rod(line,[x,y,0],[x-.44*rad,y+.23*rad,0],.083*unit);
  const start=usedFloats;
  rod(watch?'232522':steam?'a02d1e':'ef7532',[x,y-.19*rad,.02*unit],[x,y+.79*rad,.02*unit],.101*unit,.049*unit,6);
  tag(start,x,y);
  disk(steam?'c38837':line,x,y,.164*unit,unit*.16,unit*.15,14)
 }
 function tube(c,points,width){
  for(let j=1;j<points.length;j++)rod(c,points[j-1],points[j],width,width,10)
 }
 function fittings(){
  const u=unit,z=-.62*u;
  const x=compact?meter.x:controls.dials.x,y=top-.49*u;
  if(!compact&&[0,2,6,8].includes(route))smallDial(x,y,2.13*u,route===2);
  if(steam){
   const pipeColor='b47542',brass='dda45e';
   for(const s of [-1,1]){
    const a=meter.x+s*meter.w*.438;
    const b=s<0?.014*W:.986*W;
    tube(pipeColor,[[a,top-.86*u,z],[a+s*u,top-.59*u,z],[b-s*u,top-.59*u,z],[b,top-1.42*u,z],[b,-H,z]],.26*u);
    for(let i=1;i<=5;i++){
     const X=mix(a,b,i/6);
     rod(brass,[X-.29*u,top-.59*u,z],[X+.29*u,top-.59*u,z],.342*u,.342*u,10)
    }
   }
   const X=compact?W*.845:controls.lever.x,Y=top-.32*u,R=compact?1.18*u:1.55*u;
   // Cast iron handwheel with a brass spindle at the end of the pipe.
   disk('312821',X,Y,z,R,.72*u);
   for(let i=0;i<6;i++){
    const a=i*PI/3;
    rod('9c4630',[X,Y,0],[X+R*cos(a),Y+R*sin(a),0],.113*u)
   }
   const ring=Array.from({length:25},(_,i)=>[X+R*cos(i*PI/12),Y+R*sin(i*PI/12),0]);
   tube('b44a30',ring,u*.195);disk(brass,X,Y,u*.17,u*.31,u*.42,8)
  }
  if(route===1||route===14){
   // TVM-style chevrons show a clear line.
   const X=compact?meter.x:controls.horn.x, Y=top-.39*u;
   plate(rubber,X,Y,-.83*u,12.67*u,2.51*u,.73*u,.39*u);
   for(let j=-1;j<2;j++){
    const a=X+j*4.01*u;
    box('334050',a,Y,-.67*u,3.8*u,1.82*u,.34*u);
    const start=usedFloats;
    for(let k=0;k<3;k++){
     const b=a+(k-1)*u;
     tube('72ffc4',[[b-.31*u,Y+.54*u,z+.29*u],[b+.17*u,Y,z+.29*u],[b-.31*u,Y-.54*u,z+.29*u]],.128*u)
    }
    tag(start,-4,j)
   }
  }
  if(route===4||route===5){
   // Recessed annunciator blocks on the KISS and the C30.
   const X=compact?meter.x:controls.horn.x;
   const groups=route===4?2:1;
   for(let k=0;k<groups;k++){
    const x0=X+(k-(groups-1)/2)*8.43*u;
    plate('1c2830',x0,y,z,8.12*u,1.93*u,.99*u,.24*u);
    for(let j=0;j<6;j++){
     const a=x0+u*(j-2.5)*1.17,start=usedFloats;
     box('63d0eb',a,y,-.38*u,.91*u,.76*u,.41*u);
     tag(start,route===4?-5:-6,j+6*k)
    }
   }
  }
 }
 if(desk.console){
  disposeMesh(desk.console);meshes.splice(meshes.indexOf(desk.console),1)
 }
 desk.console=mesh(()=>{
  // The sloping bonnet joins the window pillars, with a different profile for each train.
  const lip=[1.49,1.96,1.68,1.9,1.7,1.22,1.8,1.56,1.18,1.24,1.54,1.12,1.18,1.84,1.87,1.4][route];
  const radiused=(rise)=>Array.from({length:29},(_,i)=>{const a=i/25-.06;return [a,rise*(2*a-1)**2]});
  const points=[
   [[-.06,.72],[.111,.72],[.136,0],[.86,0],[.89,.72],[1.06,.72]],
   radiused(2.07),
   [[-.06,.15],[.114,.15],[.152,.62],[.898,.62],[.93,0],[1.06,0]],
   [[-.05,1.9],[.051,1.9],[.209,0],[.44,0],[.478,.91],[.632,.91],[.671,0],[.82,0],[.966,1.9],[1.05,1.9]],
   [[-.06,.38],[.279,.38],[.299,0],[.431,0],[.485,1.29],[.644,1.29],[.704,0],[1.06,0]],
   [[-.06,0],[.33,0],[.35,.76],[.764,.76],[.789,0],[1.06,0]],
   radiused(1.16),radiused(-.96),
   [[-.06,.54],[.117,.54],[.145,0],[.82,0],[.91,.73],[1.06,.73]]
  ][route]||radiused(route===10||route===14?1.9:-.64);
  const edge=(height,z)=>points.map(([x,raise])=>[x*W,top+(raise-height)*unit,z*unit]);
  let last=edge(-.14,-3.18);
  for(const [h,z,c] of [[.13,-2.86,rubber],[lip-.18,-1.92,base],[lip,-1.54,steam?alloy:accent],[lip+.25,-1.43,trim],[r.height/unit+2,-1.23,trim]]){
   const next=edge(h,z);
   const start=usedFloats;
   for(let j=0;j<last.length-1;j++)quad(c,last[j],next[j],next[j+1],last[j+1]);
   if(route===6&&h>1.91)tag(start,-3);
   last=next
  }
  if(steam){
   const woodStart=usedFloats;
   for(let i=0;i<18;i++)box(i%2?'65402b':'503123',(i+.5)*W/18,top-r.height*.55,-1.25*unit,W/18-.08*unit,r.height*.915,.23*unit);
   tag(woodStart,-3);
   for(let x of [.012,.988])rod(alloy,[x*W,top-unit,-unit],[x*W,-H,-unit],unit*.29);
   for(let j=0;j<35;j++)disk(alloy,(j+.5)*W/35,top-.56*unit,-1.78*unit,.173*unit,.6*unit,10)
  }else{
   for(let j=0;j<2;j++){
    if(!j&&[1,4,5].includes(route))continue;
    const x=(j?.795:.295)*W,n=[20,23,29,16,12,16,10,12,12,16,14,12,18,16,24,12][route];
    for(let i=0;i<n;i++)box(rubber,x+(i-(n-1)*.5)*unit*.715,top-.84*unit,-2.13*unit,.411*unit,.627*unit,.37*unit)
   }
  }
  // Instrument pod surrounded by the train's metal trim.
  const tft=[2,3,4,5,7].includes(route);
  const wood='b77a48';
  for(const [k,z,c] of [[1.04,-.94,trim],[.88,-.63,alloy],[.68,-.31,rubber]]){
   if(tft)plate(c,meter.x,meter.y,z*unit,meter.w+2*k*unit,meter.h+2*k*unit,.68*unit,(route===7?3.5:route===4?1.05:.61)*unit);
   else disk(c,meter.x,meter.y,z*unit,meter.w/2+k*unit,unit*.68,64)
  }
  if(route===6){
   const start=usedFloats;
   plate(wood,W*.5,top-r.height*.55,-1.06*unit,W*1.021,r.height*.84,unit*.49,unit*1.7);
   tag(start,-3)
  }
  if(route===3||route===4||route===2){
   const left=screen.x-screen.w/2-unit*.85,right=controls.lever.x+controls.lever.w/2+unit*.83;
   if(!compact)plate(route===3?'242934':'43535e',(left+right)/2,doors.y,-.92*unit,right-left,10.44*unit,.59*unit,1.07*unit)
  }
  fittings();
  if(!compact){
   const l=doors.x-doors.w*.5-unit*.72,b=turbo.x+turbo.w*.5+unit*.72;
   plate(steam?'313c37':route===6?'383c3d':route===7?'3b645a':route===2?'424b53':route===3?'2d3136':trim,(l+b)/2,doors.y,-.81*unit,b-l,doors.h+2.28*unit,.91*unit,unit*(style==='metro'?.42:1.12));
   for(let x of [l+.93*unit,b-.93*unit])for(let s of [-1,1])screw(x,doors.y+s*(doors.h*.5+.79*unit))
  }
  for(const name of ['doors','light','horn','speak','turbo','brake','go','lever','screen']){
   const {x,y,w,h}=controls[name],circle=['turbo','go','brake'].includes(name);
   if(circle){
    disk(rubber,x,y,-unit*.37,w*.5+unit*.57,1.08*unit);
    disk(alloy,x,y,-unit*.22,w*.5+unit*.32,.24*unit)
   }else{
    const cut=unit*(style==='bullet'?1.38:style==='metro'?.31:.63);
    plate(rubber,x,y,-unit*.42,w+unit*1.05,h+unit*1.05,1.04*unit,cut);
    plate(alloy,x,y,-unit*.11,w+unit*.6,h+unit*.6,.34*unit,cut*.92)
   }
  }
  if(steam)fireplace(screen.x,screen.y-screen.h/2-unit*(compact?1.34:2.06),screen.w*.9,unit*(compact?1.42:2.44));
  else if(!compact){
   const y=screen.y-screen.h/2-unit*1.79;
   plate(rubber,screen.x,y,-.55*unit,screen.w,unit*1.63,.88*unit,unit*.26);
   // A row of illuminated segments tracks the selected speed.
   for(let j=0;j<5;j++){
    const start=usedFloats;
    box(j===4?'ffbc36':j===3?accent:'40eed0',screen.x+(j-2)*1.38*unit,y,-.29*unit,unit*.94,unit*.61,unit*.57);
    tag(start,-2,j/5)
   }
  }
  if(!compact)for(let x of [unit*.92,W-unit*.92])for(let y of [top-1.82*unit,-H+.87*unit])screw(x,y)
 });
 desk.size=[W,H];
}
function drawDriver(inside){
 if(!desk.console||desk.size[0]!==innerWidth||desk.size[1]!==innerHeight)fitConsole();
 p=cabProgram;gl.useProgram(p);
 gl.uniform1i(loc('mirror'),4);
 gl.uniform1f(loc('setting'),(target||queued)/targetSpeed());
 u2('indicators',clamp(-acceleration/1.3),stop+(phase==='travel'?0:1));
 const turn=route===2?time*PI/30:(route===8||route===12)?1.07-abs(acceleration)*.47-.14*sin(time*.8):.82+.77*clamp(acceleration,-1,1);
 u2('pointerTurn',cos(turn),sin(turn));
 gl.uniform1f(loc('night'),daylight()[0]);gl.uniform1f(loc('clock'),time);
 function part(m){
  gl.clear(gl.DEPTH_BUFFER_BIT);gl.bindVertexArray(m.vao);gl.drawArrays(gl.TRIANGLES,0,m.n)
 }
 if(inside){
  const tremor=gentleMotion?0:min(speed/100,1)*.008;
  u2('sway',tremor*sin(pos*.13),tremor*cos(pos*.386));
  u2('viewport',0,0);part(desk.body)
 }
 u2('viewport',innerWidth,innerHeight);part(desk.console)
}
