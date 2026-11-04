// Presentation only: progress/enrollment remain owned by renderLanding and services.
(function(){
  'use strict';
  const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const number=value=>Number.isFinite(Number(value))?Math.max(0,Number(value)).toLocaleString():'—';
  const art='<svg viewBox="0 0 90 90" aria-hidden="true"><rect x="7" y="7" width="76" height="76" rx="16" fill="#f2f3ff"/><path d="M21 63V27l24 22 24-22v36" fill="none" stroke="#495af5" stroke-width="7" stroke-linejoin="round"/><path d="M31 19h29" stroke="#b7bfff" stroke-width="4"/></svg>';
  function render(data){
    const unknown=data.progressUnknown;
    const joined=data.semesterStatus==='ready'&&data.semesterCount>0;
    const suggested=data.suggestedModule;
    const artwork=window.MoraDesktopUI?.artwork(suggested?.key)||art;
    const weekly=data.sessions&&window.MoraDesktopUI?window.MoraDesktopUI.aggregate(data.sessions,window.MoraDesktopUI.periodRange('Week')):null;
    const dayNames=['M','T','W','T','F','S','S'];
    const weekStart=window.MoraDesktopUI?.periodRange('Week').start;
    const weekHtml=weekly?'<div class="demo-home-week">'+dayNames.map((d,i)=>{const day=new Date(weekStart);day.setDate(day.getDate()+i);const done=weekly.days.has([day.getFullYear(),day.getMonth(),day.getDate()].join('-'));return '<div><span>'+d+'</span><b class="'+(done?'done':'')+'">'+(done?'✓':'·')+'</b></div>'}).join('')+'</div>':'';
    const action=suggested?.location?'data-curriculum-module="'+escape(suggested.key)+'" data-curriculum-semester="'+escape(suggested.location.semesterId)+'" data-curriculum-department="'+escape(suggested.location.departmentId||'')+'" data-curriculum-stream="'+escape(suggested.location.streamId||'')+'"':'data-desktop-home-route="'+(joined?'dashboard':'enrollmentCatalog')+'"';
    return '<main class="study-home"><div class="study-home-heading"><h1>'+escape(data.signedIn?'Welcome back, '+data.name+'.':'Your study space.')+'</h1><span>'+escape(suggested?.location?.label||'Past papers & practice')+'</span></div><div class="study-home-grid"><aside class="study-home-activity"><div class="demo-home-count"><strong>'+(unknown?'—':weekly?weekly.days.size:number(data.streak))+'</strong><small>'+(weekly?'practice days this week':'day streak')+'</small></div>'+weekHtml+'<div class="demo-home-totals"><strong>'+(unknown?'—':number(data.answered))+' questions answered</strong><span>'+(unknown||Number(data.answered)===0||data.accuracy===null?'—':number(data.accuracy)+'%')+' automatic accuracy</span></div>'+data.progressNotice+(data.manualTotal?'<p class="study-home-note">Manual work: '+number(data.manualCompleted)+' / '+number(data.manualTotal)+' completed. Tracked separately.</p>':'')+'<button type="button" data-desktop-home-route="analytics">View activity →</button></aside><section class="study-home-continue"><div class="study-home-art">'+artwork+'</div><h2>'+escape(suggested?.label||(joined?'My modules':'Explore modules'))+'</h2><p class="demo-home-subtitle">'+escape(suggested?.location?.label||'PAPERS & PRACTICE')+'</p><div class="demo-home-rule"></div><div class="study-home-session"><span class="demo-home-disc">01</span><div><strong>'+(suggested?'Papers & topic practice':joined?'Your enrolled modules':'Find your semester')+'</strong><small>'+(suggested?'Choose a paper or practice mode':joined?'Grouped by semester':'Choose your modules and start practising')+'</small></div><span>→</span></div><button type="button" class="study-primary" '+action+'>'+(suggested?'Open module':joined?'Open my modules':'Browse modules')+'</button></section></div><button type="button" class="demo-home-browse" data-desktop-home-route="enrollmentCatalog">Explore your semesters and modules <span>→</span></button>'+data.curriculumErrorHtml+'<section class="study-home-semesters" id="subjectCards"><div class="study-section-heading"><h2>My semesters</h2><span>'+escape(data.semestersLoading?'Loading…':data.semesterStatus==='error'?'Unavailable':number(data.semesterCount)+' enrolled')+'</span></div><div class="lp-tile-grid">'+(data.semesterCards||'<div class="study-empty"><p role="status">'+escape(data.semesterError||(data.semestersLoading?'Loading your semesters…':data.signedIn?'Join a semester to see it here.':'Browse modules to explore papers. Sign in to save your selections.'))+'</p><button type="button" data-desktop-home-route="enrollmentCatalog">Browse modules →</button></div>')+'</div></section></main>';
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest?.('[data-desktop-home-route]');
    const allowed=['dashboard','enrollmentCatalog','analytics'];
    if(button&&allowed.includes(button.dataset.desktopHomeRoute)&&typeof navigateDesktopPage==='function')navigateDesktopPage(button.dataset.desktopHomeRoute);
  });
  const desktop=window.matchMedia('(min-width: 1000px)');
  desktop.addEventListener?.('change',()=>{if(typeof state!=='undefined'&&state.screen==='landing'&&typeof renderApp==='function')renderApp()});
  window.MoraDesktopHome={render,isDesktop:()=>desktop.matches};
})();
