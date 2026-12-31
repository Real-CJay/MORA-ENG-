// One independent character on the selected module platform. No progress writes or artificial waits.
(function(){
 'use strict';let release,activeMount;const completions=new Map();
 function mount(nextPage){
  const owner=typeof getUserId==='function'?getUserId():'guest';
  const identity=nextPage?JSON.stringify([owner,nextPage.dataset.modulePath]):null;
  if(identity&&activeMount?.identity===identity){activeMount.remount(nextPage);return;}
  release?.();release=null;activeMount=null;if(!nextPage||!window.MoraMascotPlayer)return;
  let page=nextPage;
  const host=document.createElement('button');host.type='button';host.hidden=true;host.className='mora-path-companion';host.setAttribute('aria-label','Interact with Mora mascot');
  host.innerHTML='<span class="mora-path-companion-body"><span class="mora-mascot-player"></span></span>';page.append(host);
  const body=host.firstElementChild,actor=MoraMascotPlayer.create(body.firstElementChild),media=matchMedia('(prefers-reduced-motion: reduce)');
  let selected,target,running=false,travelPhase='idle',disposed=false,move,version=0,timer,frame;
  const stats={portals:0,hoverTransfers:0};
  const EASE_OUT='cubic-bezier(0.22,1,0.36,1)';
  function geometry(button){
   const footprint=button?.querySelector('.mora-path-footprint');if(!footprint)return;
   const b=footprint.getBoundingClientRect(),p=page.getBoundingClientRect(),size=innerWidth<620?80:112;
   const x=Math.round(b.left+b.width/2-p.left-size/2);
   const y=Math.round(b.top+b.height*.56-p.top-size-6);
   host.style.transform=`translate3d(${x}px,${y}px,0)`;
   host.style.width=size+'px';
   host.style.height=size+'px';
  }
  async function animate(frames,options){
   move?.cancel();
   if(typeof body.animate!=='function')return;
   move=body.animate(frames,options);
   await move.finished.catch(()=>{});
  }
  async function travel(){
   if(!target||disposed)return;
   if(running&&travelPhase==='exiting')return;
   const serial=++version;
   const liveTransform=running?getComputedStyle(body).transform:'none';
   move?.cancel();
   running=true;travelPhase='exiting';actor.hold(true);
   if(selected&&!media.matches){
    const start=liveTransform&&liveTransform!=='none'?liveTransform:'none';
    const frames=start!=='none'
     ? [{transform:start},{transform:'translateY(118%) scale(.82,1.06)'}]
     : [{transform:'none'},{transform:'translateY(4px) scale(1.05,.93)',offset:.28},{transform:'translateY(118%) scale(.82,1.06)'}];
    await animate(frames,{duration:150,easing:EASE_OUT,fill:'forwards'});
   }
   if(disposed||serial!==version||!target)return;
   selected=target;geometry(selected);stats.portals++;
   travelPhase='entering';
   if(!media.matches){
    await animate([{transform:'translateY(118%) scale(.82,1.06)'},{transform:'translateY(-5px) scale(1.03,.97)',offset:.68},{transform:'none'}],{duration:220,easing:EASE_OUT,fill:'forwards'});
   }
   if(disposed||serial!==version)return;
   move?.cancel();body.style.transform='';running=false;travelPhase='idle';actor.hold(false);
   if(target&&target!==selected)travel();
  }
  async function popIn(button){
   if(!button||disposed||!page.contains(button))return;
   if(running&&selected===button){host.hidden=false;geometry(selected);return;}
   move?.cancel();running=false;travelPhase='idle';
   selected=button;target=button;host.hidden=false;geometry(selected);
   if(media.matches){body.style.transform='';actor.hold(false);return;}
   running=true;travelPhase='entering';actor.hold(true);const serial=++version;
   await animate([{transform:'translateY(118%) scale(.82,1.06)'},{transform:'translateY(-5px) scale(1.03,.97)',offset:.68},{transform:'none'}],{duration:240,easing:EASE_OUT,fill:'forwards'});
   if(disposed||serial!==version)return;
   move?.cancel();body.style.transform='';running=false;travelPhase='idle';actor.hold(false);
   geometry(selected);
   if(target&&target!==selected)travel();
  }
  function onSelection(event){
   const button=event.detail.button;
   if(!button){host.hidden=true;++version;move?.cancel();running=false;travelPhase='idle';target=null;selected=null;actor.hold(true);return;}
   if(!page.contains(button))return;host.hidden=false;actor.hold(false);target=button;
   const sameNode=selected?.dataset.pathKey===button.dataset.pathKey&&selected.closest('[data-path-pane]')?.dataset.pathPane===button.closest('[data-path-pane]')?.dataset.pathPane;
   if(sameNode&&(!running||travelPhase==='entering')){selected=target;geometry(selected);activity();return;}
   if(!selected){popIn(target);activity();return;}
   if(selected!==target||running)travel();activity();
  }
  function syncInitial(){
   const initial=page.querySelector('[data-path-pane]:not([hidden]) [data-path-node][aria-pressed="true"]');
   if(!initial)return;
   if(selected&&selected.dataset.pathKey===initial.dataset.pathKey&&selected.closest('[data-path-pane]')?.dataset.pathPane===initial.closest('[data-path-pane]')?.dataset.pathPane&&page.contains(selected)){
    host.hidden=false;geometry(selected);
    requestAnimationFrame(()=>{if(!disposed&&selected&&page.contains(selected))geometry(selected);});
    return;
   }
   popIn(initial);
   requestAnimationFrame(()=>{if(!disposed&&selected&&page.contains(selected))geometry(selected);});
  }
  function update(){frame=undefined;if(selected&&!running)geometry(selected);}
  function schedule(){if(frame===undefined)frame=requestAnimationFrame(update);}
  function activity(){clearTimeout(timer);if(['sleep-loop','falling-asleep'].includes(actor.snapshot().phase))actor.request('idle');
   timer=setTimeout(()=>{if(!disposed&&!document.hidden&&!actor.snapshot().paused&&!running)actor.request('sleep');},60000);
  }
  host.addEventListener('click',event=>{event.stopPropagation();activity();actor.tap();const dockHidden=page.querySelector('[data-path-pane="mastery"]:not([hidden]) .mora-path-dock[hidden]');if(dockHidden&&selected&&page.contains(selected)&&selected.closest('[data-path-pane="mastery"]'))selected.click();});
  page.addEventListener('mora-path-selection',onSelection);page.addEventListener('pointerdown',activity);page.addEventListener('keydown',activity);
  window.addEventListener('resize',schedule);
  const resize=new ResizeObserver(schedule);resize.observe(page);
  const onMedia=()=>{if(media.matches&&running){++version;move?.cancel();selected=target;running=false;travelPhase='idle';geometry(selected);actor.hold(false);}};media.addEventListener('change',onMedia);
  activity();
  syncInitial();
  document.fonts?.ready?.then(()=>{if(!disposed&&selected&&page.contains(selected))geometry(selected);});
  const diagnostics={snapshot:()=>({...actor.snapshot(),...stats,selected:selected?.dataset.pathKey,target:target?.dataset.pathKey,moving:running})};page.moraMascot=diagnostics;
  // A genuine error in the existing page can trigger the error reaction. Other expressions stay event-driven.
  if(page.querySelector('[role=alert]'))actor.request('wrong-answer');
  const completed=new Set([...page.querySelectorAll('[data-path-pane="mastery"] [data-path-key]:has(.mora-path-completed)')].map(el=>el.dataset.pathKey));
  const previous=completions.get(identity);completions.set(identity,completed);
  if(previous&&[...completed].some(key=>!previous.has(key)))actor.request(completed.size===page.querySelectorAll('[data-path-pane="mastery"] [data-path-key]').length?'big-celebration':'short-celebration');
  release=()=>{disposed=true;++version;clearTimeout(timer);move?.cancel();actor.destroy();resize.disconnect();media.removeEventListener('change',onMedia);
   if(frame!==undefined)cancelAnimationFrame(frame);page.removeEventListener('mora-path-selection',onSelection);page.removeEventListener('pointerdown',activity);page.removeEventListener('keydown',activity);window.removeEventListener('resize',schedule);host.remove();};
  activeMount={identity,remount(next){
   if(next===page){
    if(host.parentNode!==page)page.append(host);
    page.moraMascot=diagnostics;
    const initial=page.querySelector('[data-path-pane]:not([hidden]) [data-path-node][aria-pressed="true"]');
    if(initial){
     if(running&&selected===initial){host.hidden=false;geometry(selected);return;}
     syncInitial();
    }
    return;
   }
   page.removeEventListener('mora-path-selection',onSelection);page.removeEventListener('pointerdown',activity);page.removeEventListener('keydown',activity);resize.unobserve(page);
   ++version;move?.cancel();body.style.transform='';running=false;travelPhase='idle';actor.hold(false);
   page=next;page.append(host);page.moraMascot=diagnostics;
   page.addEventListener('mora-path-selection',onSelection);page.addEventListener('pointerdown',activity);page.addEventListener('keydown',activity);resize.observe(page);
   selected=null;target=null;syncInitial();
  }};
 }
 window.MoraPathMascot={mount};
})();
