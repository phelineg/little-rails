// The last leg of the three high-speed lines crosses a long inlet.
let crossing;
function buildCrossing(){
 const paint=['3a6879','f0ece0','ce412a'][route],wire=route===1?'6e8399':'e7e5d8';
 const tower=mesh(()=>{
  for(const z of [-9.71,4.46]){
   box('9aa7ad',0,-2.16,z,6,5.1,5);
   box(paint,0,17,z,3.54,36,2.38,.67);
   for(let y of [6.9,27.7,33.2])box('525f65',0,y,z,3.54-.03*y,.41,2.52);
   box('ff6147',0,35.18,z,.47,.42,.49);
   for(const sign of [-1,1])for(let i=1;i<=9;i++){
    const a=sign*9.34*i,b=16+i*1.94;
    rod(wire,[0,b,z],[a,.94,z],.085,.085,5);
    rod('667882',[a,.91,z],[a*.955,.91+b*.045,z],.183,.168,6)
   }
   box(paint,0,.37,z,180,.96,.85);
   for(let i=-85;i<90;i+=10)box('65737e',i,-.41,z+(z>0?-1:1),.76,.66,3.13)
  }
  for(const y of [12,29]){box(paint,0,y,-2.625,2.42,1.52,14.18);box(wire,-1.23,y,-2.625,.058,.17,12)}
  for(const z of [-7,1.75])box('fff4bb',0,11.1,z,.79,.34,1.277)
 });
 const island=mesh(()=>{
  for(let i=0;i<20;i++){
   const x=cos(i*2.4),z=sin(i*2.4);
   ball('7c8185',x*21,-3.69,z*14,6,2.4+rand()*2.9,5,7,5);
   if(i%3===0)woodland(x*16,z*11,5+rand()*4,route===0)
  }
  ball(snow('6d9145'),0,-3.2,0,24,5.12,16,19,7);
  if(!route){
   for(let i=0;i<4;i++)rod(i%2?'b33529':'f6efdb',[0,1+i*3.47,0],[0,4.47+i*3.47,0],3.7-i*.47,3.23-i*.47,18);
   rod(iron,[0,14.78,0],[0,15.46,0],2.96,2.96,20);
   rod('fff1a7',[0,15.46,0],[0,18,0],1.89,1.89,14);
   for(let i=0;i<16;i++){
    const a=i*PI/8;
    rod(iron,[1.91*cos(a),15,1.91*sin(a)],[1.91*cos(a),18,1.91*sin(a)],.108)
   }
   rod('bc3a31',[0,18,0],[0,20.56,0],2.64,.144,20);
   for(const s of [-1,1]){box('ac3429',s*9,2,1,7,5,6);box(snow('393e41'),s*9,5.77,1,8,2.84,7,.28);
    for(let i of [-1,1])for(let z of [-1,1])box('fff9dd',s*9+i*1.75,2.82,1+z*3,1.12,1.47,.15)}
  }else if(route===1){
   box('ead8b4',0,6,0,25,11,11);
   box(snow('415877'),0,14,0,27,6,13,.44);
   for(const s of [-1,1]){
    for(let i=-4;i<=4;i++)for(let y of [4,8.2,11.5]){
     box('fff5d8',i*2.25,y,s*5.59,1.45,2.66,.31);box('34506a',i*2.25,y,s*5.79,1,2.13,.14)
    }
    for(const z of [-5,5]){
     rod('efdeb6',[s*12,0,z],[s*12,14,z],3.522,3.165,14);
     rod('425572',[s*12,14,z],[s*12,22,z],4.03,.12,14);
     ball('dca642',s*12,22,z,.39)
    }
   }
  }else{pagoda();for(let x of [-12,11])sakura(x,3,8.91)}
 });
 const ferry=mesh(()=>{
  box('264360',0,-3.21,0,19,2.08,6.12,1.19);box('f3f6e8',0,-1.04,0,18,2.49,5.73);
  box('df4232',0,.23,0,18.43,.37,6.08);box('fff4d8',5,1.23,0,5,2.035,4.95);
  box('1b3754',5,1.67,0,5.09,.75,5.12);box('fae5c4',5,2.36,0,5.89,.34,5.75);
  rod('324455',[4,2,0],[4,5.65,0],.094);
  for(const z of [-1,1]){
   for(let i=-7;i<=7;i+=2)box('244661',i,-.81,z*2.872,1.47,1.18,.08);
   rod('f1b338',[-4,0,z],[-4,2.42,z],.833);rod(iron,[-4,2.42,z],[-4,2.96,z],.842)
  }
 });
 crossing={tower,island,ferry}
}
function showCrossing(p){
 if(abs(p-5290)>523)return;
 for(const x of [5200,5380])draw(crossing.tower,x,0,0,0,abs(p-x)<85);
 draw(crossing.island,5320,0,-56,-.44,false);
 draw(crossing.ferry,5220+sin(time*.069)*55,.139*sin(time*1.42),38,.28,false);
 for(let i=0;i<5;i++)draw(boat,5145+i*77,0,(i%2?-1:1)*(31+4*i),.32*i,false)
}
