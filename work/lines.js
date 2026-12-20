// The short urban routes share a diagram with the pause map. The world view uses geographic paths.
function countryLines(){
 const france=shelfCountry==='FR';
 if(!france&&shelfCountry!=='SE'){
  const i=routes.findIndex(r=>r.code===shelfCountry);
  if(localDiagram(i))diagram(i);else routeLine(i);
  return
 }
 mp.save();mp.lineJoin=mp.lineCap='round';
 for(const i of france?[1,14,15]:[0,4,6,5]){
  let path=routePaths[i].map(([x,y])=>geoXY(x,-y));
  mp.beginPath();for(const [x,y] of path)mp.lineTo(x,y);
  for(const [w,c] of [[9,'white'],[5,routeColors[i]]]){mp.lineWidth=w;mp.strokeStyle=c;mp.stroke()}
 }
 const s=clamp(W*.015,12,22);
 for(const i of france?[1,14,15]:[0,4,5,6]){
  const [a,b]=i===5?routePaths[i][0]:routePaths[i].at(-1);
  const [x,y]=geoXY(a,-b);
  const label=i===5?'Akalla':routes[i].stations.at(-1),d=france?(i===14?1:-1):i===0||i===5?-1:1;
  mp.font='bold '+s+'px Segoe UI';mp.textBaseline='middle';mp.textAlign='center';
  let w=mp.measureText(label).width+1.6*s;
  const X=clamp(x+(w/2+1.4*s)*d,w/2+6,W-w/2-6),Y=france?y:y+[-.6,0,0,0,1.3,-1.7,-1.7][i]*s;
  mp.fillStyle=routeColors[i];mp.strokeStyle='white';mp.lineWidth=2;
  mp.beginPath();mp.arc(x,y,6,0,PI*2);mp.fill();mp.stroke();
  mp.beginPath();mp.roundRect(X-w/2,Y-s,w,2*s,s*.63);mp.fill();mp.stroke();
  mp.fillStyle='white';mp.fillText(label,X,Y)
 }
 const [x,y]=france?geoXY(2.355,-48.88):geoXY(18.057,-59.33);
 mp.fillStyle='#132b41';mp.beginPath();mp.arc(x,y,8,0,PI*2);mp.fill();mp.stroke();
 mp.textAlign='left';mp.fillText(france?'Paris':'Stockholm',x+14,y+6);mp.restore()
}
function diagram(i){
 const names=i===15?['Montenvers · 1 913 m','Chamonix · 1 035 m']:routes[i].stations, color=routeColors[i],vertical=W<H*.91;
 const s=clamp(min(W*.017,H*.028),12,21),y=my+H*.045;
 const w=vertical?min(W*.7,323):min(W*.8,1040),h=vertical?(names.length+1)*s*2.85:s*8.6;
 const left=(W-w)*.5,top=y-h/2;
 mp.save();mp.fillStyle='#10283eee';mp.shadowColor='#10324b70';mp.shadowBlur=22;
 mp.beginPath();mp.roundRect(left,top,w,h,1.4*s);mp.fill();mp.shadowBlur=0;
 const point=f=>vertical?[left+2.55*s,top+2.6*s+f*(h-5.2*s)]:[left+w*(i===15?.2+f*.6:.12+f*.76),y+(i===15?(f-.5)*s*2.35:0)];
 mp.lineCap='round';mp.beginPath();mp.moveTo(...point(0));mp.lineTo(...point(1));mp.strokeStyle=color;mp.lineWidth=.6*s;mp.stroke();
 mp.textAlign=vertical?'left':'center';mp.textBaseline='middle';mp.font='bold '+s+'px Segoe UI';
 names.forEach((v,j)=>{
  let [x,t]=point(j/(names.length-1));mp.fillStyle='white';mp.lineWidth=.24*s;
  mp.beginPath();mp.arc(x,t,s*.59,0,PI*2);mp.fill();mp.stroke();
  mp.fillText(v,vertical?x+1.91*s:x,vertical?t:t+s*(j%2?2.16:-2.16),vertical?w-5*s:w*(i===15?.35:.27))
 });
 if(paused){
  const [x,t]=point(legProgress());mp.fillStyle='#ffce31';mp.strokeStyle='#13283a';
  mp.beginPath();mp.arc(x,t,s*.89,0,PI*2);mp.fill();mp.stroke()
 }
 mp.restore()
}
