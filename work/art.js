// Rounded cloth, skin and painted parts get continuous normals across facets.
function oval(c,x,y,z,w,h=w,l=w,n=10,m=7){
 const start=usedFloats;
 ball(c,x,y,z,w,h,l,n,m);
 for(let i=start;i<usedFloats;i+=11){
  let a=(geom[i]-x)/(w*w),b=(geom[i+1]-y)/(h*h),d=(geom[i+2]-z)/(l*l);
  const k=1/(Math.sqrt(a*a+b*b+d*d)||1);
  geom[i+3]=a*k;geom[i+4]=b*k;geom[i+5]=d*k
 }
}
// A jacket, head, shoes and a pair of articulated arms share one scale.
// Keep their pivots separate so the feet can stride while the face turns.
function makeTravellers(){
 const coats=['c43732','e5981a','157d74','476297','dc5376','306dbb','216876','cc6932','9071bd','364151','89a443','7b3344'];
 const complexions=['f1b484','8c4c33','ffcfaa','6b392a','cf8a59','f5ba88','b27048','f9c199','743f30','d8976e','f4cbaa','a05b3a'];
 const hair=['60342b','24171c','e5b05a','291d22','4e2822','ab5129','302625','d0c3b9','281e20','68524c','60362e','2b2226'];
 const count=route===5?12:8;
 return Array.from({length:count},(_,i)=>{
  let kid=[1,4,10].includes(i),scale=[1.01,.726,.957,1.077,.793,1.044,.98,.963,1.012,1.053,.74,.98][i];
  const jacket=coats[i],skin=complexions[route===13?[6,3,8,1,11,9,3,6][i]:i],locks=route===13&&i!==7?'291c1a':hair[i];
  const accent=['fff1d2','124955','f3b33e','c5e1ea','ffc44c','a1d9ff','ff9d59','f1c979'][i%8];
  const trousers=['2f4055','315a7b','404553','313043','523b64','355374'][i%6];
  const hat=i===0||i===4||weather===2&&i%3===0,pack=i%3===1||i===0,bag=[2,5,8].includes(i),specs=[3,7,10].includes(i);
  const part=fn=>mesh(()=>{
   fn();for(let j=0;j<usedFloats;j+=11)for(let k=0;k<3;k++)geom[j+k]*=scale
  });
  const body=part(()=>{
   // Rounded hem and collar, centre zip, two pocket welts.
   oval(trousers,0,.628,0,.222,.127,.146);
   rod(jacket,[0,.586,0],[0,1.078,0],.257,.211,14);
   oval(jacket,0,1.031,0,.291,.123,.193);
   oval(skin,0,1.169,0,.112,.156,.101);
   rod('38424a',[0,.621,-.257],[0,1.11,-.21],.011);
   box('f0d7b4',0,1.003,-.238,.023,.065,.016);
   for(let s of [-1,1]){
    rod(trousers,[s*.093,.689,-.235],[s*.188,.786,-.156],.013);
    if(pack)rod('36455a',[s*.19,1.115,-.047],[s*.158,.756,-.188],.032)
   }
   if(pack){
    oval('313e54',0,.863,.243,.23,.306,.141);
    oval(accent,0,.871,.306,.221,.255,.111);
    box(jacket,0,.798,.394,.304,.157,.058);
    box(ivory,0,.843,.431,.099,.034,.014)
   }
   if(i%2===0||weather===2){
    oval(accent,0,1.121,0,.247,.078,.252);
    rod(accent,[-.144,1.13,-.167],[-.078,.895,-.249],.049,.054,8);
    box(jacket,-.081,.919,-.303,.092,.032,.019)
   }else{
    for(let k=0;k<3;k++)oval(accent,0,.738+k*.112,-.248+k*.01,.018)
   }
   if(bag){
    const c=i===2?'bf5a34':'407774';
    for(let s of [-1,1]){
     rod(steel,[.418,.422,.21+s*.097],[.418,.782,.21+s*.097],.013);
     oval('31323a',.431,.051,.23+s*.161,.066,.059,.053)
    }
    box('30323b',.418,.776,.21,.046,.039,.248);
    rod('30323b',[.418,.776,.21],[.271,.645,.144],.027);
    oval(skin,.271,.645,.144,.069,.061,.066);
    box(c,.443,.308,.21,.23,.452,.392);
    for(let j=0;j<4;j++)box('f8d67e',.565,.307,.092+j*.081,.018,.347,.013);
    box('fff1d2',.574,.426,.21,.028,.064,.125)
   }
  });
  const head=part(()=>{
   const eyes='2d2125',r=kid?.307:.276;
   oval(skin,0,0,0,r,.309,r*.925,16,11);
   for(let s of [-1,1]){
    oval(skin,s*r,-.013,0,.055,.077,.049);
    oval('f29979',s*.157,-.069,-.754*r,.044,.024,.016);
    oval(eyes,s*.105,.008,-.86*r,.03,.046,.024);
    oval('fff7e9',s*.097,.022,-.933*r,.009);
    rod(locks,[s*.066,.083,-.846*r],[s*.14,.087,-.776*r],.012);
    if(specs){
     const point=t=>[s*.108+.082*cos(t),.007+.074*sin(t),-r*.967];
     for(let j=0;j<12;j++)rod('343349',point(j*PI/6),point((j+1)*PI/6),.009,.009,5);
     rod('343349',[s*.189,.009,-r*.967],[s*r,.023,0],.009)
    }
   }
   if(specs)box('343349',0,.028,-r*.967,.071,.015,.013);
   oval(skin,0,-.039,-.905*r,.032,.03,.033);
   for(let k=-3;k<=3;k++)oval('723533',k*.019,-.113+.0027*k*k,-.868*r,.015,.01,.009,6,4);
   oval(locks,0,.099,.063,r*1.065,.248,r*.976,12,8);
   if(i%3===1)for(let k=0;k<11;k++){
    const t=k*2*PI/11;
    oval(locks,.214*cos(t),.182+.046*sin(t*3),.208*sin(t),.113,.121,.121,8,5)
   }
   if(i===2||i===6||i===11){
    oval(locks,.01,.026,.162,.237,.297,.178);
    oval(locks,.038,.314,.144,.146,.138,.141)
   }
   oval(locks,-.099,.19,-.161,.179,.086,.096);
   if(hat){
    oval(jacket,0,.222,.005,r*1.107,.194,r*1.046,13);
    rod(jacket,[0,.13,0],[0,.209,0],r*1.114,r*1.11,15);
    if(i===0&&weather!==2)oval(jacket,0,.139,-.255,.253,.03,.166);
    else{
     oval(accent,0,.423,0,.083);
     rod(accent,[0,.157,0],[0,.176,0],r*1.121,r*1.121,15)
    }
   }
  });
  const leg=part(()=>{
   rod(trousers,[0,0,0],[0,-.545,0],.103,.076,9);
   oval('2a2430',.041,-.558,0,.159,.079,.095);
   oval('e5dfd6',.055,-.606,0,.158,.031,.099);
   for(let k=0;k<2;k++)box(accent,.108+k*.037,-.509-k*.013,0,.018,.014,.124)
  });
  const arm=part(()=>{
   oval(jacket,0,0,0,.107,.099,.103);
   rod(jacket,[0,0,0],[.045,-.341,0],.106,.075,9);
   rod(accent,[.045,-.332,0],[.046,-.37,0],.081,.08,9);
   oval(skin,.052,-.419,0,.073,.092,.077)
  });
  return {body,head,leg,arm,scale,bag,kid}
 })
}
function drawTraveller(id,x,z,angle,progress,waiting){
 const {body,head,leg,arm,scale,bag,kid}=people[id%people.length];
 const swing=waiting?0:sin(progress*PI*7)*.53;
 const base=funHeight(x)+.899+scale*abs(swing)*.096;
 const wave=waiting&&kid&&!gentleMotion?clamp(.65+1.6*sin(time*1.63+id)):0;
 const look=waiting&&!gentleMotion?.27*sin(time*1.12+id*3):0;
 draw(body,x,base,z,angle);
 draw(head,x,base+scale*1.401,z,angle+look,true,.04*sin(time*1.29+id));
 for(let s of [-1,1]){
  const offset=s*scale,turn=angle-PI*.5;
  draw(leg,x+.109*offset*cos(angle),base+.631*scale,z+.109*offset*sin(angle),turn,true,s*swing);
  const up=s===-1?wave:0;
  draw(arm,x+.266*offset*cos(angle),base+1.018*scale,z+.266*offset*sin(angle),up?angle:turn,true,up?up*(-2.45+.32*sin(time*8)):bag&&s>0?-.467:-s*swing*.82)
 }
}

