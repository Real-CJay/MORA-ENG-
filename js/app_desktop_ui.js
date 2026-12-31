// Mora demo 02 / Paper presentation system. No persistence or backend ownership.
(function(){
 'use strict';
 const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const num=value=>Number.isFinite(Number(value))?Math.max(0,Number(value)):0;
 const media=window.matchMedia('(min-width: 1000px)');
 const activityView={period:'Week',offset:0};
 let legacyChoice=null;
 let visibleQuestion=null;
 function legacyContext(){
  if(!media.matches||typeof state==='undefined'||state.screen!=='quiz'||state.v2Attempt)return null;
  return {question:state.questions?.[state.current],results:state.results};
 }
 function currentChoice(){const c=legacyContext();return c&&legacyChoice?.question===c.question&&legacyChoice?.results===c.results?legacyChoice:null;}
 function chooseLegacyAnswer(index){
  const c=legacyContext();if(!c)return false;
  if(state.answered||state.timerPaused||!Number.isInteger(index)||index<0||index>=(c.question?.opts?.length||0))return true;
  legacyChoice={...c,index};mountStudySurface();return true;
 }
 function commitLegacyAnswer(){
  const choice=currentChoice();if(!choice||state.answered||state.timerPaused)return false;
  if(typeof selectAnswer==='function')selectAnswer(choice.index,true);return true;
 }
 function mountStudySurface(){
  const active=typeof state!=='undefined'&&['quiz','examQuiz'].includes(state.screen);
  const question=active?(state.screen==='examQuiz'&&!state.v2Attempt?state.examPages?.[state.examCurrentPage]:state.questions?.[state.current]):null;
  if(question!==visibleQuestion){const host=document.getElementById('app');if(host)host.scrollTop=0;visibleQuestion=question;}
  if(document.querySelector('#app [data-react-player]')){
   legacyChoice=null;
   if(typeof state!=='undefined'&&['quiz','examQuiz'].includes(state.screen)&&state.answered){
    if(state.v2Attempt){
     const result=document.querySelector('#v2-question-host .mq-result');
     if(result?.classList.contains('mq-result-correct'))document.body.dataset.desktopFeedback='correct';
     else if(result?.classList.contains('mq-result-incorrect'))document.body.dataset.desktopFeedback='wrong';
     else delete document.body.dataset.desktopFeedback;
    }else{
     const q=state.questions?.[state.current];
     document.body.dataset.desktopFeedback=q&&state.selected===q.ans?'correct':'wrong';
    }
   }else delete document.body.dataset.desktopFeedback;
   window.MoraStudyUI?.syncPause?.(Boolean(typeof state!=='undefined'&&state.timerPaused));
   return;
  }
  const c=legacyContext(),card=document.querySelector('#app .q-card');
  if(!c){legacyChoice=null;delete document.body.dataset.desktopFeedback;
   if(media.matches&&typeof state!=='undefined'&&state.v2Attempt&&['quiz','examQuiz'].includes(state.screen)&&state.answered){
    const result=document.querySelector('#v2-question-host .mq-result');
    if(result?.classList.contains('mq-result-correct'))document.body.dataset.desktopFeedback='correct';
    else if(result?.classList.contains('mq-result-incorrect'))document.body.dataset.desktopFeedback='wrong';
   }return;
  }
  if(!card)return;
  const choice=currentChoice();if(!choice)legacyChoice=null;
  const explanation=card.querySelector('.explanation');
  if(explanation){let details=explanation.closest('.demo-explanation-details');
   if(!details){details=document.createElement('details');details.className='demo-explanation-details';
    const summary=document.createElement('summary');summary.textContent='Explanation';details.append(summary);explanation.before(details);details.append(explanation);
   }details.hidden=!state.answered;
  }
  let footer=card.querySelector('.demo-legacy-footer');
  if(!footer){footer=document.createElement('div');footer.className='demo-legacy-footer';
   const feedback=document.createElement('div');feedback.className='demo-answer-status';feedback.setAttribute('role','status');
   const check=document.createElement('button');check.type='button';check.className='demo-check-answer';check.textContent='Check';check.addEventListener('click',commitLegacyAnswer);
   footer.append(feedback,check);card.append(footer);
  }
  const check=footer.querySelector('.demo-check-answer');check.hidden=!!state.answered;check.disabled=!choice||!!state.timerPaused;
  for(const [index,button]of [...card.querySelectorAll('.opt-btn')].entries()){
   button.classList.toggle('demo-selected',!state.answered&&choice?.index===index);button.setAttribute('aria-pressed',String(state.answered?state.selected===index:choice?.index===index));
   button.disabled=!!state.answered||!!state.timerPaused;
  }
  const status=footer.querySelector('.demo-answer-status');status.replaceChildren();
  if(state.answered){const correct=state.selected===c.question.ans;document.body.dataset.desktopFeedback=correct?'correct':'wrong';
   const title=document.createElement('strong');title.textContent=correct?'Correct':'Not quite';
   const detail=document.createElement('span');detail.textContent='Your answer has been checked.';status.append(title,detail);
  }else delete document.body.dataset.desktopFeedback;
 }
 const art='<svg viewBox="0 0 80 80" fill="none" aria-hidden="true"><circle cx="40" cy="40" r="33" fill="#f0f2ff"/><path d="M13 54h53v9H13z" fill="#5362ed"/><path d="M19 51V25h12v26m17 0V25h12v26" fill="#9ba9ff"/><path d="M12 22h55v8H12z" fill="#3848cf"/><path d="M40 7v31m-7-8 7 9 7-9" stroke="#495af5" stroke-width="6"/></svg>';
 const mathArt='<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="33" fill="#f0f2ff"/><path d="M14 57V15h15v23l23-23h15L40 43h27v14Z" fill="#495af5"/><path d="M14 15h15v23L14 54Z" fill="#9ba9ff"/></svg>';
 function artwork(key){return /math|matrix|vector|analysis/i.test(key||'')?mathArt:art;}
 const moduleArtNames = new Map(Object.entries({
  math:'mathematics', maths:'mathematics', mathematics:'mathematics',
  cs:'computer-science', computing:'computer-science', 'computer-science':'computer-science', computerscience:'computer-science',
  fluid:'fluid-mechanics', 'fluid-mechanics':'fluid-mechanics', 'fluid-dynamics':'fluid-mechanics',
  electrical:'electrical', 'electrical-engineering':'electrical', 'electrical-fundamentals':'electrical',
  materials:'material-science', 'material-science':'material-science', 'materials-science':'material-science',
  mechanics:'mechanics', 'statics-and-dynamics':'mechanics'
 }));
 function moduleSlug(key, label) {
  const normalize = value => String(value||'').trim().toLowerCase().replace(/[\s_]+/g,'-').replace(/^sem\d+-/,'');
  return moduleArtNames.get(normalize(key)) || moduleArtNames.get(normalize(label));
 }
 function moduleArtwork(key, label) {
  const slug = moduleSlug(key,label);
  if (!slug) return artwork(key || label);
  return '<img class="mora-module-art" src="/assets/mora-design/v1/'+slug+'.webp'+(slug==='electrical'?'?v=327':'')+'" width="256" height="256" alt="" decoding="async">';
 }
 function semesterArtwork(id) {
  const match = /^sem([1-8])$/.exec(id);
  return match ? '<img class="mora-semester-art" src="/assets/mora-design/v1/semester-'+match[1]+'.webp" width="216" height="100" alt="" decoding="async">' : '';
 }
 function periodRange(period,offset=0,now=new Date()){
  const start=new Date(now.getFullYear(),now.getMonth(),now.getDate());let end;
  if(period==='Week'){start.setDate(start.getDate()-(start.getDay()+6)%7+offset*7);end=new Date(start);end.setDate(end.getDate()+7);}
  else if(period==='Month'){start.setDate(1);start.setMonth(start.getMonth()+offset);end=new Date(start);end.setMonth(end.getMonth()+1);}
  else {start.setMonth(0,1);start.setFullYear(start.getFullYear()+offset);end=new Date(start);end.setFullYear(end.getFullYear()+1);}
  return {start,end};
 }
 function aggregate(sessions,range){
  const rows=(sessions||[]).filter(r=>{const d=new Date(r.completed_at);return Number.isFinite(d.getTime())&&d>=range.start&&d<range.end});
  const result={rows,attempts:rows.length,total:0,correct:0,time:0,manual:0,manualDone:0,days:new Set(),subjects:{}};
  for(const r of rows){result.total+=num(r.total);result.correct+=num(r.score);result.time+=num(r.time_taken);result.manual+=num(r.manual_total);result.manualDone+=num(r.manual_completed);
   const d=new Date(r.completed_at);result.days.add([d.getFullYear(),d.getMonth(),d.getDate()].join('-'));
   const key=String(r.subject||'unknown');if(!Object.hasOwn(result.subjects,key))Object.defineProperty(result.subjects,key,{value:{subject:key,total:0,correct:0,attempts:0},enumerable:true});
   const subject=result.subjects[key];subject.total+=num(r.total);subject.correct+=num(r.score);subject.attempts++;
  }
  result.accuracy=result.total?Math.round(result.correct/result.total*100):null;return result;
 }
 function renderActivity(snapshot,helpers={},now=new Date()){
  const label=helpers.subjectLabel||String,clock=helpers.formatTime||(s=>Math.round(s/60)+' min');
  const range=periodRange(activityView.period,activityView.offset,now),a=aggregate(snapshot.sessions,range),week=aggregate(snapshot.sessions,periodRange('Week',0,now));
  const labels=activityView.period==='Week'?['Mon','Tue','Wed','Thu','Fri','Sat','Sun']:activityView.period==='Month'?['1–7','8–14','15–21','22–28','29–31']:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const bars=labels.map(()=>0);for(const r of a.rows){const d=new Date(r.completed_at);const i=activityView.period==='Week'?(d.getDay()+6)%7:activityView.period==='Month'?Math.floor((d.getDate()-1)/7):d.getMonth();bars[i]+=num(r.total);}
  const max=Math.max(1,...bars),end=new Date(range.end);end.setDate(end.getDate()-1);
  const dateText=range.start.toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})+' – '+end.toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'});
  const metric=(t,v)=>'<div class="demo-metric"><span>'+t+'</span><strong>'+escape(v)+'</strong></div>';
  return '<main class="demo-you"><h1>Your study activity</h1><section class="demo-summary"><div><h2>Weekly summary</h2><p>You practised on '+week.days.size+' '+(week.days.size===1?'day':'days')+' this week.</p></div><span class="demo-summary-mark">M</span></section><div class="demo-periods"><div role="group" aria-label="Activity period">'+['Week','Month','Year'].map(p=>'<button type="button" data-demo-period="'+p+'" aria-pressed="'+(activityView.period===p)+'">'+p+'</button>').join('')+'</div><div class="demo-range"><button type="button" data-demo-period-shift="-1" aria-label="Previous period">‹</button><span>'+escape(dateText)+'</span><button type="button" data-demo-period-shift="1" aria-label="Next period" '+(activityView.offset>=0?'disabled':'')+'>›</button></div></div><div class="demo-metrics">'+metric('Completed attempts',a.attempts)+metric('Automatic accuracy',a.accuracy===null?'—':a.accuracy+'%')+metric('Study time',clock(a.time))+'</div><section class="demo-chart"><h2>Questions practised</h2><p>'+a.total+' automatically graded questions</p><div class="demo-bars" role="img" aria-label="'+escape(labels.map((t,i)=>t+': '+bars[i]).join(', '))+'">'+labels.map((t,i)=>'<div><span>'+ (bars[i]||'')+'</span><i style="height:'+Math.round(bars[i]/max*110)+'px"></i><small>'+t+'</small></div>').join('')+'</div>'+(a.rows.length?'':'<p>No activity in this period.</p>')+'</section><div class="demo-manual"><span>Manual work completed</span><b>'+a.manualDone+' / '+a.manual+'</b><small>Separate from automatic scores</small></div><section class="demo-module-progress"><h2>Your module progress</h2>'+Object.values(a.subjects).map(s=>'<div class="demo-module-row"><span class="demo-art">'+artwork(s.subject)+'</span><div><strong>'+escape(label(s.subject))+'</strong><small>'+s.total+' questions · '+s.attempts+' completed attempts</small></div><span>'+(s.total?Math.round(s.correct/s.total*100)+'%':'—')+'</span><button type="button" data-demo-route="history" aria-label="Open quiz history">→</button></div>').join('')+(a.rows.length?'':'<p class="demo-muted">Completed practice will appear here.</p>')+'</section><p class="demo-muted demo-caption">Accuracy includes automatically graded work only. Manual work and reported time stay separate. Activity reflects available saved history.</p></main>';
 }
 function modulePage({key,label,description,cards}){
  return '<main class="demo-paper-page"><button type="button" class="demo-back" data-demo-back>← Back</button><div class="demo-paper-columns"><aside class="demo-module-info"><div class="demo-art">'+moduleArtwork(key,label)+'</div><h1>'+escape(label)+'</h1><p>'+escape(description)+'</p></aside><section class="demo-paper-options"><div class="demo-section-label">PAPERS & PRACTICE</div><div class="demo-mode-options">'+cards+'</div></section></div></main>';
 }
 const pathColors = {
  'computer-science':['#8b5cf6','#6330bf'], mathematics:['#db2777','#a51a57'], mechanics:['#d97706','#9a4800'],
  'fluid-mechanics':['#2563eb','#1d4ab9'], 'material-science':['#059669','#036547'], electrical:['#0284c7','#0369a1']
 };
 // Presentation colors resolve through the same aliases as the module artwork.
 const homeThemes = {
  'computer-science':['#8B5CF6','#6D28D9','#F5F3FF','#DDD6FE','#8B5CF6','#7C3AED'],
  mathematics:['#DB2777','#BE185D','#FDF2F8','#FBCFE8','#EC4899','#DB2777'],
  mechanics:['#D97706','#B45309','#FFFBEB','#FDE68A','#F59E0B','#B45309'],
  'fluid-mechanics':['#2563EB','#1D4ED8','#EFF6FF','#BFDBFE','#3B82F6','#2563EB'],
  'material-science':['#059669','#047857','#ECFDF5','#A7F3D0','#10B981','#008461'],
  electrical:['#0284C7','#0369A1','#F0F9FF','#BAE6FD','#0EA5E9','#0369A1']
 };
 function moduleTheme(key,label){return homeThemes[moduleSlug(key,label)]||['#3B5BFF','#253ECC','#EEF2FF','#C7D2FE','#3B5BFF','#3B5BFF'];}
 const moduleCodes = {
  'computer-science':'CS1033',
  'material-science':'MT1022',
  mechanics:'ME1033',
  'fluid-mechanics':'CE1023',
  mathematics:'MA1014',
  electrical:'EE1014'
 };
 function moduleCode(key,label){
  const slug=moduleSlug(key,label);
  if(slug&&moduleCodes[slug])return moduleCodes[slug];
  const raw=String(key||'').trim();
  return /^[A-Za-z]{2,4}\d{4}$/i.test(raw)?raw.toUpperCase():'';
 }
 const pathChoices = new Map();
 let lastPathConfig = null;
 let pathResize;
 let releasePathScroll;
 function papersByYear(papers){
  const years = new Map();
  for(const paper of papers){
   const matches = [...new Set(String(paper.year ?? '').match(/\b(?:19|20)\d{2}\b/g))];
   const year = matches.length === 1 ? matches[0] : 'Other papers';
   if(!years.has(year))years.set(year,[]);
   years.get(year).push(paper);
  }
  return [...years].sort(([a],[b])=>a==='Other papers'?1:b==='Other papers'?-1:Number(b)-Number(a))
   .flatMap(([,items])=>items);
 }
 function pathPlatform(completed, paper, target){
  const glyph = completed?'m-8 0 5 5 11-11':target?'M0-9a9 9 0 1 0 0 18a9 9 0 1 0 0-18ZM0-4a4 4 0 1 0 0 8a4 4 0 1 0 0-8ZM0-12v3M0 9v3M-12 0h3M9 0h3':paper?'M-7-9H3l4 4V9H-7ZM3-9v4h4M-3 1h6m-6 4h6':'M-9 6h7l2 3 2-3h7V-7H3L0-4l-3-3h-6ZM0-4V9';
  return `<span class="mora-path-footprint"><svg class="mora-path-platform" viewBox="0 0 142 100" aria-hidden="true" focusable="false">
   <ellipse class="mora-path-shadow" cx="72" cy="78" rx="59" ry="11" fill="#19191916"/>
   <ellipse class="mora-path-glow-halo" cx="71" cy="56" rx="68" ry="36"/>
   <ellipse class="mora-path-glow-ring" cx="71" cy="56" rx="63" ry="33"/>
   <g class="mora-path-body">
    <path class="mora-path-edge" d="M15 53h112v11c0 15-25 27-56 27S15 79 15 64Z"/><path class="mora-path-facet" d="M15 57 36 65l-4 16q-17-7-17-17Zm82 16 30-16v7q0 11-22 20Z"/>
    <ellipse class="mora-path-face" cx="71" cy="53" rx="56" ry="29"/><ellipse class="mora-path-rim" cx="71" cy="48" rx="47" ry="23"/>
    <ellipse class="mora-path-center" cx="71" cy="47" rx="37" ry="17"/><ellipse class="mora-path-shine" cx="71" cy="47" rx="42" ry="20" pathLength="152"/>
    <path class="mora-path-icon" d="${glyph}" transform="translate(71 47)"/>
   </g></svg></span>`;
 }
 function mixedCardHtml(){
  return `<button type="button" class="mora-mixed-card" data-study-path-start="setup" data-mixed-practice-card="">
   <div class="mora-mixed-card-inner">
    <svg class="mora-mixed-deck" viewBox="0 0 112 88" fill="none" aria-hidden="true" focusable="false">
     <g class="mora-mp-part mora-mp-left-hover"><g class="mora-mp-part mora-mp-left-breath">
      <rect x="16" y="16" width="44" height="56" rx="10" transform="rotate(-10 38 44)" fill="#FFFFFF" stroke="var(--path-accent)" stroke-opacity="0.52" stroke-width="1.6"/>
      <circle cx="34" cy="34" r="5" fill="var(--path-tint)" stroke="var(--path-accent)" stroke-width="1.4"/>
      <line x1="25" y1="48" x2="45" y2="45" stroke="#140404" stroke-opacity="0.2" stroke-width="2" stroke-linecap="round"/>
      <line x1="26" y1="54" x2="40" y2="52" stroke="#140404" stroke-opacity="0.12" stroke-width="2" stroke-linecap="round"/>
     </g></g>
     <g class="mora-mp-part mora-mp-right-hover"><g class="mora-mp-part mora-mp-right-breath">
      <rect x="52" y="16" width="44" height="56" rx="10" transform="rotate(10 74 44)" fill="#FFFFFF" stroke="var(--path-accent)" stroke-opacity="0.52" stroke-width="1.6"/>
      <polygon points="75,28 81,39 69,39" fill="var(--path-tint)" stroke="var(--path-accent)" stroke-width="1.4" stroke-linejoin="round"/>
      <line x1="65" y1="47" x2="84" y2="50" stroke="#140404" stroke-opacity="0.2" stroke-width="2" stroke-linecap="round"/>
      <line x1="68" y1="53" x2="80" y2="55" stroke="#140404" stroke-opacity="0.12" stroke-width="2" stroke-linecap="round"/>
     </g></g>
     <g class="mora-mp-part mora-mp-center-hover"><g class="mora-mp-part mora-mp-center-breath">
      <rect x="34" y="12" width="44" height="58" rx="10" fill="#FFFFFF" stroke="var(--path-accent)" stroke-width="1.8"/>
      <rect x="44" y="23" width="24" height="14" rx="5" fill="var(--path-tint)" stroke="var(--path-accent)" stroke-width="1.4"/>
      <g class="mora-mp-part mora-mp-arrow"><path d="M51 30H61M58 27L61 30L58 33" stroke="var(--path-deep)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g>
      <line x1="44" y1="47" x2="68" y2="47" stroke="#140404" stroke-opacity="0.25" stroke-width="2" stroke-linecap="round"/>
      <line x1="44" y1="54" x2="60" y2="54" stroke="#140404" stroke-opacity="0.14" stroke-width="2" stroke-linecap="round"/>
     </g></g>
    </svg>
    <div class="mora-mixed-card-copy"><h3>Mixed Practice</h3><span class="mora-mixed-card-cta"><span>Start</span><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8h9m-3.5-3.5L12.5 8 9 11.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>
   </div></button>`;
 }
 function orderPapers(papers){
  const hasExplicit = papers.some(p => Number.isInteger(p?.sortOrder));
  if (hasExplicit) {
    const distinct = new Set(papers.map(p => Number.isInteger(p?.sortOrder) ? p.sortOrder : Number.MAX_SAFE_INTEGER));
    if (distinct.size > 1) {
      const byOrder = new Map();
      for (const p of papers) {
        const key = Number.isInteger(p?.sortOrder) ? p.sortOrder : Number.MAX_SAFE_INTEGER;
        if (!byOrder.has(key)) byOrder.set(key, []);
        byOrder.get(key).push(p);
      }
      return [...byOrder.entries()].sort(([a],[b]) => a - b).flatMap(([,items]) => papersByYear(items));
    }
  }
  return papersByYear(papers);
 }
 function modulePath({key,placement,label,description,mastery=[],papers=[],targetPapers=[],notice='',mixed=null,archiveActions=''}){
  const slug = moduleSlug(key,label);
  const [accent,deep] = Object.hasOwn(pathColors,slug) ? pathColors[slug] : ['#3b5bff','#253ecc'];
  const orderedPapers = orderPapers(papers);
  const orderedTargets = orderPapers(targetPapers);
  const hasMixedPractice = Boolean(mixed);
  const toNode = item => {
   const count = num(item.count);
   const detail = item.detail || `${count} ${count===1?'question':'questions'}`;
   return { key:String(item.key), label:String(item.label||''), count, detail, completed:Boolean(item.completed), actionsHtml:String(item.actions||'') };
  };
  const masteryItems = mastery.map(item=>toNode(item));
  const archiveItems = orderedPapers.map(item=>toNode(item));
  const targetArchiveItems = orderedTargets.map(item=>toNode(item));
  const placementKey = String(placement||key||'');
  const artworkHtml = moduleArtwork(key,label);
  const totalPapersCount = papers.length + targetPapers.length;
  lastPathConfig = { moduleKey:String(key||''), placementKey, label:String(label||''), description:String(description||''),
   artworkHtml, accent, deep, topicsCount:mastery.length, papersCount:totalPapersCount, noticeHtml:String(notice||''),
   masteryItems, archiveItems, targetArchiveItems, hasMixedPractice, mixedCardHtml:hasMixedPractice?mixedCardHtml():'', archiveActionsHtml:String(archiveActions||'') };
  const pane = (items,mode,secondary,emptyTitle,emptyBody,emptyCta,emptyJump) => {
   const actions = [];
   const path = items.length ? `<div class="mora-path-track">${items.length>1?'<svg class="mora-path-connector" aria-hidden="true"><path/></svg>':''}<ol>${items.map((item,id)=>{
     const count = num(item.count);
     actions.push(`<div data-path-actions="${id}" hidden>${item.actions}</div>`);
     const detail = item.detail || `${count} ${count===1?'question':'questions'}`;
     return `<li data-path-bend="${id%4}"><button type="button" class="mora-path-node" data-path-node="${id}" data-path-key="${escape(item.key)}" data-path-title="${escape(item.label)}" data-path-detail="${escape(detail)}" aria-controls="path-dock-${mode}" aria-pressed="false">${pathPlatform(item.completed,mode==='archives',mode==='targetArchives')}<span><strong>${escape(item.label)}</strong><small>${escape(detail)}</small>${item.completed?'<small class="mora-path-completed">✓ Completed</small>':''}</span></button></li>`;
    }).join('')}</ol></div>` : `<div class="mora-path-empty mora-path-empty-mastery"><h3>${escape(emptyTitle)}</h3><p>${escape(emptyBody)}</p>${emptyCta?`<button type="button" class="mora-path-empty-cta" style="color:${accent}" data-path-jump="${emptyJump}"><span>${escape(emptyCta)}</span><span class="mora-path-empty-arrow" aria-hidden="true">→</span></button>`:''}</div>`;
   const dock = items.length ? `<section class="mora-path-dock" id="path-dock-${mode}" aria-label="Selected study item" ${mode==='mastery'?'hidden':''}><div aria-live="polite"><h3 data-path-title></h3><p data-path-count></p></div>${actions.join('')}</section>` : '';
   return `<div data-path-pane="${mode}" hidden>${path}${secondary?`<div class="mora-path-secondary">${secondary}</div>`:''}${dock&&mode==='mastery'?`<div class="mora-path-dock-slot">${dock}</div>`:dock}</div>`;
  };
  const metric = (caption,value,icon) => `<div><dt>${caption}</dt><dd><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icon}"/></svg>${value}</dd></div>`;
  const stats = metric('Topics',mastery.length,'M3 5h5a4 4 0 0 1 4 3 4 4 0 0 1 4-3h5v13h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3zM12 8v12')+
   metric('Complete papers',totalPapersCount,'M6 3h8l4 4v14H6zM14 3v5h4m-9 4h6m-6 4h6');
  return `<main class="mora-module-path" data-module-path="${escape(placement||key)}" style="--path-accent:${accent};--path-deep:${deep}">
    <div class="mora-path-layout"><div class="mora-path-summary"><button type="button" class="demo-back mora-path-back" data-demo-back aria-label="Back">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>
    </button><aside class="mora-path-info"><div>${moduleArtwork(key,label)}</div><h1>${escape(label)}</h1><p>${escape(description)}</p><dl>${stats}</dl></aside>${hasMixedPractice?mixedCardHtml():''}</div>
      <section class="mora-path-study" aria-label="Learning Path">
        <div class="mora-path-toolbar"><div class="mora-path-modes mora-path-modes--morph" role="group" aria-label="Study mode">
          <button type="button" class="mora-path-mode-left" data-path-mode="mastery" aria-pressed="false">Topic Mastery</button>
          <div class="mora-path-mode-right">
            <button type="button" class="mora-path-mode-collapsed" data-path-mode="archives" aria-pressed="false">Exam Archives</button>
            <div class="mora-path-mode-split is-hidden" aria-hidden="true">
              <span aria-hidden="true" class="mora-path-mode-glide"></span>
              <button type="button" class="mora-path-mode-sub" data-archive-sub="past" aria-pressed="false" tabindex="-1">Past Papers</button>
              <button type="button" class="mora-path-mode-sub" data-archive-sub="target" aria-pressed="false" tabindex="-1">Target Papers</button>
            </div>
          </div>
        </div></div>
        ${notice}${pane(mastery,'mastery','','No topic practice is available yet.','Past papers for '+(label||'this module')+' are ready to practise now while topic sets are being prepared.','Go to Exam Archives','archives')}
        ${pane(orderedPapers,'archives',archiveActions,'No past papers are available yet.','Complete past papers for '+(label||'this module')+' will appear here once published.',orderedTargets.length?'Go to Target Papers':'','targetArchives')}
        ${pane(orderedTargets,'targetArchives','','No target papers are available yet.','Curated target papers for '+(label||'this module')+' are being prepared. Past papers are ready to practise now.',orderedPapers.length?'Go to Past Papers':'','archives')}
      </section>
    </div></main>`;
 }
  function mountModulePath(app){
  pathResize?.disconnect();
  releasePathScroll?.();
  releasePathScroll=undefined;
  const page = app?.querySelector('[data-module-path]');
  if(page&&window.MoraStudyUI?.mountStudyPath&&lastPathConfig&&lastPathConfig.placementKey===page.dataset.modulePath){
   const infoArt=page.querySelector('.mora-path-info > div')?.innerHTML;
   const memory = pathChoices.get(lastPathConfig.placementKey) || {};
   pathChoices.set(lastPathConfig.placementKey,memory);
   window.MoraStudyUI.mountStudyPath(app,{...lastPathConfig,artworkHtml:infoArt||lastPathConfig.artworkHtml,memory,
    onMemoryChange:next=>pathChoices.set(lastPathConfig.placementKey,next)});
   window.MoraPathMascot?.mount(app.querySelector('[data-module-path]'));
   return;
  }
  window.MoraPathMascot?.mount(page);
  if(!page)return;
  const panes = [...page.querySelectorAll('[data-path-pane]')];
  const modes = [...page.querySelectorAll('[data-path-mode]')];
  const layout = page.querySelector('.mora-path-layout');
  const toolbar = page.querySelector('.mora-path-toolbar');
  const nav = document.querySelector('.nav-bar');
  let scrollFrame, dockScrollY, programmaticScrollUntil = 0, restoringFocus = false, dockMotion, scrollAnimFrame = null, pointerSelecting = false;
  const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function cancelPathScroll(){
   if(scrollAnimFrame!==null&&typeof window.cancelAnimationFrame==='function')window.cancelAnimationFrame(scrollAnimFrame);
   scrollAnimFrame=null;
  }
  function jumpScrollTo(y){
   try{window.scrollTo({top:y,left:window.scrollX,behavior:'instant'});}
   catch{window.scrollTo(window.scrollX,y);}
  }
  function animatePathScrollTo(targetY, immediate, easing = 'out'){
   const maxScroll=Math.max(0,(document.documentElement?.scrollHeight||0)-window.innerHeight);
   const clamped=Math.max(0,Math.min(maxScroll,targetY));
   const startY=window.scrollY;
   const distance=clamped-startY;
   if(Math.abs(distance)<1)return;
   cancelPathScroll();
   if(immediate||typeof window.requestAnimationFrame!=='function'){
    programmaticScrollUntil=Date.now()+120;
    jumpScrollTo(clamped);
    if(dockScrollY!==undefined)dockScrollY=window.scrollY;
    return;
   }
   const duration=easing==='inOut'
    ? Math.min(820,Math.max(420,320+Math.abs(distance)*0.42))
    : Math.min(620,Math.max(340,240+Math.abs(distance)*0.45));
   const startTime=typeof performance!=='undefined'?performance.now():Date.now();
   const easeOutCubic=t=>1-Math.pow(1-t,3);
   const easeInOutCubic=t=>t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
   const curve=easing==='inOut'?easeInOutCubic:easeOutCubic;
   const step=now=>{
    const elapsed=now-startTime;
    const progress=Math.min(1,elapsed/duration);
    const nextY=startY+distance*curve(progress);
    programmaticScrollUntil=Date.now()+180;
    jumpScrollTo(nextY);
    if(dockScrollY!==undefined)dockScrollY=window.scrollY;
    if(progress<1){
     scrollAnimFrame=window.requestAnimationFrame(step);
    }else{
     scrollAnimFrame=null;
     programmaticScrollUntil=Date.now()+140;
     if(dockScrollY!==undefined)dockScrollY=window.scrollY;
    }
   };
   programmaticScrollUntil=Date.now()+duration+120;
   scrollAnimFrame=window.requestAnimationFrame(step);
  }
  const onUserScrollKey=event=>{
   if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key)&&!event.target?.closest?.('.mora-select,[role=listbox]'))cancelPathScroll();
  };
  for(const node of page.querySelectorAll('[data-path-node]:not([data-react-platform])')){
   node.addEventListener('pointerenter',event=>{if(event.pointerType!=='touch')node.dataset.pathHover='';});
   node.addEventListener('pointerleave',()=>{delete node.dataset.pathHover;});
   node.addEventListener('pointercancel',()=>{delete node.dataset.pathHover;});
  }
  let pinScrollY=Infinity, wasScrolled=page.hasAttribute('data-path-scrolled');
  function syncScrolled(){
   const nextScrolled=window.scrollY>=pinScrollY;
   if(nextScrolled!==wasScrolled){wasScrolled=nextScrolled;page.toggleAttribute('data-path-scrolled',nextScrolled);}
  }
  function updatePins(){
   const top = Math.max(0, Math.ceil(nav?.getBoundingClientRect().bottom || 0))+(window.innerWidth>660?44:8);
   page.style.setProperty('--path-pin',`${top}px`);
   pinScrollY=layout.getBoundingClientRect().top+window.scrollY-top;
   syncScrolled();
  }
  const onScroll = () => {
   if(scrollFrame!==undefined)return;
   scrollFrame=window.requestAnimationFrame(()=>{
    scrollFrame=undefined;
    syncScrolled();
    if(scrollAnimFrame!==null||Date.now()<programmaticScrollUntil){
     if(dockScrollY!==undefined)dockScrollY=window.scrollY;
     return;
    }
    if(dockScrollY!==undefined&&Math.abs(window.scrollY-dockScrollY)>64)closeDock();
   });
  };
  const onUserPointerScroll=()=>{cancelPathScroll();};
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',updatePins,{passive:true});
  window.addEventListener('wheel',onUserPointerScroll,{passive:true});
  window.addEventListener('touchstart',onUserPointerScroll,{passive:true});
  window.addEventListener('keydown',onUserScrollKey,{passive:true});
  releasePathScroll=()=>{
   cancelPathScroll();
   window.removeEventListener('scroll',onScroll);
   window.removeEventListener('resize',updatePins);
   window.removeEventListener('wheel',onUserPointerScroll);
   window.removeEventListener('touchstart',onUserPointerScroll);
   window.removeEventListener('keydown',onUserScrollKey);
   if(scrollFrame!==undefined)window.cancelAnimationFrame(scrollFrame);
  };
  const memory = pathChoices.get(page.dataset.modulePath) || {};
  pathChoices.set(page.dataset.modulePath,memory);
  const tabScroll = Object.create(null);
  let pane;
  function closeDock(){
   dockScrollY=undefined;
   if(pane?.dataset.pathPane!=='mastery')return;
   const dock=pane.querySelector('.mora-path-dock');
   if(!dock||dock.hidden)return;
   const selected=pane.querySelector('[data-path-node][aria-pressed=true]');
   if(dock.contains(document.activeElement)){
    restoringFocus=true;
    selected?.focus({preventScroll:true});
    restoringFocus=false;
   }
   dockMotion?.cancel();
   if(!reduced()&&typeof dock.animate==='function'){
    dockMotion=dock.animate([{opacity:getComputedStyle(dock).opacity,transform:'none'},{opacity:0,transform:'translateY(8px)'}],{duration:200,easing:'ease-out',fill:'forwards'});
    const motion=dockMotion;motion.finished.then(()=>{if(dockMotion===motion){dock.hidden=true;motion.cancel();dockMotion=null;}}).catch(()=>{});
   }else dock.hidden=true;
  }
  function draw(){
   if(!page.isConnected)return;
   for(const track of pane.querySelectorAll('.mora-path-track:has(svg.mora-path-connector)')){
    const frame = track.getBoundingClientRect();
    const points = [...track.querySelectorAll('.mora-path-footprint')].map(el=>{
     const box = el.getBoundingClientRect();return [box.left+box.width/2-frame.left,box.top+box.height*.55-frame.top];
    });
    if(points.length<2)continue;
    track.querySelector('.mora-path-connector path').setAttribute('d',`M ${points[0].join(' ')} ${points.slice(1).map(([x,y],i)=>{
     const [px,py]=points[i],mid=(y+py)/2;return `C ${px} ${mid}, ${x} ${mid}, ${x} ${y}`;
    }).join(' ')}`);
   }
  }
  function centerNode(target, expectDockOpen){
   if(!target||!toolbar)return;
   const dock=pane?.querySelector('.mora-path-dock');
   const openDock=dock&&!dock.hidden?dock:null;
   const rect=target.getBoundingClientRect();
   const top=toolbar.getBoundingClientRect().bottom+16;
   const dockHeight=openDock?openDock.getBoundingClientRect().height:(expectDockOpen?168:0);
   const bottomLimit=window.innerHeight-(dockHeight?dockHeight+24:16);
   const anchorY=top+(bottomLimit-top)*0.44;
   const delta=(rect.top+rect.height*0.5)-anchorY;
   if(Math.abs(delta)<=6)return;
   animatePathScrollTo(window.scrollY+delta,reduced());
  }
  function select(button,keyboard=false,silent=false){
   if(!button){page.dispatchEvent(new window.CustomEvent('mora-path-selection',{detail:{button:null}}));return;}
   memory[pane.dataset.pathPane]=button.dataset.pathKey;
   for(const item of pane.querySelectorAll('[data-path-node]'))item.setAttribute('aria-pressed',String(item===button));
   const dock=pane.querySelector('.mora-path-dock');
   dock.querySelector('[data-path-title]').textContent=button.dataset.pathTitle;
   dock.querySelector('[data-path-count]').textContent=button.dataset.pathDetail;
   for(const item of pane.querySelectorAll('[data-path-actions]'))item.hidden=item.dataset.pathActions!==button.dataset.pathNode;
   if(pane.dataset.pathPane==='mastery'){
    dockMotion?.cancel();dockMotion=null;
    const entering=dock.hidden;
    dock.hidden=silent;
    if(!silent&&entering&&!reduced()&&typeof dock.animate==='function')dock.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'});
    dockScrollY=window.scrollY;
    programmaticScrollUntil=Math.max(programmaticScrollUntil,Date.now()+300);
    if(keyboard)dock.querySelector('[data-path-actions]:not([hidden]) button')?.focus({preventScroll:true});
   }
   page.dispatchEvent(new window.CustomEvent('mora-path-selection',{detail:{button}}));
   if(!silent&&typeof window.requestAnimationFrame==='function')window.requestAnimationFrame(()=>centerNode(button,true));
  }
  const modesWrap = page.querySelector('.mora-path-modes--morph');
  const rightSlot = page.querySelector('.mora-path-mode-right');
  const collapsedArchiveBtn = page.querySelector('.mora-path-mode-collapsed');
  const splitArchiveWrap = page.querySelector('.mora-path-mode-split');
  const glidePill = page.querySelector('.mora-path-mode-glide');
  const subBtns = [...page.querySelectorAll('[data-archive-sub]')];
  function switchMode(targetPane, isInitial = false){
   const nextPane = ['mastery','archives','targetArchives'].includes(targetPane) ? targetPane : 'mastery';
   const topMode = nextPane === 'mastery' ? 'mastery' : 'archives';
   const subMode = nextPane === 'targetArchives' ? 'target' : (nextPane === 'archives' ? 'past' : (memory.archiveSub || 'past'));
   const old=pane, oldMode=old?.dataset.pathPane, box=old?.getBoundingClientRect(), frame=page.getBoundingClientRect();
   const switching = !isInitial && Boolean(old && oldMode && oldMode !== nextPane);
   let targetScrollY = 0;
   if(switching){
    tabScroll[oldMode]=window.scrollY;
    targetScrollY=Object.hasOwn(tabScroll,nextPane)?tabScroll[nextPane]:0;
   }
   page.querySelectorAll('[data-path-ghost]').forEach(el=>el.remove());
   const ghost=old&&old.cloneNode(true);
   closeDock();
   memory.mode=topMode;
   memory.archiveSub=subMode;
   page.dataset.pathModeView=topMode;
   page.dataset.archiveSubView=subMode;
   for(const candidate of panes)candidate.hidden=candidate.dataset.pathPane!==nextPane;
   pane=panes.find(candidate=>!candidate.hidden)||panes[0];
   if(old&&old!==pane&&ghost&&!reduced()&&typeof ghost.animate==='function'){
    ghost.dataset.pathGhost='';ghost.inert=true;ghost.setAttribute('aria-hidden','true');
    ghost.querySelectorAll('*').forEach(el=>{for(const attr of [...el.attributes])if(attr.name.startsWith('data-path-')||attr.name==='id')el.removeAttribute(attr.name);});
    Object.assign(ghost.style,{position:'absolute',top:box.top-frame.top+'px',left:box.left-frame.left+'px',width:box.width+'px',pointerEvents:'none',zIndex:'1'});page.append(ghost);
    ghost.animate([{opacity:1},{opacity:0}],{duration:200,easing:'ease-out'}).finished.catch(()=>{}).then(()=>ghost.remove());
    pane.animate([{opacity:0},{opacity:1}],{duration:260,easing:'ease-out'});
   }
   modesWrap?.classList.toggle('is-archives', topMode==='archives');
   rightSlot?.classList.toggle('is-expanded', topMode==='archives');
   collapsedArchiveBtn?.classList.toggle('is-hidden', topMode==='archives');
   collapsedArchiveBtn?.setAttribute('aria-hidden', String(topMode==='archives'));
   if(collapsedArchiveBtn)collapsedArchiveBtn.tabIndex=topMode==='archives'?-1:0;
   splitArchiveWrap?.classList.toggle('is-hidden', topMode!=='archives');
   splitArchiveWrap?.setAttribute('aria-hidden', String(topMode!=='archives'));
   glidePill?.classList.toggle('is-target', subMode==='target');
   for(const button of modes)button.setAttribute('aria-pressed',String(button.dataset.pathMode===topMode));
   for(const sub of subBtns){
    sub.setAttribute('aria-pressed', String(topMode==='archives'&&sub.dataset.archiveSub===subMode));
    sub.tabIndex=topMode==='archives'?0:-1;
   }
   {
    const nodes=[...pane.querySelectorAll('[data-path-node]')];
    const firstVisitSwitch = switching && !Object.hasOwn(tabScroll,nextPane);
    select((!firstVisitSwitch && nodes.find(button=>button.dataset.pathKey===memory[nextPane]))||nodes[0],false,nextPane==='mastery');
   }
   updatePins();
   draw();
   if(switching){
    const runScroll=()=>animatePathScrollTo(targetScrollY,reduced(),'inOut');
    if(typeof window.requestAnimationFrame==='function')window.requestAnimationFrame(runScroll);
    else runScroll();
   }
  }
  for(const jump of page.querySelectorAll('[data-path-jump]')){
   jump.addEventListener('click',()=>switchMode(jump.dataset.pathJump||'archives'));
  }
  const initialTop = memory.mode||(panes[0].querySelector('[data-path-node]')||(!panes[1].querySelector('[data-path-node]')&&!panes[2]?.querySelector('[data-path-node]'))?'mastery':'archives');
  const initialPane = initialTop==='mastery'?'mastery':(memory.archiveSub==='target'?'targetArchives':'archives');
  switchMode(initialPane,true);
  if(typeof ResizeObserver==='function'){
   pathResize=new ResizeObserver(()=>{updatePins();draw();});
   pathResize.observe(page);
   pathResize.observe(toolbar);
   if(nav)pathResize.observe(nav);
  }
  page.addEventListener('pointerdown',event=>{
   pointerSelecting=Boolean(event.target?.closest?.('[data-path-node]'));
  },true);
  page.addEventListener('click',event=>{
   pointerSelecting=false;
   const sub=event.target.closest('[data-archive-sub]');
   const mode=event.target.closest('[data-path-mode]');
   const item=event.target.closest('[data-path-node]');
   if(sub)switchMode(sub.dataset.archiveSub==='target'?'targetArchives':'archives');
   else if(mode)switchMode(mode.dataset.pathMode==='archives'?(memory.archiveSub==='target'?'targetArchives':'archives'):'mastery');
   else if(item)select(item,event.detail===0);
  });
  page.addEventListener('keydown',event=>{
   pointerSelecting=false;
   if(event.key==='Escape')closeDock();
  });
  page.addEventListener('focusin',event=>{
   if(restoringFocus||pointerSelecting||!pane.contains(event.target)||event.target.closest('.mora-path-dock'))return;
   if(event.target.matches?.('[data-path-node]')&&!(typeof event.target.matches==='function'&&event.target.matches(':focus-visible')))return;
   const dock=pane.querySelector('.mora-path-dock:not([hidden])');
   const target=event.target.getBoundingClientRect();
   const top=toolbar.getBoundingClientRect().bottom+16;
   const below=target.bottom+16-(dock?.getBoundingClientRect().top??window.innerHeight);
   let delta=0;
   if(target.top<top)delta=target.top-top;
   else if(below>0)delta=below;
   if(Math.abs(delta)>2)animatePathScrollTo(window.scrollY+delta,reduced());
  });
 }
 function paperPage({key,label,cards}){
  return '<main class="demo-paper-page"><button type="button" class="demo-back" data-demo-route="subjectHome">← Back to module</button><div class="demo-paper-columns"><aside class="demo-module-info"><span class="demo-art">'+moduleArtwork(key,label)+'</span><h1>'+escape(label)+'</h1><p>Full past papers. Choose a paper to practise, review or save offline.</p></aside><section class="demo-paper-options"><div class="demo-section-label">PAST PAPERS</div><div class="demo-paper-cards">'+cards+'</div><button type="button" class="demo-primary" onclick="startAllPapers()">Start all papers →</button></section></div></main>';
 }
 function mountPageBack(screen){
  if(!media.matches||!['home','targetHome','viewAll','subjectHome','pastpaperHome','curriculumModules','allDone'].includes(screen))return;
  const host=document.getElementById('app'),original=document.querySelector('#nav-back button');
  if(!host||!original||host.querySelector('.demo-back'))return;
  const button=document.createElement('button');button.type='button';button.className='demo-back demo-page-back';button.textContent=original.textContent;
  button.addEventListener('click',()=>document.querySelector('#nav-back button')?.click());host.prepend(button);
 }
 function mountFigures(root){
  if(!root)return;
  for(const figure of root.querySelectorAll('.mq-image-block')){
   if(figure.closest('.mq-option'))continue;
   const img=figure.querySelector('img.mq-image');
   if(img&&!img.dataset.moraZoomBound&&!img.dataset.moraLightboxBound){
    img.dataset.moraZoomBound='1';
    if(!img.title)img.title='Click to enlarge';
    img.addEventListener('click',()=>{if(typeof openImgViewer==='function')openImgViewer(img.currentSrc||img.src,img.alt||'Figure','');});
   }
   if(!media.matches&&!figure.closest('.mora-question-layout,.mora-exam-shared-ref'))continue;
   if(!img||figure.querySelector('[data-demo-enlarge]'))continue;
   const button=document.createElement('button');button.type='button';button.className='demo-enlarge-figure';button.dataset.demoEnlarge='';button.textContent='Enlarge figure ↗';
   button.addEventListener('click',()=>{if(typeof openImgViewer==='function')openImgViewer(img.currentSrc||img.src,img.alt,'')});figure.append(button);
  }
 }
 const chevronSvg='<svg class="mora-select-chevron" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5.5 7.5 10 12l4.5-4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 const checkSvg='<svg class="mora-select-check" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.5 10.5 8.2 14.2 15.5 6.8" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 const nativeSelectDescriptor=typeof window.HTMLSelectElement==='function'?Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype,'value'):null;
 const enhancedSelects=new WeakMap();
 let openSelectMenu=null, selectMenuCounter=0, typeAheadQuery='', typeAheadTimer=0;
 function isEnhanceableSelect(select){
  if(!select||select.tagName!=='SELECT')return false;
  if(select.multiple||Number(select.getAttribute('size'))>1)return false;
  if(select.classList?.contains('mora-raw-select')||select.dataset?.moraSelectSkip==='true')return false;
  return true;
 }
 function closeOpenSelectMenu(restoreFocus){
  if(!openSelectMenu)return;
  const {menu,trigger,wrapper,onDocPointer,onDocKey,onViewportChange}=openSelectMenu;
  openSelectMenu=null;
  document.removeEventListener('pointerdown',onDocPointer,true);
  document.removeEventListener('keydown',onDocKey,true);
  window.removeEventListener('resize',onViewportChange);
  window.removeEventListener('scroll',onViewportChange,true);
  trigger.setAttribute('aria-expanded','false');
  trigger.removeAttribute('aria-activedescendant');
  wrapper.classList.remove('is-open');
  menu.remove();
  if(restoreFocus&&trigger.isConnected)trigger.focus({preventScroll:true});
 }
 function setNativeSelectValue(select,value){
  if(nativeSelectDescriptor?.set)nativeSelectDescriptor.set.call(select,value);
  else select.value=value;
 }
 function selectOptionLabel(select){
  const opt=select.selectedOptions?.[0]||select.options?.[select.selectedIndex]||select.options?.[0];
  return opt?String(opt.textContent||'').trim():'Select';
 }
 function positionFloatingMenu(trigger,menu){
  const rect=trigger.getBoundingClientRect();
  const margin=8;
  const viewH=window.innerHeight||720;
  const viewW=window.innerWidth||1200;
  const spaceBelow=Math.max(0,viewH-rect.bottom-margin-6);
  const spaceAbove=Math.max(0,rect.top-margin-6);
  const minW=Math.max(rect.width,Math.min(220,viewW-margin*2));
  menu.style.minWidth=`${Math.round(minW)}px`;
  menu.style.maxWidth=`${Math.max(160,viewW-margin*2)}px`;
  menu.style.maxHeight='260px';
  const naturalH=menu.scrollHeight||180;
  const flipUp=spaceBelow<Math.min(naturalH+8,220)&&spaceAbove>spaceBelow;
  const maxAllowed=Math.max(110,Math.min(260,(flipUp?spaceAbove:spaceBelow)-4));
  menu.style.maxHeight=`${Math.round(maxAllowed)}px`;
  menu.dataset.placement=flipUp?'top':'bottom';
  if(flipUp){
   menu.style.top='auto';
   menu.style.bottom=`${Math.round(viewH-rect.top+6)}px`;
  }else{
   menu.style.bottom='auto';
   menu.style.top=`${Math.round(rect.bottom+6)}px`;
  }
  const measuredW=Math.max(minW,Math.min(menu.offsetWidth||minW,viewW-margin*2));
  const left=Math.max(margin,Math.min(rect.left,viewW-measuredW-margin));
  menu.style.left=`${Math.round(left)}px`;
 }
 function buildSelectItems(select){
  const items=[];
  for(const child of select.children){
   if(child.tagName==='OPTGROUP'){
    const label=String(child.getAttribute('label')||'').trim();
    if(label)items.push({kind:'group',label});
    for(const opt of child.children){
     if(opt.tagName==='OPTION'&&!opt.hidden)items.push({kind:'option',option:opt,disabled:Boolean(child.disabled||opt.disabled)});
    }
   }else if(child.tagName==='OPTION'&&!child.hidden){
    items.push({kind:'option',option:child,disabled:Boolean(child.disabled)});
   }
  }
  return items;
 }
 function openSelectMenuFor(state){
  const {select,wrapper,trigger}=state;
  if(select.disabled||!select.isConnected)return;
  if(openSelectMenu?.select===select){closeOpenSelectMenu(false);return;}
  closeOpenSelectMenu(false);
  const items=buildSelectItems(select);
  if(!items.some(item=>item.kind==='option'))return;
  const menu=document.createElement('ul');
  menu.className='mora-select-menu';
  menu.id=`mora-select-menu-${++selectMenuCounter}`;
  menu.setAttribute('role','listbox');
  const labelText=select.getAttribute('aria-label')||wrapper.closest('label')?.textContent?.trim();
  if(labelText)menu.setAttribute('aria-label',labelText.slice(0,80));
  trigger.setAttribute('aria-controls',menu.id);
  const optionButtons=[];
  const optionItems=[];
  let highlighted=-1;
  const syncHighlight=nextIndex=>{
   if(nextIndex<0||nextIndex>=optionButtons.length)return;
   highlighted=nextIndex;
   optionButtons.forEach((btn,idx)=>{
    const active=idx===highlighted;
    btn.classList.toggle('is-highlighted',active);
    if(active){
     trigger.setAttribute('aria-activedescendant',btn.id);
     if(btn.offsetTop<menu.scrollTop)menu.scrollTop=Math.max(0,btn.offsetTop-6);
     else if(btn.offsetTop+btn.offsetHeight>menu.scrollTop+menu.clientHeight)menu.scrollTop=btn.offsetTop+btn.offsetHeight-menu.clientHeight+6;
    }
   });
  };
  const commitOption=idx=>{
   const target=optionItems[idx];
   if(!target||target.disabled)return;
   const nextVal=target.option.value;
   const changed=select.value!==nextVal;
   setNativeSelectValue(select,nextVal);
   state.sync();
   closeOpenSelectMenu(true);
   if(changed){
    select.dispatchEvent(new window.Event('input',{bubbles:true}));
    select.dispatchEvent(new window.Event('change',{bubbles:true}));
   }
  };
  items.forEach(item=>{
   if(item.kind==='group'){
    const group=document.createElement('li');
    group.setAttribute('role','presentation');
    group.className='mora-select-group';
    group.textContent=item.label;
    menu.append(group);
    return;
   }
   const idx=optionButtons.length;
   const selected=item.option.value===select.value&&select.selectedIndex!==-1;
   const li=document.createElement('li');
   li.setAttribute('role','none');
   const btn=document.createElement('button');
   btn.type='button';
   btn.id=`${menu.id}-opt-${idx}`;
   btn.className='mora-select-option';
   btn.setAttribute('role','option');
   btn.setAttribute('aria-selected',String(selected));
   btn.tabIndex=-1;
   btn.disabled=item.disabled;
   const text=document.createElement('span');
   text.className='mora-select-option-label';
   text.textContent=String(item.option.textContent||'').trim()||item.option.value;
   btn.append(text);
   if(selected){
    btn.insertAdjacentHTML('beforeend',checkSvg);
    highlighted=idx;
   }
   btn.addEventListener('pointerenter',()=>{if(!item.disabled)syncHighlight(idx);});
   btn.addEventListener('click',event=>{
    event.preventDefault();
    event.stopPropagation();
    commitOption(idx);
   });
   li.append(btn);
   menu.append(li);
   optionButtons.push(btn);
   optionItems.push(item);
  });
  const layerHost=select.closest('dialog')||document.body;
  layerHost.append(menu);
  wrapper.classList.add('is-open');
  trigger.setAttribute('aria-expanded','true');
  positionFloatingMenu(trigger,menu);
  if(highlighted<0)highlighted=optionItems.findIndex(item=>!item.disabled);
  if(highlighted>=0)syncHighlight(highlighted);
  const moveHighlight=step=>{
   const enabled=optionItems.map((item,idx)=>!item.disabled?idx:-1).filter(idx=>idx>=0);
   if(!enabled.length)return;
   if(step==='first'){syncHighlight(enabled[0]);return;}
   if(step==='last'){syncHighlight(enabled[enabled.length-1]);return;}
   const pos=enabled.indexOf(highlighted);
   const next=pos===-1?(step>0?enabled[0]:enabled[enabled.length-1]):enabled[(pos+step+enabled.length)%enabled.length];
   syncHighlight(next);
  };
  const onDocPointer=event=>{
   const target=event.target;
   if(menu.contains(target)||wrapper.contains(target))return;
   closeOpenSelectMenu(false);
  };
  const onViewportChange=event=>{
   if(event?.target&&menu.contains(event.target))return;
   if(!select.isConnected){closeOpenSelectMenu(false);return;}
   const r=trigger.getBoundingClientRect();
   if(r.bottom<=0||r.top>=(window.innerHeight||720))closeOpenSelectMenu(false);
   else positionFloatingMenu(trigger,menu);
  };
  const onDocKey=event=>{
   if(!select.isConnected){closeOpenSelectMenu(false);return;}
   if(event.key==='Escape'){event.preventDefault();event.stopPropagation();closeOpenSelectMenu(true);return;}
   if(event.key==='Tab'){closeOpenSelectMenu(false);return;}
   if(event.key==='ArrowDown'){event.preventDefault();moveHighlight(1);return;}
   if(event.key==='ArrowUp'){event.preventDefault();moveHighlight(-1);return;}
   if(event.key==='Home'){event.preventDefault();moveHighlight('first');return;}
   if(event.key==='End'){event.preventDefault();moveHighlight('last');return;}
   if(event.key==='Enter'||event.key===' '){
    if(document.activeElement===trigger||menu.contains(document.activeElement)){
     event.preventDefault();
     if(highlighted>=0)commitOption(highlighted);
    }
    return;
   }
   if(event.key.length===1&&!event.ctrlKey&&!event.metaKey&&!event.altKey){
    window.clearTimeout(typeAheadTimer);
    typeAheadQuery=(typeAheadQuery+event.key.toLowerCase()).slice(0,24);
    typeAheadTimer=window.setTimeout(()=>{typeAheadQuery='';},600);
    const match=optionItems.findIndex((item,idx)=>!item.disabled&&optionButtons[idx]?.textContent?.trim().toLowerCase().startsWith(typeAheadQuery));
    if(match>=0)syncHighlight(match);
   }
  };
  document.addEventListener('pointerdown',onDocPointer,true);
  document.addEventListener('keydown',onDocKey,true);
  window.addEventListener('resize',onViewportChange);
  window.addEventListener('scroll',onViewportChange,true);
  openSelectMenu={select,menu,trigger,wrapper,moveHighlight,commitOption,onDocPointer,onDocKey,onViewportChange};
 }
 function enhanceSelect(select){
  if(!isEnhanceableSelect(select))return null;
  const existing=enhancedSelects.get(select);
  if(existing){existing.sync();return existing.wrapper;}
  if(select.nextElementSibling?.dataset?.moraSelectOwner==='1')return select.nextElementSibling;
  select.dataset.moraSelectEnhanced='1';
  select.classList.add('mora-select-native');
  select.tabIndex=-1;
  select.setAttribute('aria-hidden','true');
  const wrapper=document.createElement('div');
  wrapper.className='mora-select';
  wrapper.dataset.moraSelectOwner='1';
  if(select.id==='chatIntent'||select.classList.contains('v2-flag-jump'))wrapper.classList.add('mora-select--compact');
  const trigger=document.createElement('button');
  trigger.type='button';
  trigger.className='mora-select-trigger';
  trigger.setAttribute('role','combobox');
  trigger.setAttribute('aria-haspopup','listbox');
  trigger.setAttribute('aria-expanded','false');
  const labelSpan=document.createElement('span');
  labelSpan.className='mora-select-value';
  trigger.append(labelSpan);
  trigger.insertAdjacentHTML('beforeend',chevronSvg);
  wrapper.append(trigger);
  select.after(wrapper);
  const state={
   select,wrapper,trigger,
   sync(){
    const hidden=Boolean(select.hidden||select.style.display==='none');
    wrapper.hidden=hidden;
    trigger.disabled=Boolean(select.disabled);
    const ariaLabel=select.getAttribute('aria-label');
    if(ariaLabel)trigger.setAttribute('aria-label',ariaLabel);
    const labelledBy=select.getAttribute('aria-labelledby');
    if(labelledBy)trigger.setAttribute('aria-labelledby',labelledBy);
    labelSpan.textContent=selectOptionLabel(select);
    labelSpan.classList.toggle('is-placeholder',select.value==='');
    if(openSelectMenu?.select===select&&(hidden||select.disabled||!select.isConnected))closeOpenSelectMenu(false);
   }
  };
  enhancedSelects.set(select,state);
  if(nativeSelectDescriptor){
   try{
    Object.defineProperty(select,'value',{
     configurable:true,
     get(){return nativeSelectDescriptor.get.call(this);},
     set(v){nativeSelectDescriptor.set.call(this,v);state.sync();}
    });
   }catch{}
  }
  select.addEventListener('change',()=>state.sync());
  select.addEventListener('focus',()=>{if(!trigger.disabled)trigger.focus({preventScroll:true});});
  trigger.addEventListener('click',event=>{
   event.preventDefault();
   event.stopPropagation();
   openSelectMenuFor(state);
  });
  trigger.addEventListener('keydown',event=>{
   if(select.disabled)return;
   if(openSelectMenu?.select===select)return;
   if(['ArrowDown','ArrowUp','Enter',' '].includes(event.key)){
    event.preventDefault();
    openSelectMenuFor(state);
    if(event.key==='ArrowDown')openSelectMenu?.moveHighlight(1);
    else if(event.key==='ArrowUp')openSelectMenu?.moveHighlight(-1);
   }
  });
  if(typeof window.MutationObserver==='function'){
   const observer=new window.MutationObserver(()=>state.sync());
   observer.observe(select,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled','hidden','style','aria-label','aria-labelledby']});
  }
  state.sync();
  return wrapper;
 }
 function enhanceSelects(root){
  const scope=root||document;
  if(!scope||typeof scope.querySelectorAll!=='function')return;
  if(scope.tagName==='SELECT')enhanceSelect(scope);
  for(const select of scope.querySelectorAll('select'))enhanceSelect(select);
 }
 if(typeof document.querySelectorAll==='function'){
  const bootSelectEnhancer=()=>{
   enhanceSelects(document);
   if(typeof window.MutationObserver==='function'&&document.body){
    const bodyObserver=new window.MutationObserver(records=>{
     for(const record of records){
      for(const node of record.addedNodes){
       if(node?.nodeType===1&&(node.tagName==='SELECT'||node.querySelector?.('select')))enhanceSelects(node);
      }
      if(record.removedNodes?.length&&openSelectMenu&&!openSelectMenu.select.isConnected)closeOpenSelectMenu(false);
     }
    });
    bodyObserver.observe(document.body,{childList:true,subtree:true});
   }
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bootSelectEnhancer,{once:true});
  else bootSelectEnhancer();
 }
 document.addEventListener('click',event=>{
  const target=event.target.closest?.('[data-demo-route],[data-demo-period],[data-demo-period-shift],[data-demo-back]');if(!target)return;
  if(target.hasAttribute('data-demo-back')){document.querySelector('#nav-back button')?.click();}
  else if(target.dataset.demoRoute&&['landing','dashboard','enrollmentCatalog','analytics','history','profile','subjectHome'].includes(target.dataset.demoRoute)){
   if(typeof navigateDesktopPage==='function')navigateDesktopPage(target.dataset.demoRoute);
  }else if(typeof state!=='undefined'&&state.screen==='analytics'){
   if(['Week','Month','Year'].includes(target.dataset.demoPeriod)){activityView.period=target.dataset.demoPeriod;activityView.offset=0;}
   else if(['-1','1'].includes(target.dataset.demoPeriodShift))activityView.offset=Math.max(-100,Math.min(0,activityView.offset+Number(target.dataset.demoPeriodShift)));else return;
   if(typeof renderApp==='function')renderApp();
  }
 });
 media.addEventListener?.('change',()=>{if(typeof renderApp==='function')renderApp()});
 window.MoraDesktopUI={isDesktop:()=>media.matches,artwork,moduleArtwork,moduleTheme,moduleCode,semesterArtwork,renderActivity,modulePage,modulePath,mountModulePath,pathPlatform,mixedCardHtml,paperPage,periodRange,aggregate,mountPageBack,mountFigures,chooseLegacyAnswer,commitLegacyAnswer,mountStudySurface,enhanceSelects};
})();
