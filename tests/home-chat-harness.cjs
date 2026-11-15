// Opt-in native-browser fixture. Real presentation/chat handlers, synthetic data, no hosted API.
const fs=require('node:fs'),cp=require('node:child_process');
const read=file=>fs.readFileSync(file,'utf8');
const section=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
function html(){
 const index=read('index.html'),app=read('quiz_app.js');
 const header=section(index,'<div class="nav-bar">','<dialog id="moraHeaderPlaceholder"');
 const chat=section(index,'<button class="chat-toggle','<!-- Timer Modal -->');
 const styles=['quiz_style.css','desktop_shell.css','desktop_ui.css','home_carousel.css','chat_mascot.css','path_mascot.css'];
 const scripts=['js/app_chat_controls.js','js/app_desktop_shell.js','js/app_desktop_ui.js','js/app_enrollment_catalog.js','js/app_enrolled_dashboard.js','js/app_home_model.js','js/app_desktop_home.js',
  'vendor/lottie/lottie-light.min.js','js/mascot_controller.js','js/mascot_loop_data.js','js/mascot_player.js','js/app_path_mascot.js','js/app_chat_mascot.js'];
 return `<!doctype html><html data-theme="light"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Home and mascot · synthetic acceptance</title>
 ${styles.map(n=>'<link rel="stylesheet" href="/'+n+'">').join('')}<body>${header}<dialog id="moraHeaderPlaceholder"><h2></h2><form method="dialog"><button>Close</button></form></dialog><nav id="desktopSectionNav" hidden></nav><div id="desktopSessionNav" hidden></div><div id="app"></div>${chat}
 <script>
 let state={screen:'landing'},_activeProvider='qwen',chatState={isOpen:false,isTyping:false,messages:[{role:'model',text:"Hello Machan. I'm Januda Ayya but you can call me Sudu. Stuck on a tricky question? Throw it at me. Explaining difficult topics is like cutting through butter for me."}]};
 let resolveReply,rejectReply;const visits=[],opens=[];
 function fetchAIWithRetry(){return new Promise((resolve,reject)=>{resolveReply=resolve;rejectReply=reject})}
 function cleanAIResponse(x){return x}function formatAIError(){return 'Synthetic request failed. Please retry.'}function markJanudaUsed(){}
 function selectProvider(p){_activeProvider=p;document.getElementById('modelDropdownLabel').textContent=p==='qwen'?'Qwen3 235B':'GPT-OSS 120B'}
 function toggleModelDropdown(){const d=document.getElementById('modelDropdown');d.style.display=d.style.display==='block'?'none':'block'}
 function isGuest(){return data?!data.signedIn:false}function isAdmin(){return !isGuest()}function pwaPromptInstall(){}function toggleTheme(){}
 function getDisplayName(){return 'Synthetic student'}function showAuthModal(){visits.push('sign-in')}function copyChatMsg(){}function showChatContextMenu(){}
 const lpEscape=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 function navigateDesktopPage(route){visits.push(route)}function openCurriculumModule(...args){opens.push(args)}
 function openHomePractice(module,topic){opens.push([module.key,topic?.key])}
 let data;
 </script>${scripts.map(n=>'<script src="/'+n+'"></script>').join('')}
 <script>
 ${section(app,'function toggleChat()','function markdownToHTML(')}
 ${section(app,'function markdownToHTML(','function showChatContextMenu(')}
 ${section(app,'async function sendChatMessage()','// Answer history:')}
 const keys=['materials','math','mechanics','fluid','cs','electrical'];
 const names=['Materials Science','Mathematics','Mechanics','Fluid Mechanics','Computer Science','Electrical'];
 const subjects=Object.fromEntries(keys.map(key=>[key,{_questionsLoaded:true,units:Object.fromEntries(Array.from({length:8},(_,i)=>[i+1,'Topic '+(i+1)])),pastUnit:Array.from({length:64},(_,i)=>({id:key+'_'+i,unit:1+Math.floor(i/8)}))}]));
 const source={getSemesters:()=>[{id:'sem1',type:'common',label:'Semester 1'}],getDepartments:()=>null,
  getModules:()=>keys.map((key,i)=>({key,label:names[i]}))};
 const learning={homePerformance:{complete:true,rows:keys.flatMap(key=>Array.from({length:12},(_,i)=>({subject:key,question_id:key+'_'+i,correct_count:1,incorrect_count:0})))},
  bySubject:Object.fromEntries(keys.map(key=>[key,{attempted:30,accuracy:80}])),sessions:[{subject:'materials',total:30,score:24,completed_at:new Date().toISOString()}]};
 data={ownerKey:'synthetic-student-1',signedIn:true,name:'C Jay',modules:MoraHomeModel.build({enrollment:{status:'ready',ids:keys},semesters:{status:'ready',records:[{semester_id:'sem1'}]},source,subjects,learning}),
  sessions:learning.sessions,answered:156,accuracy:80,streak:2,semesterStatus:'ready',semesterCount:1,progressNotice:'',
  semesterCards:MoraDesktopHome.semesterRow({id:'sem1',label:'Semester 1',description:'Common modules for all students.',status:'Selected'})};
 function render(){MoraDesktopShell.sync({screen:'landing',readAdmin:isAdmin,navigate:navigateDesktopPage});MoraDesktopHome.mount(document.getElementById('app'),MoraDesktopHome.render(data));}
 window.homeFixture={set:patch=>{data={...data,...patch};render()},reply:text=>resolveReply(text),fail:()=>rejectReply(Error('Synthetic failure')),visits,opens};
 render();document.getElementById('pwaInstallNavBtn').style.display='inline-flex';
 </script></body></html>`;
}
module.exports={html};
