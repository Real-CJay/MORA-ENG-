// Chat presentation reacts to the request lifecycle.
(function(){
 'use strict';
 const host=document.getElementById('moraChatActor'),launcher=host?.closest('button'),win=document.getElementById('chatWindow');
 if(!host||!launcher||!win||!window.MoraMascotPlayer)return;
 document.getElementById('moraChatStill')?.remove();
 const perch=document.createElement('div');perch.className='mora-chat-perch';perch.setAttribute('aria-hidden','true');win.querySelector('.chat-input-area')?.before(perch);
 const actor=MoraMascotPlayer.create(host),media=matchMedia('(prefers-reduced-motion: reduce)');
 let open=false,pending=false,token=0,windowEpoch=0,thoughtId=null,move,disposed=false,frame,scrollTimer,lastTarget='',outcome=null,lastBox,lastShape='normal',windowMotion,windowFrame;
 const windowBox=()=>({x:win.offsetLeft,y:win.offsetTop,width:win.offsetWidth,height:win.offsetHeight});
 function windowChanged(){
  const shape=['minimized','maximized','split-left','split-right'].find(c=>win.classList.contains(c))||'normal',next=windowBox();
  if(open&&lastBox&&shape!==lastShape&&!media.matches&&next.width&&next.height){
   const from=lastBox;windowMotion?.cancel();
   windowMotion=win.animate([{transform:`translate(${from.x-next.x}px,${from.y-next.y}px) scale(${from.width/next.width},${from.height/next.height})`},{transform:'none'}],{duration:280,easing:'cubic-bezier(.22,.8,.3,1)',transformOrigin:'top left'});
   const run=windowMotion;
   const track=()=>{if(disposed||windowMotion!==run)return;const b=win.getBoundingClientRect();lastBox={x:b.x,y:b.y,width:b.width,height:b.height};if(run.playState==='running')windowFrame=requestAnimationFrame(track);else lastBox=windowBox();};
   windowFrame=requestAnimationFrame(track);
  }else if(!windowMotion||windowMotion.playState!=='running')lastBox=next;
  lastShape=shape;schedule();
 }
 function animateGeometry(target){
  const signature=[target.x,target.y,target.size].join(',');if(signature===lastTarget)return;lastTarget=signature;
  const start=launcher.getBoundingClientRect();move?.cancel();Object.assign(launcher.style,{left:target.x+'px',top:target.y+'px',right:'auto',bottom:'auto',width:target.size+'px',height:target.size+'px'});
  if(!media.matches)move=launcher.animate([{transform:`translate(${start.x-target.x}px,${start.y-target.y}px) scale(${start.width/target.size})`},{transform:'translate(0,0) scale(1)'}],{duration:380,easing:'cubic-bezier(.22,.9,.3,1)',transformOrigin:'top left'});
 }
 function position(){frame=undefined;if(disposed||!open)return;const size=innerWidth<620?88:112;
  if(win.classList.contains('minimized')){const w=win.getBoundingClientRect();animateGeometry({x:Math.max(0,w.right-size-12),y:Math.max(0,w.top-size-6),size});}
  else animateGeometry({x:win.offsetLeft+perch.offsetLeft+perch.offsetWidth-size-12,y:win.offsetTop+perch.offsetTop+perch.offsetHeight-size,size});}
 function safeCorner(){
  if(open||disposed)return;
  const dock=document.querySelector('.mora-module-path [data-path-pane]:not([hidden]) .mora-path-dock:not([hidden])');
  const transform=dock?getComputedStyle(dock).transform:'none';
  const shift=transform==='none'?0:new DOMMatrixReadOnly(transform).m42;
  let bottom=dock?Math.max(18,innerHeight-dock.getBoundingClientRect().top+shift+12):null;
  const box=launcher.getBoundingClientRect(),base=innerWidth<620?18:22;
  const controls=[...document.querySelectorAll('.study-home .home-carousel button,.study-home .home-module-actions>button,.study-home-activity [data-desktop-home-route],.study-home .demo-home-totals,.study-home .home-accuracy-line,.study-home .demo-home-week')]
   .map(el=>el.getBoundingClientRect()).filter(b=>b.width&&b.top<innerHeight&&b.bottom>0&&box.left<b.right&&b.left<box.right);
  for(let pass=0;pass<controls.length;pass++){
   const edge=innerHeight-(bottom??base),collision=controls.find(b=>edge>b.top&&edge-box.height<b.bottom);
   if(!collision)break;bottom=Math.max(bottom??base,innerHeight-collision.top+12);
  }
  if(bottom!==null)launcher.style.setProperty('bottom',bottom+'px','important');else launcher.style.removeProperty('bottom');
 }
 function schedule(){if(frame===undefined)frame=requestAnimationFrame(()=>{frame=undefined;if(open)position();else safeCorner();});}
 function onScroll(){if(open||disposed)return;clearTimeout(scrollTimer);scrollTimer=setTimeout(schedule,120);}
 function home(){const b=launcher.getBoundingClientRect();move?.cancel();lastTarget='';launcher.removeAttribute('style');const end=launcher.getBoundingClientRect();
  if(!media.matches)move=launcher.animate([{transform:`translate(${b.x-end.x}px,${b.y-end.y}px) scale(${b.width/end.width})`},{transform:'none'}],{duration:380,easing:'cubic-bezier(.22,.9,.3,1)',transformOrigin:'top left'});
 }
 function pop(enter){
  const current=getComputedStyle(win),from={opacity:current.opacity,transform:current.transform==='none'?'scale(1)':current.transform},interrupted=win.getAnimations().length>0;win.getAnimations().forEach(a=>a.cancel());
  if(media.matches)return Promise.resolve();
  const docked=win.classList.contains('mora-chat-docked');
  const frames=docked
   ?(enter?[interrupted?from:{opacity:0,transform:'translateX(32px)'},{opacity:1,transform:'none'}]:[from,{opacity:0,transform:'translateX(32px)'}])
   :(enter?[interrupted?from:{opacity:0,transform:'translateY(24px) scale(.94)'},{opacity:1,transform:'translateY(-2px) scale(1.005)',offset:.8},{opacity:1,transform:'none'}]:[from,{opacity:0,transform:'translateY(20px) scale(.95)'}]);
  const run=win.animate(frames,{duration:enter?300:240,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
  return run.finished.catch(()=>{}).then(()=>{run.cancel();});
 }
 async function currentRequest(id){await actor.ready;if(id!==token||!open)return;
  if(!pending&&outcome!=='answer')return;
  const request=await actor.request('thinking','120');if(id!==token||!open)return;thoughtId=request;
  if(!pending&&outcome==='answer')actor.answerReady(request);else if(!pending&&outcome==='error')actor.request('wrong-answer');
 }
 function opened(typing){++windowEpoch;open=true;pending=!!typing;win.style.display='flex';lastBox=windowBox();pop(true);position();if(pending)currentRequest(token);else actor.tap();}
 function closed(){open=false;thoughtId=null;actor.request('idle');home();safeCorner();}
 function closing(){const epoch=++windowEpoch;open=false;home();return pop(false).then(()=>epoch===windowEpoch&&!open);}
 function thinking(){pending=true;outcome=null;thoughtId=null;const id=++token;currentRequest(id);return id;}
 function answered(id){if(id!==token)return;pending=false;outcome='answer';if(open&&thoughtId!==null)actor.answerReady(thoughtId);}
 function failed(id){if(id!==token)return;pending=false;outcome='error';if(open)actor.request('wrong-answer');}
 function reset(){++token;pending=false;outcome=null;thoughtId=null;actor.request('idle');}
 const resize=new ResizeObserver(schedule);resize.observe(win);resize.observe(perch);const observer=new MutationObserver(windowChanged);observer.observe(win,{attributes:true,attributeFilter:['style','class']});
 const contentObserver=new MutationObserver(schedule);const app=document.getElementById('app');if(app)contentObserver.observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','aria-pressed']});
 window.addEventListener('resize',schedule);window.addEventListener('scroll',onScroll,{passive:true});
 window.addEventListener('pagehide',event=>{if(event.persisted)return;disposed=true;actor.destroy();resize.disconnect();observer.disconnect();contentObserver.disconnect();move?.cancel();windowMotion?.cancel();clearTimeout(scrollTimer);if(windowFrame!==undefined)cancelAnimationFrame(windowFrame);if(frame!==undefined)cancelAnimationFrame(frame);window.removeEventListener('resize',schedule);window.removeEventListener('scroll',onScroll);});
 window.MoraChatMascot={opened,closed,closing,thinking,answered,failed,reset,snapshot:()=>({...actor.snapshot(),open,pending,token})};
})();
