// Reusable supplied-artwork playback. Instances own their controller and cleanup; raw assets are shared.
(function(){
 'use strict';const raw=new Map();
 const assetQuery=(()=>{try{const src=document.currentScript?.src;if(src){const v=new URL(src).searchParams.get('v');if(v)return '?v='+encodeURIComponent(v);}}catch(_){}return '?v=327';})();
 let lottiePromise=null;
 function ensureLottie(){
  if(window.lottie)return Promise.resolve(window.lottie);
  if(lottiePromise)return lottiePromise;
  lottiePromise=new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src='/vendor/lottie/lottie-light.min.js'+assetQuery;
   script.async=true;
   script.onload=()=>{if(window.lottie)resolve(window.lottie);else{lottiePromise=null;reject(Error('Lottie unavailable'));}};
   script.onerror=()=>{lottiePromise=null;reject(Error('Lottie failed to load'));};
   (document.head||document.documentElement).appendChild(script);
  });
  return lottiePromise;
 }
 function guestLandingHidden(){
  return document.documentElement?.dataset?.guestStartup==='true'||document.body?.dataset?.guestLanding==='true';
 }
 async function read(file){
  if(!raw.has(file))raw.set(file,(async()=>{const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),10000);
   try{const r=await fetch('/assets/mascot/v1/'+file,{signal:abort.signal});if(!r.ok)throw Error('Mascot unavailable');return await r.json();}finally{clearTimeout(timer);}
  })().catch(e=>{raw.delete(file);throw e;}));return raw.get(file);
 }
 function create(host){
  const media=matchMedia('(prefers-reduced-motion: reduce)'),players=new Map(),still=document.createElement('img');
  still.src='/assets/mascot/v1/mascot.svg';still.alt='';host.append(still);
  let manifest,controller,active,version=0,disposed=false,visible=true,held=false,blend,phase='idle',failed=false,bootPromise=null,guestObserver=null;
  const paused=()=>disposed||held||failed||document.hidden||!visible||media.matches;
  function finishBlend(){blend?.cancel();blend=null;for(const child of host.children)if(child!==still)child.hidden=child!==active?.element;}
  function sync(){if(active){if(paused())active.player.pause();else active.player.play();}if(blend){if(media.matches)finishBlend();else if(paused())blend.pause();else blend.play();}}
  async function playerFor(key){
   if(!players.has(key))players.set(key,(async()=>{
    const def=manifest.segments[key];if(!def)throw Error('Unknown segment');
    const source=await read(def.clip+'.json');if(disposed)throw Error('Disposed');
    const element=document.createElement('span');element.hidden=true;host.append(element);
    const animationData=def.closeLoop||def.entryBlend||def.normalize?MoraMascotLoopData.derive(source,{...def,camera:manifest.camera?.[def.camera]}):structuredClone(source);
    const player=window.lottie.loadAnimation({container:element,renderer:'svg',autoplay:false,loop:false,animationData,rendererSettings:{preserveAspectRatio:'xMidYMid meet'}}),entry={element,player,done:null,version:0};
    player.addEventListener('complete',()=>{if(active!==entry||entry.version!==version||paused())return;const done=entry.done;entry.done=null;done?.();});
    try{await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Renderer timed out')),10000);const finish=()=>{clearTimeout(timer);resolve();};player.addEventListener('DOMLoaded',finish);player.addEventListener('data_failed',()=>{clearTimeout(timer);reject(Error('Renderer failed'));});if(player.isLoaded)finish();});}
    catch(error){player.destroy();element.remove();throw error;}
    if(disposed)player.destroy();return entry;
   })().catch(e=>{players.delete(key);throw e;}));return players.get(key);
  }
  async function play(key,done){const serial=++version;
   try{const entry=await playerFor(key);if(serial!==version||disposed)return;
    finishBlend();const previous=active;active?.player.pause();if(active)active.element.hidden=true;
    active=entry;entry.element.hidden=false;entry.version=serial;entry.done=done;still.hidden=true;failed=false;host.dataset.state=key;
    const def=manifest.segments[key];entry.player.resetSegments(true);entry.player.loop=false;
    if(media.matches)entry.player.goToAndStop(def.range[0],true);else entry.player.playSegments(def.range,true);
    if(previous&&previous!==entry&&!media.matches){previous.element.hidden=false;host.append(entry.element);blend=entry.element.animate([{opacity:0},{opacity:1}],{duration:140,easing:'ease-out'});const run=blend;run.finished.then(()=>{if(blend===run){previous.element.hidden=true;blend=null;}}).catch(()=>{});}sync();
   }catch(_){if(serial!==version||disposed)return;controller?.stop();failed=true;finishBlend();active?.player.pause();if(active)active.element.hidden=true;still.hidden=false;host.dataset.state='fallback';}
  }
  function boot(){
   if(bootPromise)return bootPromise;
   if(guestObserver){guestObserver.disconnect();guestObserver=null;}
   bootPromise=(async()=>{
    if(!window.MoraMascotController||!window.MoraMascotLoopData)return null;
    const [loadedLottie,loadedManifest]=await Promise.all([ensureLottie(),read('segments.json')]);
    if(!loadedLottie||disposed)return null;
    manifest=loadedManifest;
    controller=MoraMascotController.create({play,notify:s=>{phase=s.phase;host.dataset.phase=phase;}});controller.setReduced(media.matches);controller.start();return controller;
   })().catch(()=>{host.dataset.state='fallback';return null;});
   return bootPromise;
  }
  const ready=guestLandingHidden()
   ? new Promise(resolve=>{
     const tryStart=()=>{if(disposed){resolve(null);return;}if(!guestLandingHidden())resolve(boot());};
     if(typeof MutationObserver==='function'){
      guestObserver=new MutationObserver(tryStart);
      guestObserver.observe(document.documentElement,{attributes:true,attributeFilter:['data-guest-startup']});
      if(document.body)guestObserver.observe(document.body,{attributes:true,attributeFilter:['data-guest-landing']});
     }
    })
   : boot();
  const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(rows=>{visible=rows[0].isIntersecting;sync();}):null;observer?.observe(host);
  const onMedia=()=>{controller?.setReduced(media.matches);controller?.replay();sync();};media.addEventListener('change',onMedia);document.addEventListener('visibilitychange',sync);
  return {ready,request:(kind,variant)=>(guestLandingHidden()?boot():ready).then(c=>!disposed?c?.request(kind,variant):null),tap:()=>(guestLandingHidden()?boot():ready).then(c=>{if(!disposed)c?.tap();}),answerReady:id=>controller?.answerReady(id),hold:value=>{held=value;sync();},
   snapshot:()=>({state:host.dataset.state,phase,frame:active?Math.floor(active.player.firstFrame+active.player.currentFrame):null,paused:active?.player.isPaused??true}),
   destroy:()=>{if(disposed)return;disposed=true;++version;guestObserver?.disconnect();guestObserver=null;controller?.stop();finishBlend();observer?.disconnect();media.removeEventListener('change',onMedia);document.removeEventListener('visibilitychange',sync);for(const p of players.values())p.then(e=>e.player.destroy()).catch(()=>{});host.replaceChildren();}};
 }
 window.MoraMascotPlayer={create};
})();
