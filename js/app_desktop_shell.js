// Shared desktop navigation. Existing routes, data and leave guards own behaviour.
(function () {
  'use strict';
  const destinations = {
    landing:'Home', dashboard:'My modules', enrollmentCatalog:'Browse modules',
    analytics:'Activity', history:'History', stats:'Statistics', weakAreas:'Weak areas',
    achievements:'Achievements', leaderboards:'Leaderboard', profile:'Profile', admin:'Admin'
  };
  const you = ['analytics','history','stats','weakAreas','achievements','leaderboards','profile'];
  const modules = ['dashboard','enrollmentCatalog','curriculumModules','subjectHome','categorySubjects',
    'pastpaperHome','paperHome','home','targetHome','viewAll','questionDirectory'];
  let context = null;
  function group(screen) {
    return you.includes(screen) ? 'you' : screen === 'admin' ? 'admin' : modules.includes(screen) ? 'modules' : 'home';
  }
  function allowedAdmin() { return context?.readAdmin?.() === true; }
  function button(screen, label, active) {
    const node = document.createElement('button');
    node.type = 'button'; node.textContent = label;
    node.dataset.desktopDestination = screen;
    if (active) node.setAttribute('aria-current','page');
    node.addEventListener('click', () => {
      if (!context || (screen === 'admin' && !allowedAdmin())) { refresh(); return; }
      context.navigate(screen);
    });
    return node;
  }
  function refresh() {
    if (!context) return;
    const main = document.getElementById('desktopMainNav');
    const secondary = document.getElementById('desktopSectionNav');
    if (!main || !secondary) return;
    const screen = context.screen;
    const session = ['quiz','examQuiz','quizLoading'].includes(screen);
    document.body.dataset.desktopScreen = screen;
    document.body.dataset.desktopStudy = String(screen === 'landing' || modules.includes(screen));
    document.body.classList.toggle('mora-session',session);
    const active = group(screen);
    main.replaceChildren(button('landing','Home',active==='home'),
      button('enrollmentCatalog','Modules',active==='modules'),
      button('analytics','You',active==='you'));
    if (allowedAdmin()) main.appendChild(button('admin','Admin',active==='admin'));
    const sections = active === 'you' ? you : active === 'modules' ? ['dashboard','enrollmentCatalog'] : [];
    secondary.replaceChildren(...sections.map(id => button(id,destinations[id],id===screen)));
    main.hidden = session;
    secondary.hidden = session || !sections.length;
  }
  function sync(value) { context = value; refresh(); }
  window.MoraDesktopShell = {sync,refresh};
})();
