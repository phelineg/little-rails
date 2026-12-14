// Landmarks on the far side of the line
let meadow,cow,mill,blades,estate;
function farm(){
 cow=mesh(()=>{
  for(let side of [-1,1]){
   for(let end of [-1,1]){
    let x=.78*end,z=.41*side;
    rod('fff8e4',[x,-.449,z],[x*.87,.786,z],.124,.197);
    rod('383337',[x,-.584,z],[x,-.354,z],.168,.135)
   }
  }
  oval('fff8eb',0,.83,0,1.45,.82,.8,10,6);
  for(let side of [-1,1]){
   oval('383337',-.57,.94,side*.4,.65,.59,.43);
   oval('383337',.48,.76,side*.65,.35,.4,.21);
  }
  rod('eee1cb',[-1.28,1.004,0],[-1.684,.086,.084],.068,.04);
  oval(iron,-1.697,.057,.086,.086,.202,.084);
  rod('c84525',[.98,1.027,.401],[.98,1.132,.401],.729,.731,16);
  rod('dd993a',[.886,.586,.931],[.886,.809,.931],.145,.071);
  oval('fffaf1',.98,1.33,.41,.76,.72,.68);
  for(let s of [-1,1]){
   oval('433740',.98+s*.68,1.53,.39,.39,.18,.23);
   oval('fff5c9',.98+s*.44,1.88,.41,.112,.31,.12);
   oval(ivory,1+s*.28,1.505,1.082,.031);
   oval(ink,.98+s*.28,1.47,1.016,.082,.107,.079)
  }
  oval('ffad94',.98,1.04,1.06,.53,.31,.28);
  for(let s of [-1,1])oval('9f5747',.98+s*.19,1.07,1.31,.062)
 });
 meadow=mesh(()=>{
 for(let i=-5;i<=5;i++){
 let x=i*4;
 box('b97842',x,.18,0,.24,1.67,.24);
 if(i<5)for(let y of [.04,.62])box('ebbc72',x+2,y,0,4,.167,.11)
 }
 for(let x of [-12,11,15]){
 rod('e99f3c',[x,.32,-9],[x,.32,-11],1.09,1.09,12);
 rod('ffd46b',[x,.32,-8.97],[x,.32,-9.04],.86,.86,12)
 }
 });
 estate=mesh(()=>{
 if(route===1){
  box('ffe3b0',0,4,0,18,9,7);
  box(snow(slate),0,10,0,19,3.8,8,.63);
  for(let i=-3;i<=3;i++)windowArch(i*2,5.25,3.54,1.07,2.38);
  for(let x of [-9,9]){
   rod('f1c798',[x,-.65,2.75],[x,10,2.75],2.42,2.42,12);
   rod(snow(slate),[x,10,2.75],[x,17.4,2.75],3,.11,12);
   ball(gold,x,17.53,2.75,.28);
   windowArch(x,6.12,5.12,1.24,2.11)
  }
 }else{
  box('c23d31',0,3.3,0,14,7.9,8);
  for(let s of [-1,1]){
   tri('ca3a2d',[-7,7.2,4*s],[7,7.2,4*s],[0,11.38,4*s]);
   quad(snow('503e39'),[0,11.52,-4.7],[s*7.7,7,-4.7],[s*7.7,7,4.7],[0,11.52,4.7]);
   rod(ivory,[0,11.52,4.7],[s*7.7,7,4.7],.19);
   box(ivory,s*6.86,3.25,4,.36,7.8,.29)
  }
  box(ivory,0,2.37,4.11,6.75,6,.31);box('983326',0,2.26,4.32,6.25,5.55,.18);
  for(let s of [-1,1])rod(ivory,[s*3,-.4,4.47],[-s*3,4.92,4.47],.13);
  windowArch(0,7.75,4.1,1.9,1.36)
 }
 });
 mill=mesh(()=>rod('fffbed',[0,-.7,0],[0,13,0],.92,.42));
 blades=mesh(()=>{
 ball('f5eede',0,0,0,.67);
 for(let i=0;i<3;i++){
 let t=i*PI*2/3;
 rod('fffbed',[0,0,0],[sin(t)*7,cos(t)*7,0],.51,.086,6)
 }
 })
}
function countryside(pos,time,blast){
 for(let area of farms){
 if(abs(pos-area)>210)continue;
 let z=bend(area);
 draw(estate,area,0,z-26);draw(meadow,area,0,z-10);
 for(let i=0;i<6;i++){
 let dt=time-blast-i*.08;
 let jump=dt>=0&&dt<.74?sin(dt*PI/.74):0;
 draw(cow,area+5.88*i-14,.77*jump,z-13-i%3*1.72,sin(time*.8+i)*.26-.38)
 }
 for(let x of [area-25,area+29]){
 draw(mill,x,0,z-33);draw(blades,x,13,z-32.32,0,true,time*.71+x)
 }
 }
}
