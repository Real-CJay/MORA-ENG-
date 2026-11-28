// Opt-in native-browser fixture. Real presentation/chat handlers, synthetic data, no hosted API.
const fs=require('node:fs'),cp=require('node:child_process');
const read=file=>fs.readFileSync(file,'utf8');
const section=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
function html({januda=false}={}){
 const index=read('index.html'),app=read('quiz_app.js');
 const header=section(index,'<div class="nav-bar">','<dialog id="moraHeaderPlaceholder"');
 const loading=section(index,'<template id="studyLoadingTemplate">','</template>')+'</template>';
 const chat=section(index,'<button class="chat-toggle','<!-- Timer Modal -->');
 const styles=['quiz_style.css','desktop_shell.css','desktop_ui.css','home_carousel.css','chat_mascot.css','path_mascot.css'];
 const scripts=['js/app_chat_controls.js','js/app_desktop_shell.js','js/app_desktop_ui.js','js/app_enrollment_catalog.js','js/app_enrolled_dashboard.js','js/app_home_model.js','js/app_desktop_home.js',
  'vendor/lottie/lottie-light.min.js','js/mascot_controller.js','js/mascot_loop_data.js','js/mascot_player.js','js/app_path_mascot.js','js/app_chat_mascot.js'];
 if(januda)scripts.push('js/app_admin_tabs.js','js/app_januda_admin.js','vendor/katex/katex.min.js','vendor/katex/contrib/auto-render.min.js');
 return `<!doctype html><html data-theme="light"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Home and mascot · synthetic acceptance</title>
 ${styles.map(n=>'<link rel="stylesheet" href="/'+n+'">').join('')}<body>${header}<dialog id="moraHeaderPlaceholder"><h2></h2><form method="dialog"><button>Close</button></form></dialog><nav id="desktopSectionNav" hidden></nav><div id="desktopSessionNav" hidden></div><div id="app"></div>${loading}${chat}
 <script>
 let state={screen:'landing'},chatState={isOpen:false,isTyping:false,messages:[{role:'model',text:"Hello Machan. I'm Januda Ayya but you can call me Sudu. Stuck on a tricky question? Throw it at me. Explaining difficult topics is like cutting through butter for me."}]};
 let resolveReply,rejectReply;const visits=[],opens=[];
 function markJanudaUsed(){}
 function isGuest(){return data?!data.signedIn:false}function isAdmin(){return !isGuest()}function pwaPromptInstall(){}function toggleTheme(){}
 function getDisplayName(){return 'Synthetic student'}function showAuthModal(){visits.push('sign-in')}function copyChatMsg(){}function showChatContextMenu(){}
 const lpEscape=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 function navigateDesktopPage(route){visits.push(route)}function openCurriculumModule(...args){opens.push(args)}
 function openHomePractice(module,topic){opens.push([module.key,topic?.key])}
 function getUserId(){return data?.signedIn?data.ownerKey:null}
 function curriculumHelpersReady(){return true}function writeCurriculumRootState(){visits.push('semester-return')}
 const useReactModules=new URLSearchParams(location.search).get('reactModules')==='1';
 let _renderEpoch=0,authGeneration=0;
 function finishAppRender(host){MoraDesktopUI.mountModulePath(host)}
 function renderSyntheticStudy(layout,html){
  if(useReactModules){_renderEpoch++;commitStudyMenu(app,layout,html);return}
  app.innerHTML=html;finishAppRender(app);
 }
 function renderApp(){if(state.screen==='curriculumModules'){MoraDesktopShell.sync({screen:state.screen,readAdmin:isAdmin,navigate:navigateDesktopPage});renderSyntheticStudy('modules',renderCurriculumModules())}else render()}
 let data;
 </script>${scripts.map(n=>'<script src="/'+n+'"></script>').join('')}
 <script>
 ${section(app,'function showStudyMenuLoading(','function enrollmentReadPending(')}
 ${section(app,'function toggleChat()','function markdownToHTML(')}
 ${section(app,'function markdownToHTML(','function showChatContextMenu(')}
 ${section(app,'let janudaOwner','// Answer history:')}
 ${januda?'':'fetchJanudaProxy=function(){return new Promise((resolve,reject)=>{resolveReply=text=>resolve({text});rejectReply=reject})};'}
 ${section(app,'function renderCurriculumModules()','function renderCategorySubjects()')}
 ${section(app,'function backToCurriculumModules()','function openCurriculumModule(')}
 const keys=['materials','math','mechanics','fluid','computer-science','electrical'];
 const names=['Materials Science','Mathematics','Mechanics','Fluid Mechanics','Computer Science','Electrical'];
 const subjects=Object.fromEntries(keys.map(key=>[key,{_questionsLoaded:true,units:Object.fromEntries(Array.from({length:8},(_,i)=>[i+1,'Topic '+(i+1)])),pastUnit:Array.from({length:64},(_,i)=>({id:key+'_'+i,unit:1+Math.floor(i/8)}))}]));
 const source={getSemesters:()=>[{id:'sem1',type:'common',label:'Semester 1'}],getDepartments:()=>null,
  getModules:()=>keys.map((key,i)=>({key,label:names[i]}))};
 const getSemesters=()=>source.getSemesters(),getDepartments=()=>null,getStreams=()=>[],getModules=()=>source.getModules();
 window.MoraCurriculum={getStatus:()=>({source:'server',loading:false})};
 window.MoraEnrollments={snapshot:()=>({status:'ready',ids:keys,pending:[]})};
 window.MoraSemesterEnrollments={snapshot:()=>({status:'ready',ids:['sem1'],pending:[],records:[{semester_id:'sem1'}]})};
 const learning={homePerformance:{complete:true,rows:keys.flatMap(key=>Array.from({length:12},(_,i)=>({subject:key,question_id:key+'_'+i,correct_count:1,incorrect_count:0})))},
  bySubject:Object.fromEntries(keys.map(key=>[key,{attempted:30,accuracy:80}])),sessions:[{subject:'materials',total:30,score:24,completed_at:new Date().toISOString()}]};
 data={ownerKey:'synthetic-student-1',signedIn:true,name:'C Jay',modules:MoraHomeModel.build({enrollment:{status:'ready',ids:keys},semesters:{status:'ready',records:[{semester_id:'sem1'}]},source,subjects,learning}),
  sessions:learning.sessions,answered:156,accuracy:80,streak:2,semesterStatus:'ready',semesterCount:1,progressNotice:''};
 function render(){MoraDesktopShell.sync({screen:'landing',readAdmin:isAdmin,navigate:navigateDesktopPage});MoraDesktopHome.mount(document.getElementById('app'),MoraDesktopHome.render(data));}
 window.homeFixture={set:patch=>{data={...data,...patch};render()},reply:text=>resolveReply(text),fail:()=>rejectReply(Error('Synthetic failure')),visits,opens,
  modules:(scenario='ready')=>{
   state.screen=scenario==='membership'?'enrollmentCatalog':'dashboard';
   MoraDesktopShell.sync({screen:state.screen,readAdmin:()=>false,navigate:navigateDesktopPage});
   const status=scenario==='error'?'error':scenario==='loading'?'loading':'ready';
   const se=MoraSemesterEnrollments.snapshot(),en={status,ids:scenario==='empty'?[]:keys.slice(0,scenario==='many-modules'?keys.length:1),pending:[]};
   const curriculum={...source,getStreams:()=>[],getStatus:()=>MoraCurriculum.getStatus()};
   const html=scenario==='membership'?MoraEnrollmentCatalog.renderSemester({semesterId:'sem1'},curriculum,en,se):
    MoraEnrolledDashboard.render(en,curriculum,'Synthetic student',scenario==='empty'?{...se,ids:[]}:se);
   renderSyntheticStudy('modules',html);
  },
  path:(scenario='ready')=>{state.screen='subjectHome';state.curriculumRoute={semesterId:'sem1',moduleKey:'materials'};MoraDesktopShell.sync({screen:state.screen,readAdmin:isAdmin,navigate:navigateDesktopPage});
   const label=scenario==='long-title'?'Synthetic Materials Science and Advanced Crystallographic Characterization':'Materials Science';
   const html=MoraDesktopUI.modulePath({key:'materials',label,description:'Synthetic module path',notice:scenario==='error'?'<p role="alert">Could not load study options. <button type="button">Retry</button></p>':'',mastery:Array.from({length:scenario==='empty'?0:7},(_,i)=>({key:i+1,label:'Synthetic topic '+(i+1),count:8,actions:'<button class="mora-path-action">Open unit practice</button>'})),papers:useReactModules&&scenario!=='empty'?[{key:'paper',year:2025,label:'Synthetic 2025 paper',count:12,actions:'<button class="mora-path-action">Start paper</button>'}]:[]});
   const back=document.createElement('button');back.textContent='Back';back.onclick=backToCurriculumModules;document.getElementById('nav-back').replaceChildren(back);renderSyntheticStudy('topic',html);}};
 const previewView=new URLSearchParams(location.search).get('view');
 if(previewView==='path') homeFixture.path();
 else if(previewView==='modules') {state.screen='curriculumModules';renderApp();}
 else render();
 document.getElementById('pwaInstallNavBtn').style.display='inline-flex';
 ${januda?require('./januda-harness.cjs').previewScript():''}
 </script></body></html>`;
}
module.exports={html};
