// Presentation only: progress/enrollment remain owned by renderLanding and services.
(function(){
  'use strict';
  const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const number=value=>Number.isFinite(Number(value))?Math.max(0,Number(value)).toLocaleString():'—';
  const art='<svg viewBox="0 0 90 90" aria-hidden="true"><rect x="7" y="7" width="76" height="76" rx="16" fill="#f2f3ff"/><path d="M21 63V27l24 22 24-22v36" fill="none" stroke="#495af5" stroke-width="7" stroke-linejoin="round"/><path d="M31 19h29" stroke="#b7bfff" stroke-width="4"/></svg>';
  function render(data){
    const unknown=data.progressUnknown;
    const joined=data.semesterStatus==='ready'&&data.semesterCount>0;
    const destination=joined?'dashboard':'enrollmentCatalog';
    const metric=(label,value)=>'<div class="study-home-metric"><strong>'+escape(value)+'</strong><span>'+label+'</span></div>';
    return '<main class="study-home"><div class="study-home-heading"><h1>'+escape(data.signedIn?'Welcome back, '+data.name+'.':'Your study space.')+'</h1><span>Past papers &amp; practice</span></div><div class="study-home-grid"><aside class="study-home-activity"><h2>Your progress</h2><div class="study-home-metrics">'+metric('Questions answered',unknown?'—':number(data.answered))+metric('Automatic accuracy',unknown||data.accuracy===null?'—':number(data.accuracy)+'%')+metric('Current streak',unknown?'—':number(data.streak)+' days')+'</div>'+data.progressNotice+(data.manualTotal?'<p class="study-home-note">Manual work: '+number(data.manualCompleted)+' / '+number(data.manualTotal)+' completed. Tracked separately.</p>':'')+'<button type="button" data-desktop-home-route="analytics">View activity →</button></aside><section class="study-home-continue"><div class="study-home-art">'+art+'</div><span class="study-home-eyebrow">YOUR NEXT SESSION</span><h2>Keep practising.</h2><p>'+(joined?'Return to your enrolled modules and choose a paper.':'Find your semester, choose a module, and start a paper.')+'</p><div class="study-home-session"><span class="study-home-session-icon">'+art+'</span><div><strong>'+(joined?'My modules':'Browse modules')+'</strong><small>'+(joined?'Your selections, grouped by semester':'Explore available semesters and papers')+'</small></div><span>→</span></div><button type="button" class="study-primary" data-desktop-home-route="'+destination+'">'+(joined?'Open my modules':'Browse modules')+'</button></section></div>'+data.curriculumErrorHtml+'<section class="study-home-semesters" id="subjectCards"><div class="study-section-heading"><h2>My semesters</h2><span>'+escape(data.semestersLoading?'Loading…':data.semesterStatus==='error'?'Unavailable':number(data.semesterCount)+' enrolled')+'</span></div><div class="lp-tile-grid">'+(data.semesterCards||'<div class="study-empty"><p role="status">'+escape(data.semesterError||(data.semestersLoading?'Loading your semesters…':data.signedIn?'Join a semester to see it here.':'Browse modules to explore papers. Sign in to save your selections.'))+'</p><button type="button" data-desktop-home-route="enrollmentCatalog">Browse modules →</button></div>')+'</div></section><p class="study-home-footnote">Choose your paper. Work at your own pace.</p></main>';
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
