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
  let selected,target,running=false,disposed=false,move,version=0,timer,frame;
  const stats={portals:0,hoverTransfers:0};
  function geometry(button){
   const footprint=button?.querySelector('.mora-path-footprint');if(!footprint)return;
   const b=footprint.getBoundingClientRect(),p=page.getBoundingClientRect(),size=innerWidth<620?80:112;
   Object.assign(host.style,{left:b.left+b.width/2-p.left-size/2+'px',top:b.top+b.height*.56-p.top-size-6+'px',width:size+'px',height:size+'px'});
  }
  async function animate(frames,options){move?.cancel();move=body.animate(frames,options);await move.finished.catch(()=>{});}
  async function travel(){
   if(running||!target||disposed)return;running=true;actor.hold(true);const serial=++version;
   if(selected&&!media.matches){
    await animate([{transform:getComputedStyle(body).transform},{transform:'translateY(5px) scale(1.07,.91)',offset:.3},{transform:'translateY(118%) scale(.8,1.08)'}],{duration:210,easing:'cubic-bezier(.4,0,.7,.3)',fill:'forwards'});
   }
   if(disposed||serial!==version)return;
   selected=target;geometry(selected);stats.portals++;
   if(!media.matches)await animate([{transform:'translateY(118%) scale(.8,1.08)'},{transform:'translateY(-7px) scale(1.04,.96)',offset:.72},{transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.85,.3,1)',fill:'forwards'});
   move?.cancel();body.style.transform='';running=false;actor.hold(false);
   if(target!==selected)travel();
  }
  async function popIn(button){
   if(!button||disposed||!page.contains(button))return;
   if(running&&selected===button){host.hidden=false;geometry(selected);return;}
   move?.cancel();running=false;
   selected=button;target=button;host.hidden=false;geometry(selected);
   if(media.matches){body.style.transform='';actor.hold(false);return;}
   running=true;actor.hold(true);const serial=++version;
   await animate([{transform:'translateY(118%) scale(.8,1.08)'},{transform:'translateY(-7px) scale(1.04,.96)',offset:.72},{transform:'none'}],{duration:280,easing:'cubic-bezier(.2,.85,.3,1)',fill:'forwards'});
   if(disposed||serial!==version)return;
   move?.cancel();body.style.transform='';running=false;actor.hold(false);
   geometry(selected);
   if(target&&target!==selected)travel();
  }
  function onSelection(event){
   const button=event.detail.button;
   if(!button){host.hidden=true;++version;move?.cancel();running=false;target=null;selected=null;actor.hold(true);return;}
   if(!page.contains(button))return;host.hidden=false;actor.hold(false);target=button;
   if(selected?.dataset.pathKey===button.dataset.pathKey&&selected.closest('[data-path-pane]')?.dataset.pathPane===button.closest('[data-path-pane]')?.dataset.pathPane&&!running){selected=target;geometry(selected);return;}
   if(!selected){popIn(target);activity();return;}
   if(selected!==target)travel();activity();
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
  const onMedia=()=>{if(media.matches&&running){++version;move?.cancel();selected=target;running=false;geometry(selected);actor.hold(false);}};media.addEventListener('change',onMedia);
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
   ++version;move?.cancel();body.style.transform='';running=false;actor.hold(false);
   page=next;page.append(host);page.moraMascot=diagnostics;
   page.addEventListener('mora-path-selection',onSelection);page.addEventListener('pointerdown',activity);page.addEventListener('keydown',activity);resize.observe(page);
   selected=null;target=null;syncInitial();
  }};
 }
 window.MoraPathMascot={mount};
})();
