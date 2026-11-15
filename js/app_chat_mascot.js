// Visual adapter only. Chat request, provider, formatting and conversation ownership stay in quiz_app.js.
(function () {
  'use strict';
  const host=document.getElementById('moraChatActor'), fallback=document.getElementById('moraChatStill');
  if(!host||!fallback)return;
  const media=matchMedia('(prefers-reduced-motion: reduce)'), definitions=new Map(), data=new Map(), players=new Map();
  let controller, manifest, active, generation=0, visible=true, disposed=false, initPromise, transition;
  let open=false, pending=false, token=0, thoughtId=null, failedPlayback=false;
  const aborts=new Set();
  function paused(){return failedPlayback||document.hidden||!visible||media.matches;}
  function finishBlend(){transition?.cancel();transition=null;for(const node of host.children)node.hidden=node!==active?.element;}
  function sync(){
    if(active){if(paused())active.player.pause();else active.player.play();}
    if(transition){if(media.matches)finishBlend();else if(paused())transition.pause();else transition.play();}
  }
  async function json(file) {
    if(data.has(file))return data.get(file);
    const operation=(async()=>{
      const abort=new AbortController();aborts.add(abort);const timer=setTimeout(()=>abort.abort(),10000);
      try{const r=await fetch('/assets/mascot/v1/'+file,{signal:abort.signal});if(!r.ok)throw Error('Mascot unavailable');return await r.json();}
      finally{clearTimeout(timer);aborts.delete(abort);}
    })();data.set(file,operation);
    try{return await operation;}catch(e){data.delete(file);throw e;}
  }
  async function playerFor(key) {
    if(players.has(key))return players.get(key);
    const operation=(async()=>{
      const def=manifest.segments[key];
      if(!def)throw Error('Unknown mascot state');
      const raw=await json(def.clip+'.json');
      const element=document.createElement('span');element.hidden=true;host.append(element);
      const animationData=def.closeLoop||def.entryBlend?MoraMascotLoopData.derive(raw,def):structuredClone(raw);
      const player=window.lottie.loadAnimation({container:element,renderer:'svg',autoplay:false,loop:false,
        animationData,rendererSettings:{preserveAspectRatio:'xMidYMid meet'}});
      const entry={element,player,done:null,version:0};
      player.addEventListener('complete',()=>{if(active!==entry||entry.version!==generation||paused())return;const done=entry.done;entry.done=null;done?.();});
      await new Promise((resolve,reject)=>{
        const timer=setTimeout(()=>reject(Error('Mascot renderer timed out')),10000);
        const finish=()=>{clearTimeout(timer);resolve();};
        player.addEventListener('DOMLoaded',finish);player.addEventListener('data_failed',()=>{clearTimeout(timer);reject(Error('Mascot render failed'));});
        if(player.isLoaded)finish();
      });
      if(disposed)player.destroy();
      return entry;
    })();players.set(key,operation);
    try{return await operation;}catch(e){players.delete(key);throw e;}
  }
  async function play(key,done) {
    const version=++generation;
    try{
      const entry=await playerFor(key);
      if(version!==generation||disposed)return;
      finishBlend();const previous=active;
      active?.player.pause();if(active)active.element.hidden=true;
      active=entry;entry.element.hidden=false;entry.version=version;entry.done=done;fallback.hidden=true;failedPlayback=false;
      host.dataset.state=key;
      const def=manifest.segments[key];entry.player.resetSegments(true);entry.player.loop=false;
      if(media.matches)entry.player.goToAndStop(key.endsWith('resolve')||key.endsWith('found')?360:key.startsWith('thinking')?165:def.range[0],true);
      else entry.player.playSegments(def.range,true);
      if(previous&&previous!==entry&&!media.matches){
        previous.element.hidden=false;host.append(entry.element);
        transition=entry.element.animate([{opacity:0},{opacity:1}],{duration:100,easing:'ease-out'});
        const blend=transition;
        blend.finished.then(()=>{if(transition===blend){previous.element.hidden=true;transition=null;}}).catch(()=>{});
      }
      sync();
    }catch(e){
      if(version!==generation||disposed)return;
      controller?.stop();failedPlayback=true;
      finishBlend();active?.player.pause();if(active)active.element.hidden=true;fallback.hidden=false;host.dataset.state='fallback';
    }
  }
  async function initialize() {
    if(controller)return controller;
    if(initPromise)return initPromise;
    initPromise=(async()=>{
      if(!window.lottie||!window.MoraMascotController||!window.MoraMascotLoopData)return null;
      manifest=await json('segments.json');
      if(disposed)return null;
      controller=MoraMascotController.create({play,notify:s=>{
        host.dataset.phase=s.phase;
      }});
      controller.setReduced(media.matches);controller.start();
      return controller;
    })().catch(()=>{host.dataset.state='fallback';return null;}).finally(()=>{initPromise=null;});
    return initPromise;
  }
  function currentRequest(){if(open&&pending&&controller)thoughtId=controller.request('thinking','120');}
  function opened(typing) {
    open=true;pending=!!typing;
    initialize().then(c=>{if(!open||!c)return;if(pending)currentRequest();else c.tap();});
  }
  function closed(){open=false;thoughtId=null;controller?.request('idle');}
  function thinking(){pending=true;const id=++token;initialize().then(()=>{if(id===token)currentRequest();});return id;}
  function answered(id){if(id!==token)return;pending=false;if(open&&thoughtId!==null)controller?.answerReady(thoughtId);}
  function failed(id){if(id!==token)return;pending=false;if(open)controller?.request('wrong-answer');}
  const onMedia=()=>{if(controller){controller.setReduced(media.matches);controller.replay();}sync();};
  media.addEventListener('change',onMedia);document.addEventListener('visibilitychange',sync);
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();});observer.observe(host);
  window.MoraChatMascot=Object.freeze({opened,closed,thinking,answered,failed,
    snapshot:()=>({state:host.dataset.state,phase:host.dataset.phase,open,pending,token,
      frame:active?Math.floor(active.player.firstFrame+active.player.currentFrame):null,paused:active?.player.isPaused??true})});
  window.addEventListener('pagehide',e=>{
    if(e.persisted){active?.player.pause();return;}
    disposed=true;++generation;controller?.stop();finishBlend();observer.disconnect();media.removeEventListener('change',onMedia);
    document.removeEventListener('visibilitychange',sync);for(const abort of aborts)abort.abort();
    for(const promise of players.values())promise.then(item=>item.player.destroy()).catch(()=>{});
  });
  window.addEventListener('pageshow',sync);
  initialize();
})();
