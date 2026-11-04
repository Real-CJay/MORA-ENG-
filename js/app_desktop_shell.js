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
    document.body.dataset.desktopApp = 'true';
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
    refreshSession();
  }
  function refreshSession(){
    const root=document.getElementById('desktopSessionNav');if(!root)return;
    if(window.matchMedia && !window.matchMedia('(min-width: 1000px)').matches){root.hidden=true;root.replaceChildren();return;}
    const preservedTimer=root.querySelector('.demo-session-timer');
    const data=context?.readSession?.();root.hidden=!data;if(!data){root.replaceChildren();return;}
    const exit=document.createElement('button');exit.type='button';exit.textContent='×';exit.setAttribute('aria-label','Exit session');exit.className='demo-session-exit';exit.onclick=()=>context?.readSession?.()?.exit?.();
    const controls=document.createElement('div');controls.className='demo-session-navigation';
    const arrow=(direction,label)=>{const button=document.createElement('button');button.type='button';button.textContent=direction==='previous'?'←':'→';button.setAttribute('aria-label',label);button.disabled=!!data[direction+'Disabled'];button.onclick=()=>{const current=context?.readSession?.();if(current&&!current[direction+'Disabled'])current[direction]?.()};return button};
    const meter=document.createElement('div');meter.className='demo-session-meter';meter.setAttribute('role','progressbar');meter.setAttribute('aria-label','Session progress');meter.setAttribute('aria-valuemin','0');meter.setAttribute('aria-valuemax',String(data.total||1));meter.setAttribute('aria-valuenow',String(data.index||0));
    const fill=document.createElement('i');fill.style.width=(data.total?Math.min(100,data.index/data.total*100):0)+'%';meter.append(fill);
    controls.append(arrow('previous','Previous question'),meter,arrow('next','Next question'));
    const info=document.createElement('div');info.className='demo-session-info';info.textContent=data.total?(data.index+1)+' / '+data.total:'Loading…';
    if(preservedTimer)info.prepend(preservedTimer);
    root.replaceChildren(exit,controls,info);
  }
  function mountSessionControls(){
    if(!window.matchMedia?.('(min-width: 1000px)').matches)return;
    const root=document.getElementById('desktopSessionNav');if(!root||root.hidden)return;
    const timer=document.querySelector('#app #quiz-timer')?.parentElement;
    if(timer){timer.classList.add('demo-session-timer');root.querySelector('.demo-session-timer')?.remove();root.querySelector('.demo-session-info')?.prepend(timer);}
  }
  function sync(value) { context = value; refresh(); }
  window.MoraDesktopShell = {sync,refresh,refreshSession,mountSessionControls};
})();
