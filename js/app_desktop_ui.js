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
  const active=media.matches&&typeof state!=='undefined'&&['quiz','examQuiz'].includes(state.screen);
  const question=active?(state.screen==='examQuiz'&&!state.v2Attempt?state.examPages?.[state.examCurrentPage]:state.questions?.[state.current]):null;
  if(question!==visibleQuestion){const host=document.getElementById('app');if(host)host.scrollTop=0;visibleQuestion=question;}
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
  electrical:'electrical', 'electrical-engineering':'electrical',
  materials:'material-science', 'material-science':'material-science', 'materials-science':'material-science',
  mechanics:'mechanics', 'statics-and-dynamics':'mechanics'
 }));
 function moduleArtwork(key, label) {
  const normalize = value => String(value||'').trim().toLowerCase().replace(/[\s_]+/g,'-').replace(/^sem\d+-/,'');
  const slug = moduleArtNames.get(normalize(key)) || moduleArtNames.get(normalize(label));
  if (!slug) return artwork(key || label);
  return '<img class="mora-module-art" src="/assets/mora-design/v1/'+slug+'.webp" width="256" height="256" alt="" decoding="async">';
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
  if(!media.matches||!root)return;
  for(const figure of root.querySelectorAll('.mq-image-block')){
   if(!figure.querySelector('img.mq-image')||figure.querySelector('[data-demo-enlarge]'))continue;
   const button=document.createElement('button');button.type='button';button.className='demo-enlarge-figure';button.dataset.demoEnlarge='';button.textContent='Enlarge figure ↗';
   button.addEventListener('click',()=>{const img=figure.querySelector('img.mq-image');if(img&&typeof openImgViewer==='function')openImgViewer(img.currentSrc||img.src,img.alt,'')});figure.append(button);
  }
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
 window.MoraDesktopUI={isDesktop:()=>media.matches,artwork,moduleArtwork,semesterArtwork,renderActivity,modulePage,paperPage,periodRange,aggregate,mountPageBack,mountFigures,chooseLegacyAnswer,commitLegacyAnswer,mountStudySurface};
})();
