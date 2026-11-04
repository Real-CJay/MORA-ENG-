const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {JSDOM}=require('jsdom');
function fixture(){
 const dom=new JSDOM('<body></body>');let membership={status:'loading',ids:[]},signed=false;
 const c={document:dom.window.document,window:{matchMedia:()=>({matches:true,addEventListener(){}})},
  SUBJECTS:{},state:{screen:'landing'},authReady:false,authGeneration:0,
  localStorage:{getItem:()=>null},isLoggedIn:()=>signed,curriculumHelpersReady:()=>true,
  ensureCurriculumHomeSelection:()=>({semesters:[{id:'sem1',label:'Synthetic semester'}]}),isArchived:()=>false,
  escapeHTML:v=>String(v).replace(/</g,'&lt;').replace(/"/g,'&quot;'),getDisplayName:()=>'<img src=x onerror=alert(1)>',
  navigateDesktopPage:id=>visits.push(id)};
 const visits=[];c.window.MoraSemesterEnrollments={snapshot:()=>membership};
 vm.createContext(c);vm.runInContext(fs.readFileSync('js/app_desktop_home.js','utf8'),c);
 const app=fs.readFileSync('quiz_app.js','utf8');vm.runInContext(app.slice(app.indexOf('function renderLanding()'),app.indexOf('function renderEnrollmentCatalog()')),c);
 return {c,dom,visits,setMembership:v=>{membership=v},signIn:()=>{signed=true;c.authReady=true},paint:()=>{const html=c.renderLanding();dom.window.document.body.innerHTML=html;return html}};
}
test('real desktop landing retains pending and error states instead of reporting zero enrollments',()=>{
 const f=fixture();try{let html=f.paint();assert.match(html,/Loading your semesters/);assert.doesNotMatch(html,/0 enrolled/);
 f.c.authReady=true;f.setMembership({status:'error',ids:[],error:'Membership unavailable'});html=f.paint();assert.match(html,/Unavailable/);assert.match(html,/Membership unavailable/);
 f.signIn();f.setMembership({status:'ready',ids:[]});assert.match(f.paint(),/0 enrolled/);assert.match(f.paint(),/Join a semester/);
 f.setMembership({status:'ready',ids:['sem1']});html=f.paint();assert.match(html,/1 enrolled/);assert.match(html,/Synthetic semester/);assert.match(html,/data-curriculum-semester="sem1"/);}finally{f.dom.window.close()}
});
test('real desktop landing escapes account labels and uses the guarded real module action',()=>{
 const f=fixture();try{f.signIn();f.setMembership({status:'ready',ids:['sem1']});const html=f.paint();assert(!html.includes('<img src=x'));assert.match(html,/&lt;img/);
 f.dom.window.document.querySelector('[data-desktop-home-route=dashboard]').click();assert.deepEqual(f.visits,['dashboard']);
 const b=f.dom.window.document.createElement('button');b.dataset.desktopHomeRoute='admin';f.dom.window.document.body.appendChild(b);b.click();assert.deepEqual(f.visits,['dashboard']);}finally{f.dom.window.close()}
});
test('snapshot scoring and manual work stay distinct; unknown progress stays unknown',()=>{
 const f=fixture();try{f.signIn();f.c._learningSnapshotCache={totals:{totalQuestions:12,totalCorrect:9,accuracy:75,currentStreak:2,manualTotal:3,manualCompleted:1}};
 let html=f.paint();assert.match(html,/75%/);assert.match(html,/Manual work: 1 \/ 3/);assert.doesNotMatch(html,/Exam Readiness|instant AI/);
 f.c._learningSnapshotCache=null;html=f.paint();const metrics=f.dom.window.document.querySelectorAll('.study-home-metric strong');assert([...metrics].every(n=>n.textContent==='—'));}finally{f.dom.window.close()}
});
test('light study flag is restricted to Home and module screens, not account/admin/attempt screens',()=>{
 const dom=new JSDOM('<body><nav id="desktopMainNav"></nav><nav id="desktopSectionNav"></nav></body>');
 try{const c={window:dom.window,document:dom.window.document};vm.createContext(c);vm.runInContext(fs.readFileSync('js/app_desktop_shell.js','utf8'),c);
 for(const screen of ['landing','dashboard','enrollmentCatalog','subjectHome','paperHome']){c.window.MoraDesktopShell.sync({screen,readAdmin:()=>false,navigate(){}});assert.equal(c.document.body.dataset.desktopStudy,'true')}
 for(const screen of ['quiz','examQuiz','admin','profile','analytics']){c.window.MoraDesktopShell.sync({screen,readAdmin:()=>false,navigate(){}});assert.equal(c.document.body.dataset.desktopStudy,'false')}}finally{dom.window.close()}
});
