// The ride state lives in play.js. Rebuild only the renderer and its world,
// including any model inspection in progress, without restarting the trip.
let graphicsPaused=false,restoreTimer,sceneQuery=null,verifyNextFrame=false,sceneRetried=false;
const recovery=$('recovery');
recovery.oncancel=e=>e.preventDefault();
$('reloadGame').onclick=()=>location.reload();

function cancelSceneCheck(){
 if(sceneQuery&&!gl.isContextLost())gl.deleteQuery(sceneQuery);
 sceneQuery=null;verifyNextFrame=false;sceneRetried=false
}
function beginSceneCheck(){
 verifyNextFrame=false;
 sceneQuery=gl.createQuery();
 if(sceneQuery)gl.beginQuery(gl.ANY_SAMPLES_PASSED,sceneQuery)
}
function checkScene(){
 // Asynchronous, once per start, so the GPU never has to wait on a pixel readback.
 if(!gl.getQueryParameter(sceneQuery,gl.QUERY_RESULT_AVAILABLE))return;
 const visible=gl.getQueryParameter(sceneQuery,gl.QUERY_RESULT);
 gl.deleteQuery(sceneQuery);sceneQuery=null;
 if(visible){sceneRetried=false;return}
 if(sceneRetried)throw Error('Station still missing after graphics recovery');
 sceneRetried=true;
 // A live context can also render only the sky. Discard its old state once.
 clean();
 gl.useProgram(null);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 gl.deleteFramebuffer(fb);freeDriver();
 for(const texture of [depth,tex,grit])gl.deleteTexture(texture);
 for(const shader of [mainProgram,shadowProgram,skyProgram])gl.deleteProgram(shader);
 rebuildRenderer()
}
function rebuildRenderer(){
 initRenderer();resize();
 if(!menu){
  build();verifyNextFrame=true;
  if(inspecting){makeDisplay();inspectionDirty=true}
 }
 last=0
}
function pauseGraphics(){
 graphicsPaused=true;release();endCall();ac?.suspend();
 clearTimeout(restoreTimer);
 if(!recovery.open)recovery.showModal()
}
function graphicsFailure(error){
 if(error)console.error('Little Rails renderer',error);
 pauseGraphics();
 $('recoveryText').textContent='Let’s restart Little Rails';
 $('reloadGame').hidden=false
}
gl.canvas.addEventListener('webglcontextlost',event=>{
 event.preventDefault();
 pauseGraphics();
 $('recoveryText').textContent='Bringing the train back…';
 $('reloadGame').hidden=true;
 // Context loss invalidates every handle, even the cached train buffers.
 clearSceneRefs();sceneQuery=null;cancelSceneCheck();
 restoreTimer=setTimeout(()=>graphicsFailure(),6000)
});
gl.canvas.addEventListener('webglcontextrestored',()=>{
 clearTimeout(restoreTimer);
 try{
  rebuildRenderer();
  graphicsPaused=false;recovery.close();
  if(menu&&routeCards.some(id=>!$(id).querySelector('.preview').getAttribute('src')))thumbnails();
  if(!document.hidden&&!paused&&!inspecting&&sound)ac?.resume()
 }catch(error){graphicsFailure(error)}
});
