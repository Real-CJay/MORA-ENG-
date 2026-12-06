// Stage 9.7: admin-only navigation; existing statistics/settings implementations.
(function () {
  'use strict';
  const sections = [['upload','Content Studio'],['statistics','Statistics'],['curriculum','Curriculum'],
    ['januda','Januda Ayya'],['security','Security'],['settings','Settings']];
  const defaultSection = sections[0][0];
  let active = null, selected = defaultSection, owner = null, ownerGeneration = null;
  const allowed = () => typeof isAdmin === 'function' && isAdmin() && !!getUserId();
  const generation = () => typeof authGeneration === 'number' ? authGeneration : 0;
  function current(session) {
    return active === session && session.root.isConnected && allowed() &&
      session.owner === getUserId() && session.generation === generation();
  }
  function close() {
    window.MoraAdminSecurity?.unmount();
    if(active) { active.root.replaceChildren(); active=null; }
    window.MoraCurriculumAdmin?.close();
    window.MoraContentStudio?.close();
    window.MoraContentUploadAdmin?.close();
    window.MoraJanudaAdmin?.close();
    owner=null; ownerGeneration=null; selected=defaultSection;
  }
  function checkAccess() { if(active && !current(active)) close(); }
  window.switchAdminStatsTab = function(id) {
    document.querySelectorAll('.stats-panel').forEach(p => p.style.display = 'none');
    document.querySelectorAll('.admin-stats-tabs button').forEach(b => {
      b.setAttribute('aria-pressed','false');
    });
    const panel = document.getElementById('stats-panel-' + id);
    if(panel) panel.style.display = 'block';
    const btn = document.getElementById('tab-btn-' + id);
    if(btn) {
      btn.setAttribute('aria-pressed','true');
    }
  };
  function render() {
    if(!allowed()) return '<p>Access denied.</p>';
    return `<section id="mora-admin-tabs">
      <h1 class="mora-admin-title">Admin dashboard</h1>
      <div class="mora-admin-tabstrip"><div role="tablist" aria-label="Admin sections" class="mora-admin-tabs">
        ${sections.map(([id,label])=>
          `<button type="button" role="tab" id="admin-tab-${id}" data-admin-tab="${id}" aria-controls="admin-panel" aria-selected="false" tabindex="-1">${label}</button>`).join('')}
      </div></div><div id="admin-panel" role="tabpanel" tabindex="0"></div>
    </section>`;
  }
  function mount() {
    const root=document.getElementById('mora-admin-tabs');
    if(!root || !allowed()) { checkAccess(); return; }
    if(owner!==getUserId() || ownerGeneration!==generation()) selected=defaultSection;
    owner=getUserId(); ownerGeneration=generation();
    const tabs=[...root.querySelectorAll('[data-admin-tab]')], panel=root.querySelector('#admin-panel');
    const session={root,panel,owner,generation:generation(),request:0}; active=session;
    async function select(id) {
      if(!current(session)) { checkAccess(); return; }
      session.initialized=true;
      const unlocked=!window.MoraAdminSecurity || window.MoraAdminSecurity.canAccess();
      if(!unlocked) id='security';
      if(unlocked && window.MoraCurriculumAdmin?.canLeave()===false)return;
      if(unlocked && window.MoraContentStudio?.canLeave()===false)return;
      if(unlocked && window.MoraContentUploadAdmin?.canLeave()===false)return;
      window.MoraAdminSecurity?.unmount();
      window.MoraCurriculumAdmin?.close();
      window.MoraContentStudio?.close();
      window.MoraContentUploadAdmin?.close();
      window.MoraJanudaAdmin?.close();
      selected=id; const request=++session.request;
      panel.replaceChildren();
      panel.inert=false;
      for(const tab of tabs) {
        tab.disabled=tab.dataset.adminTab!=='security'&&!unlocked;
        const on=tab.dataset.adminTab===id;
        tab.setAttribute('aria-selected',String(on)); tab.tabIndex=on?0:-1;
      }
      panel.setAttribute('aria-labelledby','admin-tab-'+id);
      panel.removeAttribute('aria-busy');
      if(id==='security') { window.MoraAdminSecurity?.mount(panel); return; }
      if(id==='settings') { panel.innerHTML=renderAdminSettings(); return; }
      if(id==='curriculum') { window.MoraCurriculumAdmin.open({host:panel}); return; }
      if(id==='upload') { window.MoraContentStudio.open({host:panel}); return; }
      if(id==='januda') { window.MoraJanudaAdmin?.open({host:panel}); return; }
      panel.textContent='Loading statistics…'; panel.setAttribute('aria-busy','true');
      try {
        const html=await renderAdminStatistics();
        if(!current(session) || request!==session.request) return;
        panel.innerHTML='<div class="mora-admin-header-row"><div><h2 class="mora-admin-page-title">Statistics</h2><p class="mora-admin-description">Live student activity, question volume, and quiz accuracy across batches.</p></div><button type="button" class="mora-admin-refresh" data-admin-stats-refresh>Refresh</button></div>'+html;
        panel.querySelector('[data-admin-stats-refresh]')?.addEventListener('click',()=>select('statistics'));
        setTimeout(() => {
          if(current(session) && request===session.request) window.MoraFormatting?.renderMath(panel);
        }, 40);
      } catch (_) {
        if(!current(session) || request!==session.request) return;
        panel.textContent='Could not load statistics. ';
        const retry=document.createElement('button'); retry.type='button';retry.textContent='Retry statistics';
        retry.addEventListener('click',()=>select('statistics')); panel.appendChild(retry);
      } finally { if(current(session) && request===session.request) panel.removeAttribute('aria-busy'); }
    }
    tabs.forEach((tab,index)=>{
      tab.addEventListener('click',()=>select(tab.dataset.adminTab));
      tab.addEventListener('keydown',event=>{
        let next;
        if(event.key==='ArrowRight') next=(index+1)%tabs.length;
        if(event.key==='ArrowLeft') next=(index+tabs.length-1)%tabs.length;
        if(event.key==='Home') next=0;
        if(event.key==='End') next=tabs.length-1;
        if(next===undefined) return;
        event.preventDefault(); tabs[next].focus(); select(tabs[next].dataset.adminTab);
      });
    });
    session.select=select;
    if(window.MoraAdminSecurity) {
      panel.textContent='Checking admin security…';
      tabs.forEach(tab=>tab.disabled=true);
      window.MoraAdminSecurity.refresh().then(()=>{
        if(current(session) && !session.initialized && !window.MoraAdminSecurity.isChecking?.()) select(selected);
      });
    } else select(selected);
  }
  window.addEventListener('mora-admin-security-changed',()=>{
    if(!active || !current(active))return;
    const checking=window.MoraAdminSecurity.isChecking?.();
    if(!active.initialized){if(!checking)active.select(selected);return;}
    const unlocked=window.MoraAdminSecurity.canAccess();
    active.root.querySelectorAll('[data-admin-tab]').forEach(tab=>tab.disabled=tab.dataset.adminTab!=='security'&&!unlocked);
    active.panel.inert=!!checking && selected!=='security';
    if(!unlocked && !checking && selected!=='security') active.select('security');
  });
  window.addEventListener('mora-auth-ready',checkAccess);
  window.addEventListener('popstate',checkAccess);
  window.MoraAdminTabs={render,mount,close,checkAccess};
})();
