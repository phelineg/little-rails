// One choice sets sky, precipitation, visibility and starting lamps together.
function daylight(){
 return [Number(!menu&&!inspecting&&weather===4),0,0]
}
function lightingUniforms(){
 u3('skyState',daylight());
 gl.uniform1f(loc('nordic'),swedish()?1:0)
}
function hazeColor(w){
 if(route===5&&!menu&&!inspecting&&pos>=150)return rgb('1c2834');
 return rgb(['d4e4e9','a6b0bd','dde9ef','637590','1b3459','cfdae0'][w])
}

