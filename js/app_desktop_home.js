// Home presentation. The existing router and data services still own navigation and reads.
(function () {
  'use strict';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[c]));
  const number = value => Number.isFinite(Number(value)) ? Math.max(0, Number(value)).toLocaleString() : '—';
  const desktop = window.matchMedia('(min-width: 500px), (any-hover: hover) and (any-pointer: fine)');
  const placeholder = document.querySelector('#app > [data-home-loading]')?.outerHTML ||
    '<section class="study-home study-home-skeleton" data-home-loading aria-busy="true"><p role="status">Loading Home…</p></section>';
  const mounted = new WeakMap();
  const exploreArt = '<svg viewBox="0 0 96 96" fill="none" aria-hidden="true"><rect x="6" y="6" width="84" height="84" rx="24" fill="#eef2ff"/><path d="M33 32l5-10 32 9a7 7 0 0 1 5 9l-7 25" stroke="#7b90ee" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="21" y="36" width="44" height="39" rx="7" fill="white" stroke="#3b5bff" stroke-width="5"/><path d="m33 55 7 7 13-14" stroke="#3b5bff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  let ownerKey;
  let confirmed;

  function activity(data) {
    const unknown = data.progressUnknown;
    const ui = window.MoraDesktopUI;
    const range = ui?.periodRange('Week');
    const week = range && data.sessions ? ui.aggregate(data.sessions, range) : null;
    const calendar = week && !unknown ? '<div class="demo-home-week" role="list" aria-label="This week">' + ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map((day, i) => {
      const date = new Date(range.start);
      date.setDate(date.getDate() + i);
      const done = week.days.has([date.getFullYear(), date.getMonth(), date.getDate()].join('-'));
      return '<div role="listitem" aria-label="'+day+(done?': practiced':': no practice')+'"><span aria-hidden="true">'+day[0]+'</span><b aria-hidden="true" class="'+(done?'done':'')+'">'+(done?'✓':'·')+'</b></div>';
    }).join('') + '</div>' : '';
    const count = unknown ? '—' : number(week ? week.days.size : data.streak);
    const accuracy = unknown || !Number(data.answered) || data.accuracy === null ? '—' : number(data.accuracy)+'%';
    return '<aside class="study-home-activity"><div class="demo-home-count"><strong>'+count+
      '</strong><div>'+(week?'Practice days<small>This week</small>':'Day streak')+'</div></div>'+calendar+
      '<div class="study-activity-divider" aria-hidden="true"><span></span></div>'+
      '<div class="demo-home-totals"><span class="study-activity-bars" aria-hidden="true">'+
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="2" y="12" width="5" height="10" rx="1"/><rect x="9.5" y="3" width="5" height="19" rx="1"/><rect x="17" y="8" width="5" height="14" rx="1"/></svg></span>'+
      '<div><p><strong>'+(unknown?'—':number(data.answered))+'</strong> questions answered</p><span>'+accuracy+' automatic accuracy</span></div></div>'+data.progressNotice+
      (data.manualTotal?'<p class="study-home-note">Manual work: '+number(data.manualCompleted)+' / '+number(data.manualTotal)+' completed. Tracked separately.</p>':'')+
      '<button type="button" data-desktop-home-route="analytics">View activity →</button></aside>';
  }

  function semesterSection(data) {
    const unavailable = data.semesterStatus === 'error';
    const message = unavailable ? (data.semesterError || 'Semester enrollment could not be checked.') :
      data.signedIn ? 'Join a semester to see it here.' : 'Sign in to save your semester selections.';
    const fallback = '<div class="study-empty"><p '+(unavailable?'role="alert"':'role="status"')+'>'+escape(message)+'</p>'+
      (unavailable?'<button type="button" data-home-retry="semesters">Retry semesters</button>':'')+'</div>';
    return '<section class="study-home-semesters" id="subjectCards"><div class="study-section-heading"><h2>My semesters</h2><span>'+
      (unavailable?'Unavailable':data.signedIn?number(data.semesterCount)+' enrolled':'')+
      '</span></div><div class="study-home-semester-list">'+(data.semesterCards||fallback)+'</div></section>';
  }

  function semesterRow({id, label, description, status, unavailable}) {
    const tag = unavailable ? 'div' : 'button';
    const attributes = unavailable ? ' aria-disabled="true"' : ' type="button" data-curriculum-semester="'+escape(id)+'"';
    const art = window.MoraDesktopUI?.semesterArtwork?.(id);
    return '<'+tag+' class="study-semester-row"'+attributes+'><span class="study-semester-icon" aria-hidden="true">'+
      (art||'S'+escape(String(id).replace(/^sem/i,'')||'1'))+'</span><span class="study-semester-copy"><strong>'+escape(label)+
      '</strong><span>'+escape(description)+'</span></span><span class="study-semester-status">'+escape(status)+'</span></'+tag+'>';
  }

  function render(data) {
    const nextOwner = data.ownerKey;
    if (ownerKey !== nextOwner) {
      ownerKey = nextOwner;
      confirmed = undefined;
    }
    if (data.pending) return confirmed || placeholder;
    const html = '<main class="study-home"><header class="study-home-heading"><h1>'+
      escape(data.signedIn?'Welcome back, '+data.name+'.':'Your study space.')+'</h1></header>'+
      '<div class="study-home-grid">'+
      '<section class="study-home-continue"><div class="study-home-art">'+exploreArt+'</div>'+
      '<h2>Explore modules</h2><p>Find your semester, then choose a module for past papers and topic practice.</p>'+
      '<button type="button" class="study-primary" data-desktop-home-route="enrollmentCatalog">Browse modules</button></section>'+
      activity(data)+'</div>'+
      (data.curriculumError?'<p class="study-home-notice" role="alert">'+escape(data.curriculumError)+'</p>':'')+
      semesterSection(data)+'</main>';
    if (!data.unavailable) confirmed = html;
    return html;
  }

  function mount(container, html) {
    const previous = mounted.get(container);
    if (previous?.html === html && previous.root === container.firstElementChild) return;
    const active = document.activeElement;
    const focusKeys = ['data-desktop-home-route','data-curriculum-semester','data-home-retry'];
    const focusKey = container.contains(active) && focusKeys.find(key => active.hasAttribute(key));
    const focusValue = focusKey && active.getAttribute(focusKey);
    container.innerHTML = html;
    mounted.set(container, {html, root:container.firstElementChild});
    if (focusKey) [...container.querySelectorAll('['+focusKey+']')]
      .find(node => node.getAttribute(focusKey) === focusValue)?.focus({preventScroll:true});
  }

  document.addEventListener('click', event => {
    const retry = event.target.closest?.('[data-home-retry=semesters]');
    if (retry) {
      window.MoraSemesterEnrollments?.refresh();
      return;
    }
    const button = event.target.closest?.('[data-desktop-home-route]');
    const route = button?.dataset.desktopHomeRoute;
    if (['enrollmentCatalog','analytics'].includes(route) && typeof navigateDesktopPage === 'function') navigateDesktopPage(route);
  });
  desktop.addEventListener?.('change', () => {
    if (typeof state !== 'undefined' && state.screen === 'landing' && typeof renderApp === 'function') renderApp();
  });
  window.MoraDesktopHome = {render, mount, semesterRow, isDesktop:()=>desktop.matches};
})();
