// Two seamless 8-seat strips share the last row of the sign atlas. The
// window shader shifts the view with the camera and selects the occupied strip.
function saloon(){
 const g=ctx;
 g.save();g.translate(0,902);g.scale(1,88/128);
 function oval(x,y,r,h,c){
  g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,h,0,0,2*PI);g.fill()
 }
 function rect(x,y,w,h,c,r=0){
  g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()
 }
 for(let occupied=0;occupied<=1;occupied++){
  const ox=1024*occupied;
  let ceiling=g.createLinearGradient(0,0,0,128);
  for(const [a,c] of [[0,'#262d35'],[.11,'#ccbaa0'],[.22,'#586471'],[.51,'#324655'],[1,'#0c1821']])ceiling.addColorStop(a,c);
  rect(ox,0,1024,128,ceiling);
  for(let i=0;i<8;i++){
   const x=ox+128*i;
   rect(x+1,9,126,5,'#fff3cd',2);
   rect(x+5,35,118,63,'#202e39',8);rect(x+9,38,110,56,'#668393',6);
   rect(x+12,39,103,7,'#96acb1',4);
   rect(x,28,128,4,'#a8b7b9');
   rect(x+7,68,64,69,'#1d3344',13);
   if(occupied&&i!==1&&i!==6){
    const u=x+54+sin(i*3)*11, y=62+cos(i*13)*6;
    const skin=['#edbd8d','#b37955','#ffd6ab','#834935'][i%4];
    rect(u-28,y+20,59,57,['#9a5349','#496965','#328190','#eab744'][i%4],23);
    oval(u,y,19,23,skin);oval(u-6,y-9,19,16,i%3?'#3a2a27':'#895731');
    oval(u-14,y,8,14,'#413030');oval(u+11,y+1,2.1,2.6,'#261e20');
    if(i===2){rect(u-20,y-25,41,17,'#e6a14c',8);rect(u-21,y-14,51,5,'#fecd66',2)}
   }
   rect(x+78,56,42,82,'#1c344b',11);
   rect(x+80,58,36,22,'#8097a4',8);
   rect(x+78,77,43,51,'#314758',7);
   rect(x+83,82,32,4,'#577587',2);
   if(i%3===0)rect(x+2,29,5,96,'#929da0')
  }
 }
 g.restore()
}
