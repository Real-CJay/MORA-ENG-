// Home presentation. The existing router and data services still own navigation and reads.
(function () {
  'use strict';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[c]));
  const number = value => Number.isFinite(Number(value)) ? Math.max(0, Number(value)).toLocaleString() : '—';
  const placeholder = document.querySelector('#app > [data-home-loading]')?.outerHTML ||
    '<section class="study-home study-home-skeleton" data-home-loading aria-busy="true">' +
    '<p class="study-home-loading-status" role="status">Loading Home…</p>' +
    '<div class="study-home-skeleton-greeting" aria-hidden="true"></div>' +
    '<div class="study-home-grid" aria-hidden="true"><div></div><div></div></div></section>';
  const mounted = new WeakMap();
  const exploreArt = '<svg viewBox="0 0 96 96" fill="none" aria-hidden="true"><rect x="6" y="6" width="84" height="84" rx="24" fill="#eef2ff"/><path d="M33 32l5-10 32 9a7 7 0 0 1 5 9l-7 25" stroke="#7b90ee" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="21" y="36" width="44" height="39" rx="7" fill="white" stroke="#3b5bff" stroke-width="5"/><path d="m33 55 7 7 13-14" stroke="#3b5bff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  let ownerKey;
  let confirmed, revealed=false;
  let selectedKey;
  let currentData, mountedContainer, assetsState='idle', releasePreview;
  const loads = new Map();
  const details = new Map(), topicChoices=new Map(), topicScroll=new Map(), failedAssets=new Set();
  let revision,readEpoch=0,hydratedSwrOwner=null;
  function currentSignedInOwner(){
    return currentData?.signedIn && typeof getUserId === 'function' ? getUserId() : null;
  }
  function hydrateHomeDetailsSWR(data){
    const uid = data?.signedIn && typeof getUserId === 'function' ? getUserId() : null;
    if (!uid || hydratedSwrOwner === ownerKey) return;
    hydratedSwrOwner = ownerKey;
    const entry = window.MoraSWRCache?.read?.('home-details', uid);
    const rev = String(window.MoraCurriculum?.getStatus?.()?.revision ?? '');
    if (!entry?.data?.modules || entry.data.curriculumRev !== rev) return;
    for (const [modKey, cached] of Object.entries(entry.data.modules)) {
      if (!details.has(modKey) && cached && cached.detailReady) details.set(modKey, cached);
    }
  }
  function persistHomeDetailSWR(modKey, detail){
    const uid = currentSignedInOwner();
    if (!uid || !detail?.detailReady || detail.historyUnavailable || !window.MoraSWRCache?.write) return;
    const rev = String(window.MoraCurriculum?.getStatus?.()?.revision ?? '');
    const prior = window.MoraSWRCache.read?.('home-details', uid);
    const map = prior?.data?.curriculumRev === rev && prior.data.modules ? { ...prior.data.modules } : {};
    map[modKey] = {
      topics: Array.isArray(detail.topics) ? detail.topics.slice(0, 40) : [],
      featuredKey: detail.featuredKey || null,
      coverage: detail.coverage || null,
      questionCount: Number.isFinite(detail.questionCount) ? detail.questionCount : null,
      detailReady: true,
      inventoryLoaded: true
    };
    const keys = Object.keys(map);
    if (keys.length > 6) delete map[keys[0]];
    window.MoraSWRCache.write('home-details', uid, { curriculumRev: rev, modules: map }, 48000);
  }
  const bolt='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z" fill="currentColor"/></svg>';
  const icon=m=>window.MoraEnrollmentCatalog?.moduleIcon(m.key,m.label)||exploreArt;
  const merged=m=>({...m,...details.get(m.key)});
  function previewWindow(topics,featuredKey){
    if(!Array.isArray(topics)||topics.length<=4)return topics||[];
    const idx=Math.max(0,topics.findIndex(t=>t.key===featuredKey));
    const start=Math.max(0,Math.min(topics.length-4,idx-1));
    return topics.slice(start,start+4);
  }
  function prepareAssets(){
    assetsState='ready';
  }
  function setHover(event){
    if(event.pointerType!=='touch'){
      event.currentTarget.dataset.homeHover='';
      const modKey=event.currentTarget.dataset.homeModule;
      if(modKey&&modKey!==selectedKey)prefetchModule(modKey);
    }
  }
  function setFocusPrefetch(event){
    const modKey=event.currentTarget.dataset.homeModule;
    if(modKey&&modKey!==selectedKey)prefetchModule(modKey);
  }
  function clearHover(event){delete event.currentTarget.dataset.homeHover;}
  function preparePreview(root){
    releasePreview?.();
    for(const button of root.querySelectorAll('[data-home-module],[data-home-topic]')){
      button.addEventListener('pointerenter',setHover);
      button.addEventListener('pointerleave',clearHover);
      button.addEventListener('pointercancel',clearHover);
      if(button.hasAttribute('data-home-module'))button.addEventListener('focus',setFocusPrefetch);
    }
    const viewport=root.querySelector('[data-home-topics]');if(!viewport)return;
    const key=viewport.dataset.homeTopics,buttons=[...viewport.querySelectorAll('[data-home-topic]')];
    let rowHeight=0,width=0,observer,disposed=false,wheelTarget=null,wheelDirection=0,lastWheelStepAt=0,wheelTimer;
    const lastPair=()=>Math.max(0,buttons.length-2);
    const firstIndex=()=>Math.max(0,Math.min(lastPair(),Math.round(viewport.scrollTop/(rowHeight||1))));
    function paint(){
      if(disposed)return;
      const remaining=Math.max(0,viewport.scrollHeight-viewport.clientHeight-viewport.scrollTop);
      viewport.style.setProperty('--topic-fade-top',Math.min(32,Math.max(0,viewport.scrollTop))+'px');
      viewport.style.setProperty('--topic-fade-bottom',Math.min(64,remaining)+'px');
    }
    function layout(){
      if(!viewport.isConnected){cleanup();return;}
      const base=parseFloat(window.getComputedStyle(viewport).getPropertyValue('--home-topic-base'))||88;
      const padding=buttons[0]?window.getComputedStyle(buttons[0]):null;
      const insets=padding?parseFloat(padding.paddingTop)+parseFloat(padding.paddingBottom):16;
      const height=Math.max(base,...buttons.map(button=>(button.querySelector('.home-topic-label')?.scrollHeight||0)+insets));
      const nextWidth=viewport.clientWidth;
      if(height!==rowHeight||nextWidth!==width){
        finishWheel();
        const remembered=topicScroll.get(key)||viewport.querySelector('[aria-pressed=true]')?.dataset.homeTopic;
        const index=Math.max(0,Math.min(lastPair(),buttons.findIndex(button=>button.dataset.homeTopic===remembered)));
        rowHeight=height;width=nextWidth;viewport.style.setProperty('--home-topic-row',height+'px');
        viewport.scrollTop=index*height;
      }
      paint();
    }
    function scroll(){
      if(buttons.length)topicScroll.set(key,buttons[firstIndex()].dataset.homeTopic);
      if(wheelTarget!==null&&Math.abs(viewport.scrollTop-wheelTarget*rowHeight)<1)finishWheel();
      paint();
    }
    function finishWheel(){wheelTarget=null;window.clearTimeout(wheelTimer);}
    function wheel(event){
      if(event.ctrlKey||event.metaKey||!event.deltaY||Math.abs(event.deltaX)>Math.abs(event.deltaY)||buttons.length<3)return;
      if(event.deltaMode===0&&Math.abs(event.deltaY)<40){finishWheel();return;}
      const direction=Math.sign(event.deltaY),now=typeof performance!=='undefined'?performance.now():Date.now();
      if(wheelTarget!==null&&direction===wheelDirection&&now-lastWheelStepAt<45){event.preventDefault();return;}
      const baseIndex=wheelTarget!==null?wheelTarget:direction>0?Math.floor((viewport.scrollTop+.5)/rowHeight):Math.ceil((viewport.scrollTop-.5)/rowHeight);
      const target=Math.max(0,Math.min(lastPair(),baseIndex+direction));
      if(Math.abs(viewport.scrollTop-target*rowHeight)<1&&wheelTarget===null)return;
      event.preventDefault();wheelTarget=target;wheelDirection=direction;lastWheelStepAt=now;window.clearTimeout(wheelTimer);
      viewport.scrollTo({top:target*rowHeight,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
      wheelTimer=window.setTimeout(finishWheel,160);
    }
    function cleanup(){
      if(disposed)return;disposed=true;observer?.disconnect();viewport.removeEventListener('scroll',scroll);
      viewport.removeEventListener('wheel',wheel);viewport.removeEventListener('scrollend',finishWheel);finishWheel();
      if(releasePreview===cleanup)releasePreview=undefined;
    }
    releasePreview=cleanup;layout();viewport.addEventListener('scroll',scroll,{passive:true});
    viewport.addEventListener('wheel',wheel,{passive:false});viewport.addEventListener('scrollend',finishWheel);
    if(typeof window.ResizeObserver==='function'){
      observer=new window.ResizeObserver(layout);observer.observe(viewport);
      for(const label of viewport.querySelectorAll('.home-topic-label'))observer.observe(label);
    }
    for(const img of root.querySelectorAll('img'))if(failedAssets.has(img.getAttribute('src')))img.hidden=true;
  }
  function topicPlatform(active){
    return '<span class="home-topic-symbol'+(active?' home-topic-symbol-active':'')+'" aria-hidden="true"><span class="home-topic-plate"></span><span class="home-topic-top"></span>'+
      (active?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/></svg>':'')+'</span>';
  }

  function activity(data) {
    const unknown = data.progressUnknown;
    if (unknown) return '<aside class="study-home-activity"><h2>Study activity</h2>'+
      '<div class="mora-fallback home-activity-unavailable" data-tone="'+(window.navigator?.onLine===false?'offline':'unavailable')+'">'+
      '<span class="mora-status-icon" aria-hidden="true"></span><div class="mora-status-copy">'+
      '<strong>Activity unavailable</strong><small>Your streak and statistics will appear when your progress loads.</small></div></div>'+
      (data.progressNotice||'')+'<button type="button" data-desktop-home-route="analytics">View activity →</button></aside>';
    const ui = window.MoraDesktopUI;
    const range = ui?.periodRange('Week');
    const week = range && data.sessions ? ui.aggregate(data.sessions, range) : null;
    const calendar = week && !unknown ? '<div class="demo-home-week" role="list" aria-label="This week">' + ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map((day, i) => {
      const date = new Date(range.start);
      date.setDate(date.getDate() + i);
      const done = week.days.has([date.getFullYear(), date.getMonth(), date.getDate()].join('-'));
      return '<div role="listitem" aria-label="'+day+(done?': practiced':': no practice')+'"><span aria-hidden="true">'+day[0]+'</span><b aria-hidden="true" class="'+(done?'done':'')+'">'+(done?'✓':'')+'</b></div>';
    }).join('') + '</div>' : '';
    const count = number(data.streak);
    const accuracy = !Number(data.answered) || data.accuracy === null ? '—' : number(data.accuracy)+'%';
    const ratio = accuracy==='—'?null:Math.max(0,Math.min(100,Number(data.accuracy)));
    return '<aside class="study-home-activity"><div class="demo-home-count"><strong>'+count+
      '</strong><div>DAY STREAK<small>KEEP IT UP!</small></div></div>'+calendar.replaceAll('✓',bolt)+
      '<div class="study-activity-divider" aria-hidden="true"><span></span></div>'+
      '<div class="home-accuracy-line"><span class="study-activity-bars" aria-hidden="true">'+
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="2" y="12" width="5" height="10" rx="1"/><rect x="9.5" y="3" width="5" height="19" rx="1"/><rect x="17" y="8" width="5" height="14" rx="1"/></svg></span>'+
      meter(ratio,'Accuracy')+'</div><div class="demo-home-totals">'+
      '<div><img src="/assets/mora-design/v1/home-bulb.svg" width="40" height="40" alt=""><div><strong>'+number(data.answered)+'</strong><span>QUESTIONS</span></div></div>'+
      '<div><div><strong>'+accuracy.replace('%','<small>%</small>')+'</strong><span>ACCURACY</span></div><img src="/assets/mora-design/v1/home-target.svg" width="40" height="40" alt=""></div></div>'+(data.progressNotice||'')+
      (data.manualTotal?'<p class="study-home-note">Manual work: '+number(data.manualCompleted)+' / '+number(data.manualTotal)+' completed. Tracked separately.</p>':'')+
      '<button type="button" data-desktop-home-route="analytics">View activity →</button></aside>';
  }

  function meter(value,label) {
    const scale=value===null?0:Math.max(0,Math.min(100,Number(value)||0))/100;
    return '<div class="home-meter" '+(value===null?'role="img" aria-label="'+label+' unavailable"':'role="progressbar" aria-label="'+label+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+value+'" aria-valuetext="'+value+'%"')+
      '><i style="transform:scaleX('+scale+')"></i></div>';
  }
  function feature(data) {
    const modules=data.modules||[], module=modules.find(m=>m.key===selectedKey);
    if (!module) {
      const semesterFailed=data.semesterStatus==='error';
      const failed=semesterFailed||(data.signedIn&&data.moduleStatus==='error');
      return '<section class="study-home-feature" id="subjectCards"><div class="study-home-continue home-empty-feature"><div class="study-home-art">'+exploreArt+'</div><h2>'+
        (failed?'Your modules are unavailable':data.signedIn?'Your next practice starts here':'Your study space')+'</h2><p>'+
        (semesterFailed?escape(data.semesterError||'Your semester enrollment could not be checked. Retry to load your modules.'):failed?'Your enrollment could not be checked. Retry to load your modules.':data.signedIn?'Choose your semester and modules to make this space yours.':'Sign in to see your modules and track your study activity.')+'</p>'+
        '<button type="button" class="study-primary" '+(failed?'data-home-retry="'+(semesterFailed?'semesters':'modules')+'"':data.signedIn?'data-desktop-home-route="dashboard"':'data-home-sign-in')+'>'+
        (failed?'Retry modules':data.signedIn?'Choose your modules':'Sign in')+'</button></div></section>';
    }
    const index=modules.indexOf(module);
    const carousel='<div class="home-carousel" role="group" aria-label="Your enrolled modules">'+modules.map((m,i)=>
      '<button type="button" data-home-module="'+escape(m.key)+'" aria-label="'+escape(m.label)+'" aria-pressed="'+(i===index)+'">'+
      icon(m)+'</button>').join('')+'</div>';
    return '<section class="study-home-feature" id="subjectCards">'+carousel+'<div class="home-feature-slot" aria-live="polite">'+panel(merged(module))+'</div></section>';
  }
  function panel(module) {
    const [color,ink,tint,border='#C7D2FE',bar=color,button=ink]=window.MoraDesktopUI?.moduleTheme(module.key,module.label)||module.palette||['#3B5BFF','#253ECC','#EEF2FF'];
    const c=module.coverage, loading=loads.get(module.key)==='loading', failed=loads.get(module.key)==='error';
    const offline=window.navigator?.onLine===false;
    const topics=module.topics||[], preview=previewWindow(topics,module.featuredKey);
    const rawChosen=topicChoices.get(module.key)||module.featuredKey||preview[0]?.key||topics[0]?.key;
    const chosen=(rawChosen==='mixed'||preview.some(t=>t.key===rawChosen))?rawChosen:(module.featuredKey||preview[0]?.key||topics[0]?.key);
    const topic=topics.find(t=>t.key===chosen), mixed=chosen==='mixed';
    const unitNumber=Number(topic?.unitKey);
    const topicNumber=topic?(Number.isInteger(unitNumber)&&unitNumber>0?unitNumber:topics.indexOf(topic)+1):null;
    const semesters=module.semesterLabels?.length?module.semesterLabels.join(', '):'Semester unavailable';
    const context=[semesters,mixed?'Mixed practice':topicNumber?'Topic '+topicNumber:''].filter(Boolean).map(escape).join(' <b aria-hidden="true">·</b> ');
    const rows=preview.map(t=>'<button type="button" data-home-topic="'+escape(t.key)+'" aria-pressed="'+(chosen===t.key)+'">'+topicPlatform(chosen===t.key)+'<span class="home-topic-label">'+escape(t.label)+'</span><i aria-label="'+(t.completed?'All questions attempted':'Available')+'">'+(t.completed?'✓':'')+'</i></button>').join('')+
      (topics.length?'<button type="button" data-home-topic="mixed" aria-pressed="'+mixed+'">'+topicPlatform(mixed)+'<span class="home-topic-label">Mixed practice</span><i aria-hidden="true"></i></button>':'');
    const displayCoverage = c || (!loading && !offline && !failed && !module.historyUnavailable && Number.isFinite(module.questionCount)
      ? { attempted: 0, total: module.questionCount, percent: 0 }
      : null);
    const unavailable = !displayCoverage && (failed || module.historyUnavailable);
    const progress = displayCoverage
      ? '<div><span>PROGRESS</span><strong>'+number(displayCoverage.attempted)+' / '+number(displayCoverage.total)+' Q’S</strong></div>'+meter(displayCoverage.percent,'Progress')+
        (failed?'<p class="home-progress-status" role="status">Previously loaded progress <button type="button" data-home-inventory-retry>Retry</button></p>':'')
      : '<div class="mora-fallback" data-tone="'+(offline?'offline':unavailable?'unavailable':'empty')+'"><span class="mora-status-icon" aria-hidden="true"></span>'+
        '<span class="mora-status-copy" role="status"><strong>'+(loading?'Syncing your progress…':offline?'Offline mode':unavailable?'Progress unavailable':'No progress yet')+
        '</strong>'+(!loading&&offline?'<small>Reconnect to check your progress.</small>':!loading&&!unavailable?'<small>Start practicing to track your progress.</small>':'')+'</span>'+
        (failed?'<button type="button" data-home-inventory-retry>Retry</button>':'')+'</div>';
    const topicState = loading
      ? '<p class="study-menu-status" role="status">Preparing your topics…</p><div class="home-topics-skeleton" aria-hidden="true"></div>'
      : '<div class="mora-fallback"><span class="mora-status-icon" aria-hidden="true"></span>'+
        '<span class="mora-status-copy" role="status">'+(failed?'Topic practice could not load.':'No topic practice is available yet.')+'</span></div>';
    return '<article class="study-home-continue home-module-card" style="--home-color:'+color+';--home-ink:'+ink+';--home-tint:'+tint+';--home-border:'+border+';--home-bar:'+bar+';--home-button:'+button+'">'+
      '<div class="home-module-content"><span class="home-module-kicker">'+bolt+' UP NEXT</span><div class="home-title-slot"><h2>'+escape(module.label||module.key)+'</h2><p class="home-module-context">'+context+'</p></div>'+
      '<div class="home-coverage" '+(loading?'aria-busy="true"':'')+'>'+progress+'</div>'+
      '<div class="home-topic-preview" data-home-topics="'+escape(module.key)+'" role="group" tabindex="0" aria-label="Topic Mastery. Scroll to browse topics.">'+(rows||topicState)+'</div>'+
      '<div class="home-module-actions"><button type="button" class="home-module-open" data-home-practice="'+escape(module.key)+'" '+(!topics.length?'disabled':'')+'>Continue Practice →</button></div></div></article>';
  }
  function positionCarousel(root) {
    const modules=currentData?.modules||[], selected=modules.findIndex(m=>m.key===selectedKey);
    const carousel=root.querySelector('.home-carousel');
    const prevSelected=carousel&&carousel.dataset.prevSelected!==undefined?Number(carousel.dataset.prevSelected):-1;
    let step=0;
    if(selected>=0&&prevSelected>=0&&modules.length){
      step=selected-prevSelected;
      if(step>modules.length/2)step-=modules.length;
      if(step<-modules.length/2)step+=modules.length;
    }
    if(carousel)carousel.dataset.prevSelected=String(selected);
    const reduced=typeof window.matchMedia==='function'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cs=carousel?window.getComputedStyle(carousel):null;
    const s1=parseFloat(cs?.getPropertyValue('--carousel-s1')||'')||104;
    const s2=parseFloat(cs?.getPropertyValue('--carousel-s2')||'')||184;
    const edge=parseFloat(cs?.getPropertyValue('--carousel-edge')||'')||244;
    const slotX=off=>{const d=Math.abs(off);return off===0?0:Math.sign(off)*(d===1?s1:d===2?s2:edge);};
    const slotOpacity=d=>d>2?0:d===0?1:d===1?.9:.5;
    for (const button of root.querySelectorAll('[data-home-module]')) {
      const i=modules.findIndex(m=>m.key===button.dataset.homeModule);
      let offset=i-selected;
      if(offset>modules.length/2)offset-=modules.length;
      if(offset< -modules.length/2)offset+=modules.length;
      const prevOffset=button.dataset.prevOffset!==undefined?Number(button.dataset.prevOffset):null;
      const distance=Math.abs(offset);
      button.dataset.prevOffset=String(offset);
      button.dataset.distance=String(distance);
      button.style.setProperty('--carousel-offset',String(offset));
      button.style.setProperty('--carousel-sign',String(Math.sign(offset)));
      button.style.opacity=String(slotOpacity(distance));
      button.style.zIndex=String(Math.max(1,10-distance));button.inert=distance>2;
      button.setAttribute('aria-pressed',String(offset===0));
      const wrapped=!reduced&&prevOffset!==null&&step!==0&&(offset-prevOffset)!==-step;
      if(prevOffset!==offset&&button._wrapAnim){
        button._wrapAnim.cancel();
        button._wrapAnim=null;
        button.classList.remove('is-wrapping');
      }
      if(wrapped&&typeof button.animate==='function'){
        const gen=(button._wrapGen=(button._wrapGen||0)+1);
        button.classList.add('is-wrapping');
        const prevDist=Math.abs(prevOffset);
        if(distance<=2){
          const side=offset===0?(Math.sign(step)||1):Math.sign(offset);
          const anim=button.animate([{transform:`translate(calc(-50% + ${side*edge}px),-50%)`,opacity:0},{transform:`translate(calc(-50% + ${slotX(offset)}px),-50%)`,opacity:slotOpacity(distance)}],{duration:280,easing:'cubic-bezier(0.22,1,0.36,1)'});
          button._wrapAnim=anim;
          anim.onfinish=anim.oncancel=()=>{if(button._wrapGen===gen){button._wrapAnim=null;button.classList.remove('is-wrapping');}};
        }else if(prevDist<=2){
          const exitSide=Math.sign(prevOffset)||(-Math.sign(step)||-1);
          const anim=button.animate([{transform:`translate(calc(-50% + ${slotX(prevOffset)}px),-50%)`,opacity:slotOpacity(prevDist)},{transform:`translate(calc(-50% + ${exitSide*edge}px),-50%)`,opacity:0}],{duration:220,easing:'cubic-bezier(0.22,1,0.36,1)'});
          button._wrapAnim=anim;
          anim.onfinish=anim.oncancel=()=>{if(button._wrapGen===gen){button._wrapAnim=null;button.classList.remove('is-wrapping');}};
        }else requestAnimationFrame(()=>{if(button._wrapGen===gen)button.classList.remove('is-wrapping');});
      }
    }
  }
  function loadModuleInventory(module, immediate = false) {
    if(!module||loads.has(module.key)||!currentData?.loadModule)return;
    const key=ownerKey,epoch=readEpoch;loads.set(module.key,'loading');
    const load=currentData.loadModule;
    const partial=value=>{if(key!==ownerKey||epoch!==readEpoch)return;details.set(module.key,value);};
    const start=()=>key===ownerKey&&epoch===readEpoch?load(module,partial):null;
    const pending=immediate?new Promise(resolve=>resolve(start())):Promise.resolve().then(start);
    pending.then(result=>{
      if(key!==ownerKey||epoch!==readEpoch)return;
      if(result===null){loads.delete(module.key);if(selectedKey===module.key&&typeof state!=='undefined'&&state.screen==='landing'&&document.querySelector('.study-home'))prepareSelected();return;}
      loads.set(module.key,result?.historyUnavailable?'error':'ready');
      if(result){details.set(module.key,result);persistHomeDetailSWR(module.key,result);}
      if(selectedKey===module.key)refreshPanel(false,true);
    }).catch(()=>{
      if(key===ownerKey&&epoch===readEpoch){loads.set(module.key,'error');if(selectedKey===module.key)refreshPanel(false,true);}
    });
  }
  function prepareSelected(immediate = false) {
    const module=currentData?.modules?.find(m=>m.key===selectedKey);
    if(module)loadModuleInventory(module, immediate);
  }
  // Intent-based single-module prefetch on hover/focus (never eagerly scans every enrolled module).
  function prefetchModule(moduleKey){
    if(!moduleKey||moduleKey===selectedKey||loads.has(moduleKey))return;
    if(window.navigator?.onLine===false||window.navigator?.connection?.saveData)return;
    const module=currentData?.modules?.find(m=>m.key===moduleKey);
    if(module)loadModuleInventory(module, false);
  }
  function viewModel(data, isPending) {
    if (isPending || !data) {
      return {
        pending: true, signedIn: false, name: '', streakText: '0', answeredText: '0',
        accuracyText: '—', accuracyRatio: null, progressUnknown: false, offline: window.navigator?.onLine === false,
        progressNoticeHtml: '', manualTotal: 0, manualCompleted: 0, manualCompletedText: '0', manualTotalText: '0',
        weekDays: [], modules: [], selectedKey: '',
        onSelectModule: () => {}, onSelectTopic: () => {}, onPractice: () => {}, onRoute: () => {},
        onSignIn: () => {}, onRetryInventory: () => {}, onRetryModules: () => {}, onRetrySemesters: () => {}
      };
    }
    const ui = window.MoraDesktopUI;
    const range = ui?.periodRange('Week');
    const week = range && data.sessions ? ui.aggregate(data.sessions, range) : null;
    const dayNames = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
    const weekDays = week && !data.progressUnknown ? dayNames.map((day, i) => {
      const date = new Date(range.start);
      date.setDate(date.getDate() + i);
      const done = week.days.has([date.getFullYear(), date.getMonth(), date.getDate()].join('-'));
      return { day, done };
    }) : [];
    const accuracyText = !Number(data.answered) || data.accuracy === null ? '—' : number(data.accuracy) + '%';
    const accuracyRatio = accuracyText === '—' ? null : Math.max(0, Math.min(100, Number(data.accuracy)));
    const modules = (data.modules || []).map(raw => {
      const m = merged(raw);
      const [color, ink, tint, border = '#C7D2FE', bar = color, button = ink] =
        ui?.moduleTheme(m.key, m.label) || m.palette || ['#3B5BFF', '#253ECC', '#EEF2FF'];
      const topics = m.topics || [];
      const preview = previewWindow(topics, m.featuredKey);
      const rawChosen = topicChoices.get(m.key) || m.featuredKey || preview[0]?.key || topics[0]?.key || '';
      const chosen = (rawChosen === 'mixed' || preview.some(t => t.key === rawChosen))
        ? rawChosen
        : (m.featuredKey || preview[0]?.key || topics[0]?.key || '');
      const topic = topics.find(t => t.key === chosen);
      const mixed = chosen === 'mixed';
      const unitNumber = Number(topic?.unitKey);
      const topicNumber = topic ? (Number.isInteger(unitNumber) && unitNumber > 0 ? unitNumber : topics.indexOf(topic) + 1) : null;
      const c = m.coverage;
      return {
        key: m.key,
        label: m.label || m.key,
        iconHtml: icon(m),
        palette: [color, ink, tint, border, bar, button],
        semesterLabels: Array.isArray(m.semesterLabels) ? m.semesterLabels : [],
        topicNumber,
        mixed,
        chosenTopicKey: chosen,
        previewTopics: preview.map(t => ({ key: String(t.key), unitKey: t.unitKey, label: t.label, completed: !!t.completed })),
        hasTopics: topics.length > 0,
        loadState: loads.get(m.key) === 'loading' && details.get(m.key)?.detailReady ? 'ready' : (loads.get(m.key) || 'idle'),
        questionCount: Number.isFinite(m.questionCount) ? Number(m.questionCount) : null,
        historyUnavailable: !!m.historyUnavailable,
        coverage: c ? { attempted: Number(c.attempted) || 0, total: Number(c.total) || 0, percent: Number(c.percent) || 0 } : null
      };
    });
    const rawSemesters = typeof getSemesters === 'function' ? (getSemesters() || []) : [];
    const quickSemesters = rawSemesters
      .filter(s => s && s.id && s.active !== false)
      .slice(0, 4)
      .map(s => {
        const m = /^sem(\d+)$/i.exec(String(s.id || ''));
        const d = /(\d+)/.exec(String(s.label || s.id || ''));
        const short = m ? `S${m[1]}` : d ? `S${d[1]}` : String(s.label || s.id).slice(0, 2).toUpperCase();
        return { id: String(s.id), short, label: String(s.label || s.id) };
      });
    return {
      pending: false,
      signedIn: !!data.signedIn,
      name: data.name || '',
      streakText: number(data.streak),
      answeredText: number(data.answered),
      accuracyText,
      accuracyRatio,
      progressUnknown: !!data.progressUnknown,
      offline: window.navigator?.onLine === false,
      progressNoticeHtml: data.progressNotice || '',
      manualTotal: Number(data.manualTotal) || 0,
      manualCompleted: Number(data.manualCompleted) || 0,
      manualCompletedText: number(data.manualCompleted),
      manualTotalText: number(data.manualTotal),
      weekDays,
      modules,
      selectedKey: selectedKey || '',
      semesterStatus: data.semesterStatus,
      semesterError: data.semesterError,
      moduleStatus: data.moduleStatus,
      curriculumError: data.curriculumError,
      quickSemesters,
      initialTopicScrollKey: selectedKey ? topicScroll.get(selectedKey) : undefined,
      onTopicScrollChange: (modKey, tKey) => { if (modKey && tKey) topicScroll.set(modKey, tKey); },
      onSelectModule: key => {
        if (currentData?.modules?.some(m => m.key === key) && selectedKey !== key) {
          selectedKey = key;
          prepareSelected(true);
          refreshPanel();
        }
      },
      onPrefetchModule: key => { prefetchModule(key); },
      onSelectTopic: (modKey, tKey) => {
        if (modKey) {
          topicChoices.set(modKey, tKey);
          refreshPanel();
        }
      },
      onPractice: key => {
        const raw = currentData?.modules?.find(m => m.key === key);
        if (!raw) return;
        const m = merged(raw);
        const tKey = topicChoices.get(m.key) || m.featuredKey;
        if (typeof openHomePractice === 'function') openHomePractice(m, tKey === 'mixed' ? { key: 'mixed' } : m.topics?.find(t => t.key === tKey));
      },
      onRoute: route => {
        if (['dashboard', 'analytics', 'enrollmentCatalog'].includes(route) && typeof navigateDesktopPage === 'function') navigateDesktopPage(route);
      },
      onOpenBrowseSemester: semesterId => {
        if (typeof state !== 'undefined' && state && semesterId) {
          state.enrollmentSemester = semesterId;
          state.enrollmentDepartment = '';
          state.enrollmentStream = '';
        }
        if (typeof navigateDesktopPage === 'function') navigateDesktopPage('enrollmentCatalog');
      },
      onSignIn: () => { if (typeof showAuthModal === 'function') showAuthModal('login'); },
      onRetryInventory: () => { if (selectedKey) { loads.delete(selectedKey); prepareSelected(); refreshPanel(); } },
      onRetryModules: () => { window.MoraEnrollments?.refresh(); },
      onRetrySemesters: () => { window.MoraSemesterEnrollments?.refresh(); }
    };
  }
  function refreshPanel(animate = false, concurrent = false) {
    if(!currentData||!mountedContainer?.isConnected||!mountedContainer.querySelector('.study-home'))return;
    const next=render(currentData);
    if(window.MoraStudyUI?.isMounted?.(mountedContainer,'home')){mount(mountedContainer,next,{concurrent});return;}
    if(next===placeholder||mountedContainer.querySelector('[data-home-loading]')){mount(mountedContainer,next,{concurrent});return;}
    if(mounted.get(mountedContainer)?.html===next)return;
    const slot=mountedContainer.querySelector('.study-home .home-feature-slot'),m=currentData?.modules?.find(m=>m.key===selectedKey);
    if(slot&&m){
      const focus=slot.contains(document.activeElement)?document.activeElement.getAttribute('data-home-topic'):null;
      if(animate)slot.querySelectorAll('[data-home-ghost]').forEach(n=>n.remove());
      const old=slot.firstElementChild;
      const oldScroll=slot.querySelector('[data-home-topics]')?.scrollTop||0;
      const ghost=animate&&old&&old.cloneNode(true);
      old.outerHTML=panel(merged(m));preparePreview(slot);
      if(ghost&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&typeof ghost.animate==='function'){
        ghost.dataset.homeGhost='';ghost.inert=true;ghost.setAttribute('aria-hidden','true');Object.assign(ghost.style,{position:'absolute',inset:'0',pointerEvents:'none',zIndex:'2'});slot.append(ghost);
        const previousPreview=ghost.querySelector('[data-home-topics]');if(previousPreview)previousPreview.scrollTop=oldScroll;
        ghost.animate([{opacity:1},{opacity:0}],{duration:240,easing:'ease-out'}).finished.catch(()=>{}).then(()=>ghost.remove());
      }
      if(focus)[...slot.querySelectorAll('[data-home-topic]')].find(b=>b.dataset.homeTopic===focus)?.focus({preventScroll:true});
      mounted.set(mountedContainer,{html:next,root:mountedContainer.firstElementChild,owner:ownerKey});
    }
  }

  function render(data) {
    const nextOwner = data.ownerKey;
    if (ownerKey !== nextOwner) {
      ownerKey = nextOwner;
      confirmed = undefined;
      revealed = false;
      currentData = null;
      hydratedSwrOwner = null;
      selectedKey = undefined;loads.clear();details.clear();topicChoices.clear();topicScroll.clear();++readEpoch;revision=undefined;
    }
    if (data.pending) return confirmed || placeholder;
    if(revision!==data.progressRevision){revision=data.progressRevision;loads.clear();++readEpoch;}
    currentData=data;
    hydrateHomeDetailsSWR(data);
    if (!(data.modules||[]).some(m=>m.key===selectedKey)) selectedKey=window.MoraHomeModel?.initial(data.modules||[],data.sessions);
    prepareAssets();prepareSelected();
    const html = '<main class="study-home"><header class="study-home-heading"><h1>'+
      escape(data.signedIn?'Welcome back, '+data.name+'.':'Your study space.')+(data.signedIn?'<span class="home-wave" aria-hidden="true">👋</span>':'')+'</h1></header>'+
      '<div class="study-home-grid">'+
      activity(data)+feature(data)+'</div>'+
      (data.curriculumError?'<p class="study-home-notice" role="alert">'+escape(data.curriculumError)+'</p>':'')+
      '</main>';
    if (!data.unavailable) confirmed = html;
    revealed = true;
    return html;
  }

  let guestLandingPromise = null;
  let guestLandingHost = null;
  let guestLandingEpoch = 0;

  function loadGuestLandingBundle() {
    if (window.MoraLanding?.mount) return Promise.resolve(window.MoraLanding);
    if (guestLandingPromise) return guestLandingPromise;
    guestLandingPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = '/vendor/react-question/landing.min.js?v=329';
      script.async = true;
      script.onload = () => {
        if (window.MoraLanding?.mount) resolve(window.MoraLanding);
        else {
          guestLandingPromise = null;
          reject(new Error('MoraLanding bundle did not initialize.'));
        }
      };
      script.onerror = () => {
        guestLandingPromise = null;
        reject(new Error('Failed to load MoraLanding bundle.'));
      };
      document.head.appendChild(script);
    });
    return guestLandingPromise;
  }

  if (document.documentElement?.dataset?.guestStartup === 'true') {
    loadGuestLandingBundle().catch(() => {});
  }

  function unmountGuestLanding() {
    ++guestLandingEpoch;
    if (guestLandingHost) {
      try { window.MoraLanding?.unmount?.(guestLandingHost); } catch (_) {}
      guestLandingHost = null;
    }
    delete document.body.dataset.guestLanding;
    delete document.documentElement.dataset.guestStartup;
  }

  function mount(container, html, opts) {
    mountedContainer=container;
    const isPlaceholder = html === placeholder || !currentData || (!revealed && html !== confirmed);
    const guestBooting = isPlaceholder && document.documentElement?.dataset?.guestStartup === 'true' && !currentData?.signedIn;
    const staticLoadingNode = container.querySelector?.(':scope > [data-home-loading]');
    if (isPlaceholder && !guestBooting && !window.MoraStudyUI?.isMounted?.(container, 'home')
        && staticLoadingNode && !container.querySelector?.(':scope > .study-home:not([data-home-loading])')) {
      unmountGuestLanding();
      mounted.set(container, { html, root: staticLoadingNode, owner: ownerKey });
      return;
    }
    if (window.MoraStudyUI?.mountHome) {
      releasePreview?.();
      const useGuestLanding = (!isPlaceholder && currentData && !currentData.signedIn && !currentData.unavailable && !currentData.curriculumError) || guestBooting;
      if (useGuestLanding) {
        const epoch = ++guestLandingEpoch;
        document.body.dataset.guestLanding = 'true';
        if (!guestBooting) delete document.documentElement.dataset.guestStartup;
        if (window.MoraStudyUI?.isMounted?.(container, 'home')) {
          try { window.MoraStudyUI.unmount?.(container); } catch (_) {}
        }
        let host = container.querySelector('.mora-guest-landing-host');
        if (!host) {
          host = document.createElement('div');
          host.className = 'mora-guest-landing-host';
          container.replaceChildren(host);
        }
        guestLandingHost = host;
        const flushPendingLandingAction = () => {
          const pendingAction = window.__moraPendingLandingAction;
          if (pendingAction && typeof showAuthModal === 'function') {
            delete window.__moraPendingLandingAction;
            showAuthModal(pendingAction);
          }
        };
        const mountProps = {
          onSignIn: () => { if (typeof showAuthModal === 'function') showAuthModal('login'); },
          onGetStarted: () => { if (typeof showAuthModal === 'function') showAuthModal('signup'); }
        };
        if (host.dataset.earlyMounted === '1' && window.MoraLanding?.mount) {
          delete host.dataset.earlyMounted;
          window.MoraLanding.mount(host, mountProps);
          mounted.set(container, {html, root:host, owner:ownerKey});
          flushPendingLandingAction();
          return;
        }
        loadGuestLandingBundle().then(api => {
          if (epoch !== guestLandingEpoch || !host.isConnected) return;
          delete host.dataset.earlyMounted;
          api.mount(host, mountProps);
          mounted.set(container, {html, root:host, owner:ownerKey});
          flushPendingLandingAction();
        }).catch(() => {
          if (epoch !== guestLandingEpoch || !container.isConnected) return;
          unmountGuestLanding();
          window.MoraStudyUI.mountHome(container, viewModel(currentData, isPlaceholder));
          mounted.set(container, {html, root:container.firstElementChild, owner:ownerKey});
        });
        return;
      }
      unmountGuestLanding();
      window.MoraStudyUI.mountHome(container, viewModel(currentData, isPlaceholder), opts);
      mounted.set(container, {html, root:container.firstElementChild,owner:ownerKey});
      prepareSelected();
      return;
    }
    unmountGuestLanding();
    const previous = mounted.get(container);
    if (previous?.html === html && previous.root === container.firstElementChild) return;
    const active = document.activeElement;
    const focusKeys = ['data-desktop-home-route','data-curriculum-semester','data-home-retry','data-home-module','data-home-topic'];
    const focusKey = container.contains(active) && focusKeys.find(key => active.hasAttribute(key));
    const focusValue = focusKey && active.getAttribute(focusKey);
    const carousel=container.querySelector('.study-home .home-carousel');
    const next=document.createElement('template');
    next.innerHTML=html;
    const nextCarousel=next.content.querySelector('.home-carousel');
    const buttons=carousel?.children, nextButtons=nextCarousel?.children;
    const sameRoster=previous?.owner===ownerKey&&previous?.root===container.firstElementChild&&
      buttons&&nextButtons&&buttons.length===nextButtons.length&&[...buttons].every((button,index)=>{
        const candidate=nextButtons[index];
        return button.dataset.homeModule===candidate.dataset.homeModule&&button.getAttribute('aria-label')===candidate.getAttribute('aria-label')&&button.innerHTML===candidate.innerHTML;
      });
    let prepare=true;
    if(sameRoster) {
      const prior=document.createElement('template');
      prior.innerHTML=previous.html;
      prepare=false;
      for(const selector of ['.study-home-heading','.study-home-activity','.home-feature-slot','.study-home-notice']) {
        const oldPart=container.querySelector(selector), newPart=next.content.querySelector(selector);
        if(prior.content.querySelector(selector)?.outerHTML===newPart?.outerHTML)continue;
        if(selector==='.home-feature-slot')prepare=true;
        if(oldPart&&newPart)oldPart.replaceWith(newPart);
        else if(oldPart)oldPart.remove();
        else if(newPart)previous.root.append(newPart);
      }
    } else container.replaceChildren(next.content);
    mounted.set(container, {html, root:container.firstElementChild,owner:ownerKey});
    positionCarousel(container);if(prepare)preparePreview(container);prepareSelected();
    if (focusKey) [...container.querySelectorAll('['+focusKey+']')]
      .find(node => node.getAttribute(focusKey) === focusValue)?.focus({preventScroll:true});
  }

  document.addEventListener('click', event => {
    if (event.target.closest?.('[data-react-home]')) return;
    const topic=event.target.closest?.('[data-home-topic]');
    if(topic){topicChoices.set(selectedKey,topic.dataset.homeTopic);topicScroll.delete(selectedKey);refreshPanel();return;}
    const item=event.target.closest?.('[data-home-module]');
    if(item&&currentData?.modules?.some(m=>m.key===item.dataset.homeModule)) {
      if(selectedKey!==item.dataset.homeModule){selectedKey=item.dataset.homeModule;prepareSelected(true);positionCarousel(mountedContainer);refreshPanel(true);}
      return;
    }
    const practice=event.target.closest?.('[data-home-practice]');
    if(practice){const m=merged(currentData.modules.find(m=>m.key===selectedKey));const key=topicChoices.get(m.key)||m.featuredKey;
      if(typeof openHomePractice==='function')openHomePractice(m,key==='mixed'?{key:'mixed'}:m.topics?.find(t=>t.key===key));return;}
    const open=event.target.closest?.('[data-home-open]');
    if(open){const m=currentData?.modules?.find(m=>m.key===open.dataset.homeOpen),l=m?.locations?.find(l=>l.available);
      if(l&&typeof openCurriculumModule==='function')openCurriculumModule(l.semesterId,l.departmentId,m.key,l.streamId);return;}
    if(event.target.closest?.('[data-home-sign-in]')){if(typeof showAuthModal==='function')showAuthModal('login');return;}
    if(event.target.closest?.('[data-home-inventory-retry]')){loads.delete(selectedKey);prepareSelected();refreshPanel();return;}
    if(event.target.closest?.('[data-home-retry=modules]')){window.MoraEnrollments?.refresh();return;}
    const retry = event.target.closest?.('[data-home-retry=semesters]');
    if (retry) {
      window.MoraSemesterEnrollments?.refresh();
      return;
    }
    const button = event.target.closest?.('[data-desktop-home-route]');
    const route = button?.dataset.desktopHomeRoute;
    if (['dashboard','analytics','enrollmentCatalog'].includes(route) && typeof navigateDesktopPage === 'function') navigateDesktopPage(route);
  });
  document.addEventListener('keydown',event=>{
    if (event.target.closest?.('[data-react-home]')) return;
    const topic=event.target.closest?.('[data-home-topic]');
    if(topic&&['ArrowUp','ArrowDown'].includes(event.key)){
      const buttons=[...topic.parentElement.querySelectorAll('[data-home-topic]')],index=buttons.indexOf(topic),next=Math.max(0,Math.min(buttons.length-1,index+(event.key==='ArrowDown'?1:-1)));
      event.preventDefault();buttons[next].focus({preventScroll:true});topic.parentElement.scrollTo({top:buttons[next].offsetTop,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return;
    }
    const button=event.target.closest?.('[data-home-module]');
    if(!button||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    event.preventDefault();const modules=currentData?.modules||[],i=modules.findIndex(m=>m.key===selectedKey);
    const next=event.key==='Home'?0:event.key==='End'?modules.length-1:(i+(event.key==='ArrowRight'?1:-1)+modules.length)%modules.length;
    const target=[...document.querySelectorAll('[data-home-module]')].find(el=>el.dataset.homeModule===modules[next].key);
    target?.click();target?.focus();
  });
  window.MoraDesktopHome = {render, mount};
})();
