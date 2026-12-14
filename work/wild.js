// Both trips compress the geography and leave a straight stretch at each platform.
routes.push(
 {name:'Australia',code:'AU',train:'Puffing Billy',unit:'Puffing Billy · 3A',key:'Billy',max:40,dist:[0,810,1670],stations:['Belgrave','Menzies Creek','Lakeside'],via:2},
 {name:'Kenya',code:'KE',train:'Madaraka Express',unit:'Kenya Railways · Madaraka Express',key:'Madaraka',max:120,dist:[0,1990,3520],stations:['Nairobi','Voi','Mombasa'],via:5}
);
function wildBend(x){
 const d=routes[route].dist;
 for(let j=1;j<d.length;j++){
  const t=(x-d[j-1]-44)/(d[j]-d[j-1]-(route===12?119:194));
  if(t>0&&t<1)return (j===1?1:-1)*sin(PI*t)**2*(route===12?49*cos(3*PI*t):68*cos(PI*t*3))
 }
 return 0
}
const wildBlack='202429',brass='d5a555',billyGreen='195946',billyRed='a02c20',kenyaRed='db421c',kenyaOrange='ff922e',railWhite='f3f1e7',wildGlass='29475a';
let billyParts,billyPassengers;
function trainEnamel(fn){
 return mesh(()=>{
  fn();
  for(let j=9;j<usedFloats;j+=11)if(geom[j]===-1)geom[j]=-2
 })
}
function rollingAxle(x,r,offset=.81){
 for(let s of [-1,1]){
  const disc=(color,width,d)=>rod(color,[x,r,s*d],[x,r,s*(d+.135)],width,width,16);
  disc('52565a',r,offset-.13);disc(wildBlack,r*.85,offset);disc('7c8280',r*.32,offset+.048)
 }
}
function billyEngine(){
 const B=wildBlack,G=billyGreen,R=billyRed;
 box(B,-5,.879,0,9.81,.39,1.56);
 box(B,-5,1.136,0,9.53,.145,2.51);
 box('d73520',-.25,1.01,0,.24,.43,2.62);
 for(let j=-7;j<=7;j++)rod(B,[-.29,.87,j*.157],[.09-.24*abs(j)/7,.225,j*.178],.039);
 rod(B,[.09,.215,0],[-.182,.215,1.29],.063);rod(B,[.09,.215,0],[-.182,.215,-1.29],.063);
 box(B,-.02,.91,0,.56,.206,.28);
 for(let s of [-1,1]){
  rod(B,[-.26,1.03,s*.9],[.036,1.03,s*.9],.118);
  rod('49484a',[.036,1.03,s*.9],[.085,1.03,s*.9],.199)
 }
 const drum=(c,x,X,r)=>rod(c,[x,2.074,0],[X,2.074,0],r,r,28);
 drum(G,-7.2,-2.62,.94);drum(B,-2.65,-.92,.963);
 for(let x of [-5.91,-4.24,-3.11,-2.586,-1.13])drum(x< -2.63?brass:'404249',x,x+.062,.976);
 drum('3b3e40',-.94,-.85,.878);drum(B,-.85,-.793,.82);drum('343236',-.793,-.73,.19);
 for(let j=0;j<14;j++){
  const a=j*PI/7,y=2.074+.744*cos(a),z=.744*sin(a);
  rod('777474',[-.81,y,z],[-.75,y,z],.05)
 }
 for(let a of [-.69,1.03])rod('a3a29b',[-.703,2.074,0],[-.692,2.074+cos(a)*.514,sin(a)*.514],.032);
 for(let [y,h,r,R] of [[2.93,3.12,.393,.211],[3.12,3.52,.211,.246],[3.52,3.87,.246,.45],[3.87,3.956,.476,.476]])rod(B,[-1.956,y,0],[-1.956,h,0],r,R,22);
 for(let x of [-4.18,-5.7]){
  rod(G,[x,2.833,0],[x,3.306,0],.436,.339,18);
  ball(G,x,3.306,0,.339,.178,.339,20);
  rod(brass,[x,3.059,0],[x,3.102,0],.406,.401,18)
 }
 for(let s of [-1,1]){
  const tank=(c,x,y,w,h,z,d)=>box(c,x,y,z*s,w,h,d);
  tank(G,-4.796,1.87,4.104,1.317,.963,.58);
  tank('367f57',-4.81,1.89,3.855,1.093,1.256,.026);
  for(let y of [1.357,2.408])tank(brass,-4.81,y,3.855,.032,1.28,.022);
  for(let dx of [-6.72,-2.91])tank(brass,dx,1.89,.034,1.09,1.28,.023);
  for(let x=-6.66;x< -2.9;x+=.32)ball(B,x,1.31,s*1.262,.027);
  rod(brass,[-6.85,2.756,s*.8],[-1.06,2.756,s*.8],.044);
  rod(B,[-2.15,.82,s*.953],[-1.17,.82,s*.953],.35,.35,18);
  rod('666766',[-1.2,.82,s*.953],[-1.106,.82,s*.953],.335,.335,18);
  tank(G,-8.19,1.83,2.62,1.304,1.148,.132);
  tank(B,-8.19,2.492,2.64,.073,1.148,.187);
  for(let x of [-7,-9.41])tank(G,x,3.036,.19,1.17,1.136,.16);
  tank(brass,-8.16,1.855,.997,.563,1.225,.057);tank(B,-8.16,1.855,.93,.49,1.264,.048);
  for(let y of [1.659,1.866,2.075])tank(brass,-8.37,y,.28,.044,1.294,.047);
  for(let y of [1.758,1.966])tank(brass,-8.24,y,.047,.212,1.294,.047);
  for(let k of [-1,1])rod(brass,[-7.946+ k*.16,1.67,s*1.296],[-7.946,2.074,s*1.296],.025);
  tank(brass,-7.946,1.813,.206,.039,1.296,.047);
  for(let y of [.374,.656,.944])tank(B,-9.084,y,.786,.083,1.165,.35)
 }
 box(G,-7.014,2.97,0,.138,1.156,2.212);
 box(G,-9.423,2.46,0,.138,2.19,2.212);
 for(let s of [-1,1]){
  rod(brass,[-6.965,3.064,s*.584],[-6.878,3.064,s*.584],.388,.388,22);
  rod(wildGlass,[-6.872,3.064,s*.584],[-6.858,3.064,s*.584],.337,.337,22)
 }
 box(B,-8.205,3.64,0,2.968,.17,2.804,.964);
 box(B,-8.21,3.76,0,2.91,.083,2.019);
 rod(brass,[-1.24,3.18,0],[-.87,3.18,0],.259,.259,16);
 rod('fff3c9',[-.875,3.18,0],[-.844,3.18,0],.208,.208,16);
 // Ejector and steam line, sandbox feeds, inspection covers and front brake hose.
 const pipe=(c,r,...p)=>{for(let i=1;i<p.length;i++)rod(c,p[i-1],p[i],r,r,7)};
 for(let s of [-1,1]){
  const rail=(c,r,...path)=>pipe(c,r,...path.map(([x,y,d])=>[x,y,s*d]));
  for(let x of [-6.38,-5.27,-3.67,-2.36,-1.23]){
   rail('424848',.029,[x,2.616,.605],[x,2.756,.805]);
   oval(brass,x,2.756,s*.8,.061,.061,.061,7,4)
  }
  rail('a5673e',.046,[-6.93,2.639,.936],[-2.747,2.639,.936],[-2.493,2.43,.994],[-2.493,1.444,.994],[-1.758,1.444,.994],[-1.758,1.131,.994]);
  for(let y of [1.587,2.272])rail(brass,.074,[-2.493,y,.994],[-2.493,y+.069,.994]);
  rail('343d40',.051,[-6.839,.948,1.176],[-2.231,.948,1.176]);
  rail('aea598',.027,[-6.78,1.171,1.257],[-.43,1.171,1.257]);
  for(let x of [-9.426,-8.746]){
   rail(brass,.032,[x,.943,1.26],[x,2.33,1.26],[x,2.37,1.186])
  }
  for(let x=-6.66;x< -2.9;x+=.29)rod('96a170',[x,2.469,s*1.262],[x,2.469,s*1.287],.022,.022,6);
  rod(G,[-5.64,2.512,s*.947],[-5.64,2.6,s*.947],.271,.269,14);
  rod(B,[-5.64,2.601,s*.947],[-5.64,2.661,s*.947],.253,.269,14);
  for(let i=0;i<5;i++){
   const t=i*PI*.4;
   rod('a9a69d',[-1.1,.82+.273*sin(t),s*.953+.273*cos(t)],[-1.058,.82+.273*sin(t),s*.953+.273*cos(t)],.029,.029,6)
  }
  for(let j=0;j<4;j++)box('4f5356',-.12,1.019,s*(.314+j*.142),.054,.051,.056);
  box(B,-1.214,1.438,1.064*s,.257,.441,.241);
  rod('e4d7b1',[-1.089,1.47,s*1.065],[-1.063,1.47,s*1.065],.088,.088,12);
  box('383e40',-8.194,3.535,s*1.334,2.98,.081,.156);
  box('bba165',-8.19,2.504,s*1.254,2.153,.056,.063)
 }
 pipe(B,.053,[-.12,.94,-.55],[.127,.86,-.55],[.197,.427,-.416],[.13,.478,-.252]);
 pipe(brass,.048,[-6.92,2.961,.031],[-6.36,3.139,.031],[-6.36,3.628,.031]);
 rod('a27f40',[-6.36,3.209,.031],[-6.36,3.528,.031],.091,.084,12);
 box(B,-1.233,3.029,0,.291,.222,.439);
 rod('4d5153',[-1.061,3.18,0],[-1.018,3.18,0],.272,.272,18);
 for(let y of [1.86,2.29])box('57595d',-.776,y,-.566,.113,.091,.533);
 box('797570',-.711,2.072,-.748,.068,.59,.067);
 // A capped driver in the open cab.
 oval('293f54',-7.811,2.466,.837,.285,.449,.235);
 oval('cc8d65',-7.796,3.029,.855,.172,.214,.167);
 oval('233240',-7.8,3.183,.855,.204,.119,.201);
 oval(B,-7.707,3.144,.874,.209,.029,.19);
 for(let s of [-1,1])oval(B,-7.632,3.05,.857+s*.066,.017);
 pipe('374d63',.097,[-7.826,2.719,1],[-7.879,2.579,1.19],[-7.514,2.565,1.202]);
 oval('cc8d65',-7.451,2.565,1.202,.09,.078,.081);
 for(let x of [-.934,-8.46])rollingAxle(x,.388,.47)
}
function buildBillyGear(){
 const wheel=trainEnamel(()=>{
  rod('57575a',[0,0,-.076],[0,0,.076],.625,.625,24);
  for(let s of [-1,1]){
   rod(wildBlack,[0,0,.076*s],[0,0,.09*s],.559,.559,24);
   for(let j=0;j<12;j++)rod(billyRed,[0,0,.109*s],[.545*cos(j*PI/6),.545*sin(j*PI/6),.109*s],.046);
   rod('a4a8a4',[.254,0,s*.14],[.254,0,s*.333],.099)
  }
 });
 const link=trainEnamel(()=>{
  box('c8c2aa',-1.446,0,0,3.108,.136,.111);
  for(let j=0;j<3;j++)rod(wildBlack,[-j*1.446,0,-.094],[-j*1.446,0,.094],.067)
 });
 billyParts={wheel,link}
}
function billyGear(x,z,a,display){
 if(inCab()&&!display)return;
 for(let s of [-1,1]){
  const t=(display?0:-pos/.625)+s*PI/4;
  function put(m,u,y,d,q=0){draw(m,x+u*cos(a)-d*sin(a),y,z+u*sin(a)+d*cos(a),a,true,q)}
  for(let j=0;j<3;j++)put(billyParts.wheel,-3.052-j*1.446,.625,s*.677,t);
  put(billyParts.link,-3.052+.254*cos(t),.625+.254*sin(t),s*.99)
 }
}
function madarakaEngine(){
 const W=railWhite,B=wildBlack,O=kenyaOrange,R=kenyaRed;
 box(B,-9.56,.65,0,18.33,.81,2.72);
 for(let x of [-2,-3.62,-5.24,-13.7,-15.32,-16.94])rollingAxle(x,.53);
 box(W,-9.95,2.047,0,17.598,2.18,3.018);
 box(R,-9.95,3.41,0,17.598,1.094,3.018);
 box('c2c3bd',-10.12,4.06,0,16.98,.241,3.013,.84);
 for(let x of [-6,-11,-16]){
  box('555c61',x,4.23,0,2.79,.23,2.36);
  for(let j=-4;j<=4;j++)box('919599',x+j*.279,4.36,0,.125,.043,2.22)
 }
 // Faceted sloping cab with two windscreens and an orange belt wrapping around the nose.
 const bands=[[.34,-.53,1.235],[.98,-.21,1.38],[1.14,-.098,1.4],[1.7,-.062,1.409],[1.9,-.08,1.417],[2.43,-.21,1.416],[2.6,-.27,1.411],[3.57,-1,1.382],[3.85,-1.216,1.345],[4.055,-1.51,1.219]];
 const profile=([y,x,z])=>[[-2,y,-1.513],[x-.35,y,-z],[x,y,-z+.37],[x,y,z-.37],[x-.35,y,z],[-2,y,1.513]];
 const paint=[B,R,W,O,R,B,wildGlass,B,R];
 for(let i=0;i<paint.length;i++){
  const a=profile(bands[i]),b=profile(bands[i+1]);
  for(let j=0;j<5;j++)quad(i===6&&j!==2?B:paint[i],a[j],a[j+1],b[j+1],b[j])
 }
 cap(R,profile(bands.at(-1)));
 for(let s of [-1,1]){
  const side=(c,x,y,w,h,z=1.521)=>box(c,x,y,s*z,w,h,.044);
  side(R,-9.948,2.394,17.626,.978);side(O,-9.948,1.805,17.63,.213,1.547);
  side(R,-9.948,1.043,17.63,.206);
  for(let u of [-3.61,-15.31]){
   side('3a4143',u,.602,4.658,.374,1.377);
   for(let j of [-1.614,0,1.614]){
    rod('555c65',[u+j,.518,s*1.375],[u+j,.518,s*1.478],.235,.235,12);
    rod('282e32',[u+j,.518,s*1.48],[u+j,.518,s*1.512],.141,.141,12)
   }
  }
  for(let k=0;k<4;k++)side('bbc1bc',-4.1,.262+k*.218,.769,.052,1.52);
  side(B,-2.353,3.14,1.957,1.106,1.545);
  side(wildGlass,-2.39,3.16,1.614,.943,1.578);
  side('682c26',-4.09,2.4,1.088,2.69);side(R,-4.09,2.4,.953,2.56,1.554);
  side(wildGlass,-4.09,3.047,.62,.75,1.593);
  for(let x of [-6.15,-9.02,-15.82]){
   side('472d29',x,3.356,2.48,.928);
   for(let j=0;j<7;j++)side('a65239',x,2.953+j*.13,2.484,.052,1.55)
  }
  for(let x of [-4.75,-3.44])rod('c6cddd',[x,1.06,s*1.59],[x,2.51,s*1.59],.036);
  // Coach-builder's plate, hinged access panels and side mirror.
  side(B,-2.58,3.126,.069,.947,1.601);
  side('472d29',-4.103,2.52,.836,.047,1.599);
  side('d1d2cb',-3.791,2.221,.054,.343,1.607);
  for(let y of [1.328,2.417,3.414])side('c2c1be',-4.559,y,.081,.148,1.587);
  rod('303638',[-1.794,3.511,s*1.562],[-2.054,3.477,s*1.888],.036);
  box(B,-2.046,3.279,s*1.891,.108,.464,.243);
  box('adc8d5',-2.108,3.279,s*1.891,.023,.386,.199);
  for(let x of [-5.788,-8.19,-10.709,-13.19,-15.73,-18.113]){
   side('ad3923',x,2.371,.037,.969,1.56);
   side('a5a6a4',x,1.431,.036,.549,1.548);
   side('dfb9a2',x+.151,2.661,.134,.04,1.567)
  }
  for(let x of [-6.15,-9.02,-15.82]){
   for(let j of [-1,1])side('762819',x+j*.451,3.365,.037,.931,1.578)
  }
  for(let x of [-2,-3.62,-5.24,-13.7,-15.32,-16.94]){
   side('757878',x,.889,.91,.08,1.409);
   for(let d of [-1,1])for(let i=0;i<4;i++)side(i%2?'242b34':'777b7e',x+d*.388,.477+i*.085,.239,.088,1.461);
   rod('9ca5aa',[x,.514,s*1.501],[x,.514,s*1.543],.086,.086,10)
  }
  side('3f454b',-9.475,.579,5.021,.651,1.397);
  for(let x of [-7.519,-9.49,-11.428])side('888782',x,.583,.069,.65,1.443);
  for(let j of [-1,1]){
   const d=s*(.911+j*.124);
   rod(B,[-.108,1.449,d],[-.033,1.449,d],.122,.122,16);
   rod('ffffdb',[-.034,1.449,d],[-.019,1.449,d],.084,.084,16)
  }
  rod('45454a',[-2.821,4.29,s*.393],[-1.893,4.29,s*.393],.073,.143,14);
  rod('1a1e22',[-1.891,4.29,s*.393],[-1.88,4.29,s*.393],.119,.119,14);
  box('45484b',-2.637,4.186,s*.389,.139,.237,.259);
  rod(B,[-.247,2.605,s*.986],[-.993,3.576,s*.96],.052);
  rod('27333c',[-.296,.841,s*.539],[-.012,.66,s*.748],.049);
  rod('27333c',[-.012,.66,s*.748],[-.015,.331,s*.696],.049);
  box('ba3921',-.391,.456,s*.841,.214,.375,.891);
  box('ece6cf',-.253,.794,s*.849,.081,.115,.556);
  carLettering(6,-12.303,3.431,s*1.571,3.795,.487);
  carLettering(7,-2.291,2.236,s*1.584,1.128,.237);
  rod(B,[-.275,2.612,s*.2],[-.738,3.218,s*.824],.03);
  rod(B,[-.27,2.614,s*.194],[-.793,3.32,s*.384],.029);
  rod(B,[-.794,3.32,s*.384],[-.878,3.43,s*.618],.026)
 }
 rod(B,[-.264,2.59,0],[-1.015,3.57,0],.056);
 box('080e13',-.259,2.2,0,.319,.384,1.427);
 for(let s of [-1,1])rod('fff2c4',[-.106,2.2,s*.19],[-.062,2.2,s*.19],.131,.131,14);
 box(B,-.21,.678,0,.834,.315,.457);
 box('464954',.165,.68,0,.146,.198,.223);
 // Small Kenyan flag on the nose.
 box('f6f3eb',-.031,1.416,0,.052,.401,.769);
 for(const [y,c] of [[1.29,'037444'],[1.416,'bc2529'],[1.542,'171e21']])box(c,-.001,y,0,.024,.099,.731);
 ball('fcf6dc',.018,1.416,0,.027,.155,.091);
 ball('95251e',.035,1.416,0,.03,.127,.072);
 ball('171e21',.051,1.416,0,.027,.073,.026)
}
function carLettering(id,x,y,z,w,h){
 const d=Math.sign(z)*w/2;
 label(id,[x-d,y+h/2,z],[x+d,y+h/2,z],[x+d,y-h/2,z],[x-d,y-h/2,z])
}
function coachGlass(x,y,z,w,h){
 // Match the glass and parallax seat material exported by Blender.
 const a=[x-w/2,y-h/2,z],b=[x+w/2,y-h/2,z],c=[x+w/2,y+h/2,z],d=[x-w/2,y+h/2,z];
 const start=usedFloats;
 quad([0,0,w/1.835],a,b,c,d);
 let j=start;
 for(let [u,v] of [[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){
  geom[j+6]=u;geom[j+7]=v;geom[j+9]=-3;j+=11
 }
}
function billyRiders(){
 return [[-2.21,1,'c4342b','e9aa77','3d3026'],[-4.09,-1,'367cab','b06841','1e1820'],[-7.73,1,'25777a','975d3e','221d20'],[-8.77,1,'e8a429','fcc193','8a5a35']].map(([x,s,c,skin,hair])=>mesh(()=>{
  const y=x===-8.77?2.347:2.51;
  oval(c,x,y-.437,.85*s,.262,.439,.194);
  oval(skin,x,y,.881*s,.168,.218,.184);
  oval(hair,x,y+.132,.866*s,.187,.134,.191);
  for(let d of [-1,1]){
   oval('292526',x+d*.07,y+.03,1.054*s,.018,.021,.017,6,4);
   rod(c,[x+d*.212,y-.26,s*.91],[x+d*.268,1.897,s*1.125],.094,.071);
   oval(skin,x+d*.27,1.885,s*1.189,.068,.071,.089)
  }
 }))
}
function wildCoach(au,l){
 const c=au?'8d3225':railWhite,border=au?'dbac69':kenyaOrange,z=au?1.22:1.482;
 const x=-l/2;
 box(wildBlack,x,.716,0,l-.72,.37,z*1.92);
 box(wildBlack,x,.665,0,l,.154,.53);
 for(let d of [1.53,2.88,l-2.88,l-1.53])rollingAxle(-d,.437,au?.476:.78);
 for(let s of [-1,1]){
  box(c,x+s*(l*.5-.34),2.073,0,.148,2.31,z*2);
  box('283442',x+s*(l*.5-.217),2.1,0,.126,2.3,1.47);
  for(let k of [-1,1]){
   const w=l*.5-1.02,u=x+k*(w+.001+1.48)/2;
   box(c,u,1.371,s*z,w,.953,.113);
   box(border,u,1.82,s*z,w,.059,.166);
   if(!au){
    box(kenyaRed,u,2.517,s*z,w,1.34,.116);
    box(border,u,1.991,s*(z+.069),w,.189,.051)
   }
   for(let j=0,n=au?3:6;j<n;j++){
    const a=u+(j-(n-1)/2)*w/n;
    if(au){
     box(c,a+w/n*.5,2.489,s*z,.092,1.436,.129);
     box('b45235',a,1.389,s*(z+.057),w/n-.11,.666,.048);
     box('903325',a,1.389,s*(z+.084),w/n-.211,.581,.027);
     for(let q of [-1,1])box('be8050',a+q*.261,1.398,s*(z+.104),.023,.552,.018);
     box('68412b',a,1.373,s*.854,1.17,.816,.563);
     for(let v of [2.002,2.215])box('b58f68',a,v,s*z,w/n,.04,.04)
    }else{
     box(wildBlack,a,2.617,s*(z+.085),1.22,.938,.075);
     coachGlass(a,2.617,s*(z+.133),1.123,.832);
     box('aac2c6',a,2.138,s*(z+.116),1.122,.027,.049);
     box('a52f1d',a+w/n*.5,2.618,s*(z+.073),.027,1.31,.028)
    }
   }
   box(c,x+k*.76,2.015,s*z,.103,2.31,.138)
  }
  for(let d of [1.53,2.88,l-2.88,l-1.53]){
   const depth=au?.843:1.101;
   box('30353a',-d,.503,s*depth,1.36,.231,.183);
   rod('656567',[-d,.47,s*depth],[-d,.47,s*(depth+.147)],.173,.173,10)
  }
  if(au){
   for(let v of [.944,3.122])box(brass,x,v,s*(z+.088),l-.581,.041,.046);
   for(let d of [-1,1])box('482721',x+d*2.744,3.19,s*(z+.089),3.765,.218,.048)
  }else{
   box(kenyaRed,x,1.018,s*(z+.074),l-.551,.106,.045);
   carLettering(6,x+4.7,1.39,s*(z+.071),3.397,.417);
   box('363b41',x,.474,s*1.231,5.377,.497,.339)
  }
  box(c,x,3.212,s*z,l-.412,.243,.142)
 }
 box(au?'4c5150':'9eabb2',x,3.504,0,l-.285,.398,2*z+.387,.823);
 box(au?'626363':'b9babc',x,3.741,0,l-.391,.107,z*1.32)
}
function wildStock(){
 const au=route===12,l=au?10.4:19.2,m=au?11.2:21.3,z=au?1.362:1.658;
 train=trainEnamel(au?billyEngine:madarakaEngine);
 if(au){buildBillyGear();billyPassengers=billyRiders()}else billyPassengers=null;
 car=trainEnamel(()=>wildCoach(au,m));
 door=trainEnamel(()=>{
  box(au?'953b2b':kenyaRed,0,au?1.384:2.038,z,1.42,au?.94:2.23,.113);
  box(au?brass:kenyaOrange,0,1.841,z,1.44,.084,.162);
  if(!au)box(wildGlass,0,2.597,z+.076,.871,.941,.044);
  rod('dcd5c3',[.51,1.532,z+.119],[.51,1.767,z+.119],.037)
 });
 consist=[{body:train,distance:0,length:l,entrances:[]}];boardingPoints=[];
 for(let j=0;j<(au?4:5);j++){
  const distance=l+m*j;
  consist.push({body:car,length:m,distance,entrances:[m/2]});
  if(j<3)boardingPoints.push(distance+m/2)
 }
}

function wildStation(i){
 const au=route===12,span=au?65:130,paint=au?billyGreen:kenyaRed;
 const mid=10-span/2;
 box('947c65',mid,.082,5.58,span,1.52,7.63);
 box(au?'ceae8c':'d6cdc4',mid,.842,5.58,span,.114,7.63);
 box('ffe69d',mid,.909,2.053,span,.039,.41);
 for(let j=7;j>10-span;j-=5){
  box(paint,j,1.009,8.981,.106,2.63,.118);
  for(let y of [1.36,2.01])box(iron,j-2.5,y,8.99,5,.077,.089)
 }
 if(au){
  box('f1cb92',-17,1.363,-8.22,26,4.418,6.43);
  for(let j=0;j<14;j++)box('bd8458',-17,.126+j*.25,-4.99,26,.046,.048);
  for(let s of [-1,1]){
   const z=-8.26;
   quad('79463a',[-32,5.39,z],[-2,5.39,z],[-2,3.54,z+4.81*s],[-32,3.54,z+4.81*s]);
   tri('ffe4b2',[-4,3.52,z],[-4,3.52,z+s*3.23],[-4,5.37,z])
  }
  for(let j=-28;j<=-6;j+=3.5){
   box(billyGreen,j,1.86,-4.88,1.551,1.939,.148);
   box('38505c',j,1.86,-4.782,1.339,1.712,.082);
   box(ivory,j,1.86,-4.721,.078,1.715,.041);
   box(ivory,j,1.86,-4.721,1.339,.078,.041);
   box(billyGreen,j,1.51,-3.813,.136,4.17,.142)
  }
  for(let j=-6;j>10-span;j-=12){
   box(wood,j,1.316,7.29,3.55,.14,1.043);
   for(let s of [-1,1])box(iron,j+s*1.41,1.216,7.32,.128,.666,.743)
  }
 }else{
  const roof=i===1?'be6340':'d7dbe0';
  box('dcd4bf',-40,4.78,-17,93,12,16);
  for(let j=0;j<3;j++)box('356478',-40,2.259+j*3.33,-8.952,93,2.31,.152);
  for(let x=-85;x<=4;x+=4)box('f8ebdf',x,5,-8.84,.234,11.38,.36);
  for(let x=-110;x<10;x+=12){
   const h=i===1?6.73:8.84+2.55*sin(x*.057);
   box(railWhite,x,3.366,-4.827,.47,8,.443);
   rod(railWhite,[x,4.81,-4.83],[x,6.8,-1.98],.179);
   quad(roof,[x-6,6.86,-1.64],[x+6,6.86,-1.64],[x+6,h+4,-13.53],[x-6,h+4,-13.53]);
   box(kenyaOrange,x,6.81,-1.63,12,.442,.34);
   box(kenyaRed,x,1.33,8.72,.412,1.387,.31)
  }
  for(let y of [5.95,6.29])box(kenyaRed,-40,y,-8.21,92,.265,.334)
 }
 for(let x=-6;x>10-span;x-=au?23:32){
  const height=x===-6?4.65:3.19;
  for(let s of [-1,1])box(iron,x+3.46*s,(height-.6)/2,-3.39,.138,height+.6,.14);
  box(paint,x,height,-3.36,7.311,1.43,.178);
  sign(i,x,height,-3.235,7.117,1.229)
 }
}
function treeFern(){
 rod('523820',[0,-.8,0],[0,2.17,0],.209,.311,7);
 for(let j=0;j<11;j++){
  const a=j*2.4,r=1.69+j%4*.315;
  const p=(t,d)=>[r*t*cos(a)-d*sin(a),2.1+sin(t*PI)*.91-t*t*(j%3*.55),r*t*sin(a)+d*cos(a)];
  for(let k=0;k<6;k++){
   let t=k/6;
   for(let s of [-1,1])tri(s<0?'58a043':'83b73d',p(t,0),p(t+.184,0),p(t+.212,s*(1-t)*.496))
  }
 }
}
function mountainAsh(h){
 const bark='c0afa0';
 rod('785d49',[0,-1,0],[0,4.29,0],.695,.437);
 rod(bark,[0,4.29,0],[.44,h,0],.455,.14);
 for(let j=0;j<5;j++){
  let a=j*2.396,x=3.92*cos(a),z=3.92*sin(a),y=h-4.1+j;
  rod(bark,[.26,y-3.64,0],[x,y,z],.234,.09,6);
  const tint=snow(j%2?'367456':'639355');
  oval(tint,x,y,z,3.07,1.66,3.11,7,5);
  for(let t of [a,a+1.57])frond(4,x,y-3.84,z,10.48,7.36,t)
 }
}
function acacia(){
 rod('624335',[0,-1,0],[.86,3.75,0],.426,.259);
 for(let i=0;i<6;i++){
  const a=i*2.4,x=4.125*cos(a),z=4.456*sin(a),y=5.377+.58*sin(a*3);
  rod('624335',[.654,2.84,0],[x,y,z],.212,.096,6);
  oval(snow(i%2?'748940':'596936'),x,y,z,3.24,.879,3.24,8,4);
  for(let t of [a,a+1.57])frond(5,x,y-2.37,z,10.3,4.97,t)
 }
}
function koala(){
 const grey='a4a4a7';
 rod('9b7963',[0,-.8,-1.02],[0,7,-1.16],.48,.29);
 oval(grey,0,1.29,0,.852,1.312,.846,12,7);
 oval('e8dfcb',-.581,1.33,0,.37,.878,.535);
 oval(grey,0,2.715,0,1.045,.942,1.133,14,9);
 for(let s of [-1,1]){
  oval(grey,0,3.113,s*1.023,.407,.621,.597);
  oval('edd0ba',-.304,3.11,s*1.045,.186,.368,.372);
  oval(wildBlack,-.931,2.843,s*.463,.101,.136,.101);
  oval(ivory,-1.013,2.881,s*.48,.029);
  oval('b88473',-.992,2.59,s*.571,.048,.077,.148);
  for(let j=0;j<7;j++)oval(grey,.012,3.1+.542*cos(j),s*(1.042+.514*sin(j)),.191,.185,.173,7,4);
  oval(grey,-.551,.686,s*.616,.496,.416,.332);
  oval(grey,-.454,1.91,s*.586,.431,.266,.536)
 }
 oval('33272a',-1.024,2.566,0,.221,.374,.266,11,7)
}
function kangaroo(){
 const c='b57241';
 oval(c,0,1.193,0,.596,.872,.643,12);
 rod(c,[0,1.14,0],[-.436,2.535,0],.572,.23,13);
 oval(c,-.548,2.593,0,.531,.367,.37,12);
 oval('eed2a5',-.49,1.63,0,.259,.592,.39);
 oval('e8c299',-.849,2.473,0,.232,.144,.247);
 oval('33272a',-1.014,2.541,0,.134,.138,.152);
 rod(c,[.32,1.047,0],[1.368,.189,0],.32,.14);
 rod(c,[1.34,.192,0],[2.534,.029,0],.139,.038);
 for(let s of [-1,1]){
  rod(c,[-.42,2.73,.19*s],[-.184,3.528,.413*s],.16,.045);
  rod('e4a77a',[-.524,2.877,.224*s],[-.26,3.411,.388*s],.078,.021);
  oval(ivory,-.725,2.742,.371*s,.016);
  oval(ink,-.69,2.716,.321*s,.063);
  oval(c,-.165,.726,s*.45,.45,.611,.325);
  oval(c,-.59,.18,s*.45,.704,.151,.208);
  rod(c,[-.26,1.956,s*.295],[-.943,1.49,s*.261],.159,.087)
 }
}
function coastDhow(){
 box('85432a',0,.316,0,8.62,.93,2.23,1.24);
 box('f4d28e',0,.87,0,10.72,.174,2.806);
 rod(wood,[0,.77,0],[0,9.73,0],.113);
 rod(wood,[-4.55,2.44,0],[3.327,11.6,0],.077);
 tri(ivory,[-4.55,2.44,0],[3.327,11.6,0],[3.78,1.76,0])
}
function buildWild(){
 sections=new Map();sights={};
 people=makeTravellers();
 stations=stops.map((_,i)=>mesh(()=>wildStation(i)));
 if(route===12){
  buildSteamClouds();
  sights.fern=mesh(treeFern);
  sights.gum=[14,23,29].map(h=>mesh(()=>mountainAsh(h)));
  sights.koala=mesh(koala);sights.roo=mesh(kangaroo)
 }else{
  buildSafariAnimals();
  for(const name of ['elephant','giraffe'])sights[name+'Calf']=safariAnimal(name,.59);
  sights.acacia=mesh(acacia);sights.palm=mesh(()=>palm(0,0,9));
  sights.dhow=mesh(coastDhow)
 }
}
function wildTile(x){
 const au=route===12,bridge=au&&x>=280&&x<=440,coast=!au&&x>=2850&&x<=3260;
 const water=au?x>1490&&x<=1660:coast;
 const terrain=mesh(()=>{
  let z=bend(x);
  const green=au?'528249':'d49855';
  if(bridge){
   box('559966',x,-14,0,20.05,2,450);
   const bank=(u,s)=>[u,-12.81,bend(u)+sin(u*.093)*3.81+s*(7.54+1.6*cos(u*.14))];
   for(let v=-10;v<10;v+=2){
    let u=x+v;
    quad('63adbd',bank(u,-1),bank(u+2,-1),bank(u+2,1),bank(u,1));
    for(let s of [-1,1]){
     const [a,y,b]=bank(u,s);
     ball(snow('49834d'),a,y,b+s*.8,1.58,.65+sin(u)*.23,1.21,6,3)
    }
   }
  }else if(water){
   box(au?'559fba':'41acbf',x,-3.95,0,20.04,.5,541);
   const sand=snow(au?'749850':'e6c286');
   // Match both tile ends along the curving shore. Slope the sand into the water.
   const edge=(u,y,v)=>[u,y,bend(u)+v+1.6*sin(u*.085)];
   for(let v=-10;v<10;v+=5){
    const left=x+v,right=left+5;
    quad(sand,edge(left,-.61,-12),edge(right,-.61,-12),edge(right,-.61,150),edge(left,-.61,150));
    quad(sand,edge(left,-.61,-12),edge(right,-.61,-12),edge(right,-4,-17),edge(left,-4,-17))
   }
   for(let j=0;j<12;j++)box('a7e4eb',x-8+j*1.5,-3.68,z-20-j*6,.77,.067,.25)
  }else box(snow(green),x,-1.65,0,20.04,2.1,510);
  if(!bridge&&!water&&!stops.some(st=>x>st-(au?65:130)&&x<st+15))verge(x,au,!au);
  for(let s of [-1,1]){
   if(water&&s<0)continue;
   if(au||x%60===0){
    const y=bridge?-17:-6,k=au?1:.64;
    ball(snow(au?'427753':'a17d60'),x,y,z+s*(au?66:132),au?34:87,k*(24+14*sin(x)),au?32:51,11,5)
   }
   if(bridge)continue;
   for(let j=0;j<22;j++){
    const u=x-10+j*.896,v=bend(u)+s*(2.85+abs(sin(u*95.87))*10);
    if(stops.some(d=>u>d-(au?60:125)&&u<d+12))continue;
    const c=au?j%2?'8fb647':'609344':j%2?'e2bd5e':'948332';
    for(let k=-1;k<=1;k++)tri(snow(c),[u-.117,-.64,v],[u+.204*k,.037+.256*cos(j),v+.12],[u+.14,-.64,v])
   }
   if(!water&&!places[route].some(p=>abs(p[0]-x)<30))for(let j=0;j<4;j++){
    let u=x-8+j*5.34;
    const v=bend(u)+s*(18+9*sin(u*.51));
    for(let t of [u,u+PI/2])frond(au?7:5,u,-1.02,v,6.1,2.612+sin(u),t)
   }
  }
 });
 const rails=mesh(()=>{
  if(!bridge){
   track(false,true)
  }else{
   // Open timber deck with paired stringers and braced bents over Monbulk Creek.
   for(let s of [-1,1]){
    for(let k=-10;k<10;k+=2){
     box('989a9a',k+1,-.078,s*.5,2,.157,.111);
     box('54372a',k+1,-.53,s*.52,2,.42,.279);
     box('5b4233',k+1,-.39,s*1.45,2,.191,.262)
    }
    for(let k=-10;k<10;k+=5){
     rod('664533',[k,-13,s*2.213],[k,-.752,s*.76],.242,.199);
     rod('80543f',[k,-.923,s*.75],[k+5,-12.5,s*2.07],.126);
     rod('765442',[k,-12.5,s*2.07],[k+5,-.923,s*.75],.126)
    }
   }
   for(let k=-10;k<10;k+=.625)box('88634c',k,-.225,0,.272,.18,2.79);
   for(let k=-10;k<10;k+=5)box('5c3c28',k,-.817,0,.419,.323,2.915)
  }
  for(let j=0;j<usedFloats;j+=11){
   const t=x+geom[j],u=geom[j+2],a=slope(t);
   geom[j]=t-u*sin(a);geom[j+2]=bend(t)+u*cos(a)
  }
 });
 terrain.tileX=rails.tileX=x;
 return {terrain,rails}
}
function wildWorld(){
 const mid=Math.round(pos/20)*20,au=route===12;
 trimSections(mid);
 for(let x=mid-260;x<=mid+260;x+=20){
  if(inCab()&&x<pos-62)continue;
  if(!sections.has(x))sections.set(x,wildTile(x));
  const {terrain,rails}=sections.get(x),cast=abs(x-pos)<54;
  draw(terrain,0,0,0,0,cast);draw(rails,0,0,0,0,cast);
  const near=stops.some(d=>x>d-(au?79:145)&&x<d+32);
  const trestle=au&&x>=280&&x<=440;
  const sight=places[route].some(p=>abs(p[0]-x)<32);
  for(let s of [-1,1]){
   if(au&&s<0&&x>1490&&x<=1660)continue;
   if(au){
    for(let k=0;k<4;k++){
     const u=x+k*5-9,v=bend(u),r=abs(Math.round(x/20)+k)%3;
     const dist=near?20+k*3:trestle?16+3*k:9+k*5+2*cos(u);
     // Keep the outside camera on the trestle side of the tree crowns.
     if(s>0&&!inCab()&&u>pos-44&&u<pos+28&&dist<(view===2?36:14))continue;
     draw(sights.gum[r],u,trestle?-12.8:0,v+s*dist,u,cast);
     if(!near&&!trestle&&abs(x-pos)<106&&(!sight||k===1)){
      if(s>0&&!inCab()&&abs(u-pos)<30)continue;
      const range=sight?11:4.85+1.29*sin(u);
      draw(sights.fern,u,0,v+s*range,u*.31,cast);
      if(!sight&&k%2&&abs(x-pos)<61)draw(sights.fern,u+2.25,-.89,v+s*(range+1.339),-u*.624,cast)
     }
    }
   }else if(s>0&&!inCab()&&abs(x-pos)<25)continue;
   else if(x>=2840){
    if(s>0||x>3260)draw(sights.palm,x,0,bend(x)+s*(near?22:10+2*sin(x)),x,cast)
   }else if(x%40===0||s<0){
    draw(sights.acacia,x,0,bend(x)+s*(near||sight?29:19+8*sin(x)),x*.27,cast)
   }
  }
 }
 stops.forEach((x,i)=>{if(x-pos<387&&x-pos> -248)draw(stations[i],x,0,0,0,abs(x-pos)<160)});
 for(let [x,type] of places[route]){
  if(abs(pos-x)>210)continue;
  let pop=found.has(x)?1:0;
  if(type==='dhow'){
   for(let j=0;j<3;j++)draw(sights.dhow,x+j*21,-3.65+.196*sin(time*1.7+j),bend(x)-25-j*12,.18+pop*.24)
  }else for(let s of [-1,1]){
   let u=x+s*4,y=-.58;
   if(type==='roo')y+=abs(sin(time*3+2*s))*(pop?1.31:.493);
   if(type==='koala')y+=.46+.28*sin(time*.8)+pop*1.12;
   if(!au&&s===1&&x===1620)continue;
   if(!au)u+=s>0?12:-2;
   const yaw=au?s*.41:PI/2+s*.72;
   draw(sights[type],u,y,bend(u)+s*(au?5.39:10),yaw+.145*sin(time*1.7)+pop*.39);
   if(!au&&s<0)draw(sights[type+'Calf'],u+3.46,y,bend(u+3.46)+s*7.63,yaw-.29+pop*.24)
  }
 }
}

