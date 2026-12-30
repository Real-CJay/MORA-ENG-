// Shared desktop navigation. Existing routes, data and leave guards own behaviour.
(function () {
  'use strict';
  const you = ['analytics','history','stats','weakAreas','achievements','leaderboards','profile'];
  const modules = ['dashboard','enrollmentCatalog','curriculumModules','subjectHome','categorySubjects',
    'pastpaperHome','paperHome','home','targetHome','viewAll','questionDirectory'];
  const topicMenus = ['subjectHome','categorySubjects','pastpaperHome','paperHome','home','targetHome'];
  function studyMenu(screen) {
    if (['dashboard','enrollmentCatalog','curriculumModules'].includes(screen)) return 'modules';
    return topicMenus.includes(screen) ? 'topic' : '';
  }
  const navIcons = {
    landing: '<path d="M2 7.4 8 2l6 5.4V14H9.8V9.5H6.2V14H2z"/>',
    dashboard: '<rect x="1.7" y="5" width="9.2" height="9.1" rx="1.2"/><path d="m4.1 9.7 1.4 1.4L8.4 8M5.2 3.5l.2-.7a1.3 1.3 0 0 1 1.6-.9l6 1.7a1.3 1.3 0 0 1 .9 1.6l-1.5 5.1"/>',
    analytics: '<circle cx="8" cy="4.4" r="2.6"/><path d="M1.8 14a6.2 6.2 0 0 1 12.4 0z"/>',
    admin: '<path d="M8 1.6 13.3 4v4.2c0 2.4-1.6 4.4-5.3 6.2-3.7-1.8-5.3-3.8-5.3-6.2V4z"/><path d="m5.7 8 1.5 1.5 3.1-3.1"/>'
  };
  let context = null;
  let headerMenu = null;
  function group(screen) {
    return you.includes(screen) ? 'you' : screen === 'admin' ? 'admin' : modules.includes(screen) ? 'modules' : 'home';
  }
  function allowedAdmin() { return context?.readAdmin?.() === true; }
  function showAdminTab() { return allowedAdmin() || context?.readAdminHint?.() === true; }
  function mountHeaderMenu() {
    const root = document.getElementById('moraHeaderMenu');
    if (!root || headerMenu) return;
    const toggle = root.querySelector('.mora-menu-toggle');
    const panel = root.querySelector('.mora-menu-panel');
    const signedInGroup = root.querySelector('[data-menu-signed-in]');
    const logout = root.querySelector('[data-menu-logout]');
    function close(restoreFocus = false) {
      panel.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      if (restoreFocus) toggle.focus({preventScroll:true});
    }
    toggle.addEventListener('click', () => {
      if (!panel.hidden) return close(true);
      panel.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      const firstItem = panel.querySelector('button');
      if (typeof window._moraFocusModalControl === 'function') window._moraFocusModalControl(firstItem);
      else firstItem?.focus();
    });
    panel.addEventListener('click', event => {
      if (event.target.closest('[data-menu-settings]')) {
        close(true);
        context?.navigate('profile');
        return;
      }
      const item = event.target.closest('[data-menu-info]');
      if (!item) return;
      close(true);
      window.openMoraInfoModal?.(item.dataset.menuInfo || 'about');
    });
    logout.addEventListener('click', async () => {
      if (signedInGroup.hidden || logout.disabled) return;
      logout.disabled = true;
      close(true);
      try {
        await authSignOut();
      } catch (error) {
        showAuthToast(error.message, 'danger');
      } finally {
        logout.disabled = false;
      }
    });
    document.addEventListener('click', event => {
      if (!panel.hidden && !root.contains(event.target)) close(panel.contains(document.activeElement));
    });
    root.addEventListener('focusout', event => {
      if (event.relatedTarget && !root.contains(event.relatedTarget)) close();
    });
    root.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !panel.hidden) {
        event.preventDefault();
        close(true);
      }
    });
    window.addEventListener('resize', () => {
      if (!panel.hidden && !root.getClientRects().length) close();
    });
    headerMenu = {close, signedInGroup};
  }
  function bindButtonClick(node, screen) {
    if (node.dataset.desktopBound === '1') return;
    node.dataset.desktopBound = '1';
    node.addEventListener('click', () => {
      if (!context || (screen === 'admin' && !allowedAdmin())) { refresh(); return; }
      context.navigate(screen);
    });
  }
  function button(screen, label, active, primary = false) {
    const node = document.createElement('button');
    node.type = 'button'; node.textContent = label;
    if (primary && navIcons[screen]) {
      node.insertAdjacentHTML('afterbegin', '<svg class="mora-nav-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+navIcons[screen]+'</svg>');
    }
    node.dataset.desktopDestination = screen;
    if (active) node.setAttribute('aria-current','page');
    bindButtonClick(node, screen);
    return node;
  }
  function refresh() {
    if (!context) return;
    const main = document.getElementById('desktopMainNav');
    const secondary = document.getElementById('desktopSectionNav');
    if (!main || !secondary) return;
    const screen = context.screen;
    const session = ['quiz','examQuiz','quizLoading'].includes(screen);
    mountHeaderMenu();
    const guest = typeof isGuest !== 'function' || isGuest();
    if (headerMenu) {
      if (headerMenu.signedInGroup.hidden !== guest || document.body.dataset.desktopScreen !== screen) {
        headerMenu.close();
        window.closeMoraInfoModal?.();
      }
      headerMenu.signedInGroup.hidden = guest;
    }
    if (screen !== 'landing' || !guest) {
      delete document.body.dataset.guestLanding;
      delete document.documentElement.dataset.guestStartup;
    }
    document.body.dataset.desktopApp = 'true';
    document.body.dataset.desktopScreen = screen;
    document.body.dataset.desktopStudy = String(screen === 'landing' || modules.includes(screen));
    const layout = studyMenu(screen);
    document.body.dataset.studyMenu = layout;
    document.body.dataset.moduleLibrary = String(layout==='modules');
    document.body.classList.toggle('mora-session',session);
    const active = group(screen);
    const focusedDestination = main.contains(document.activeElement) ? document.activeElement.dataset.desktopDestination : '';
    const desired = [
      ['landing', 'Home', active === 'home'],
      ['dashboard', 'Modules', active === 'modules'],
      ['analytics', 'You', active === 'you'],
      ...(showAdminTab() ? [['admin', 'Admin', active === 'admin']] : [])
    ];
    const existing = [...main.children];
    const canReuse = existing.length === desired.length
      && existing.every((node, i) => node.tagName === 'BUTTON' && node.dataset.desktopDestination === desired[i][0]);
    if (canReuse) {
      for (let i = 0; i < desired.length; i++) {
        bindButtonClick(existing[i], desired[i][0]);
        if (desired[i][2]) existing[i].setAttribute('aria-current', 'page');
        else existing[i].removeAttribute('aria-current');
      }
    } else {
      main.replaceChildren(...desired.map(([dest, label, isCur]) => button(dest, label, isCur, true)));
    }
    secondary.replaceChildren();
    main.hidden = session;
    if (focusedDestination && !session && !canReuse) [...main.children].find(node=>node.dataset.desktopDestination===focusedDestination)?.focus({preventScroll:true});
    secondary.hidden = true;
    refreshSession();
  }
  function readDesktopSoundEnabled(){
    if (typeof window.MoraSoundEffects?.isEnabled === 'function') return window.MoraSoundEffects.isEnabled();
    try { return localStorage.getItem('mora_sound_effects') !== '0'; } catch { return true; }
  }
  function updateSoundButtonIcon(btn, enabled){
    if(!btn)return;
    btn.dataset.soundEnabled = enabled ? 'true' : 'false';
    btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    btn.setAttribute('aria-label', enabled ? 'Mute sounds' : 'Unmute sounds');
    btn.title = enabled ? 'Mute sounds' : 'Unmute sounds';
    btn.innerHTML = enabled
      ? '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>'
      : '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>';
  }
  window.addEventListener?.('mora-sound-changed',()=>{
    const btn=document.querySelector('#desktopSessionNav .demo-session-sound');
    if(btn)updateSoundButtonIcon(btn, readDesktopSoundEnabled());
  });
  function refreshSession(){
    const root=document.getElementById('desktopSessionNav');if(!root)return;
    if(window.matchMedia && !window.matchMedia('(min-width: 1000px)').matches){root.hidden=true;root.replaceChildren();return;}
    const preservedTimer=root.querySelector('.demo-session-timer');
    const data=context?.readSession?.();root.hidden=!data;if(!data){root.replaceChildren();return;}
    const pct=(typeof data.progressPct==='number'?Math.max(0,Math.min(100,data.progressPct)):(data.total?Math.min(100,data.index/data.total*100):0))+'%';
    const countText=data.countText||(data.total?(data.index+1)+' / '+data.total:'Loading…');
    const existingFill=root.querySelector('.demo-session-meter > i');
    const existingNav=root.querySelector('.demo-session-navigation');
    const existingCount=root.querySelector('.demo-session-count');
    if(existingFill && existingNav && existingCount){
      const btns=existingNav.querySelectorAll('button');
      if(btns[0]){btns[0].disabled=!!data.previousDisabled;if(data.prevLabel)btns[0].setAttribute('aria-label',data.prevLabel);}
      if(btns[1]){btns[1].disabled=!!data.nextDisabled;if(data.nextLabel)btns[1].setAttribute('aria-label',data.nextLabel);}
      const meter=existingFill.parentElement;
      if(meter){
        meter.setAttribute('aria-valuemax',String(data.total||1));
        meter.setAttribute('aria-valuenow',String(data.index||0));
        meter.dataset.flaggedOnly=data.flaggedOnly?'true':'false';
      }
      existingFill.style.width=pct;
      existingCount.textContent=countText;
      const existingSound=root.querySelector('.demo-session-sound');
      if(existingSound)updateSoundButtonIcon(existingSound, readDesktopSoundEnabled());
      return;
    }
    const exit=document.createElement('button');exit.type='button';exit.textContent='×';exit.setAttribute('aria-label','Exit session');exit.className='demo-session-exit';exit.onclick=()=>context?.readSession?.()?.exit?.();
    const controls=document.createElement('div');controls.className='demo-session-navigation';
    const arrow=(direction,label)=>{const button=document.createElement('button');button.type='button';button.className='demo-session-arrow';button.innerHTML=direction==='previous'?'<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>':'<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';button.setAttribute('aria-label',label);button.disabled=!!data[direction+'Disabled'];button.onclick=()=>{const current=context?.readSession?.();if(current&&!current[direction+'Disabled']){if(direction==='previous')window.MoraSoundEffects?.playNavPrev?.();else window.MoraSoundEffects?.playNavNext?.();current[direction]?.();}};return button};
    const meter=document.createElement('div');meter.className='demo-session-meter';meter.setAttribute('role','progressbar');meter.setAttribute('aria-label','Session progress');meter.setAttribute('aria-valuemin','0');meter.setAttribute('aria-valuemax',String(data.total||1));meter.setAttribute('aria-valuenow',String(data.index||0));meter.dataset.flaggedOnly=data.flaggedOnly?'true':'false';
    const fill=document.createElement('i');fill.style.width=pct;meter.append(fill);
    controls.append(arrow('previous',data.prevLabel||'Previous question'),meter,arrow('next',data.nextLabel||'Next question'));
    const info=document.createElement('div');info.className='demo-session-info';
    const soundBtn=document.createElement('button');soundBtn.type='button';soundBtn.className='demo-session-sound';
    updateSoundButtonIcon(soundBtn, readDesktopSoundEnabled());
    soundBtn.onclick=()=>{
      const next=!readDesktopSoundEnabled();
      if (typeof window.MoraSoundEffects?.setEnabled === 'function') window.MoraSoundEffects.setEnabled(next);
      else { try { localStorage.setItem('mora_sound_effects', next ? '1' : '0'); } catch {} }
      updateSoundButtonIcon(soundBtn, next);
      if (next) window.MoraSoundEffects?.playTap?.();
      try { window.dispatchEvent(new CustomEvent('mora-sound-changed', { detail: { enabled: next } })); } catch {}
    };
    const countSpan=document.createElement('span');countSpan.className='demo-session-count';countSpan.textContent=countText;
    const mapSlot=document.createElement('div');mapSlot.id='desktopSessionMapSlot';mapSlot.className='demo-session-map-slot';
    info.append(soundBtn,countSpan,mapSlot);
    if(preservedTimer)info.prepend(preservedTimer);
    root.replaceChildren(exit,controls,info);
    try { window.dispatchEvent(new CustomEvent('mora-session-nav-ready')); } catch {}
  }
  function mountSessionControls(){
    if(!window.matchMedia?.('(min-width: 1000px)').matches)return;
    const root=document.getElementById('desktopSessionNav');if(!root||root.hidden)return;
    const timer=document.querySelector('#app #quiz-timer')?.parentElement;
    if(timer){timer.classList.add('demo-session-timer');root.querySelector('.demo-session-timer')?.remove();root.querySelector('.demo-session-info')?.prepend(timer);}
  }
  function sync(value) { context = value; refresh(); }
  window.MoraDesktopShell = {sync,refresh,refreshSession,mountSessionControls,studyMenu};
})();
