// Synthetic sample data and actual classic render functions. No real bank reads.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const formatting=require('./formatting-fixture.cjs').environment();
const attack='2026 " & \\ \' <img src="/tiny.svg" onload="window.__metadataSentinel+=1">';
const alt='Diagram " onload="window.__metadataSentinel+=1" data-extra="';
function section(source,start,end){const a=source.indexOf(start),b=source.indexOf(end,a+start.length);if(a<0||b<=a)throw Error('Missing source boundary: '+start);return source.slice(a,b);}
function harness(source=read('quiz_app.js'),malicious=true){
 const catalog=JSON.parse(read('examples/synthetic/catalog.json'));
 const sample=JSON.parse(read('examples/synthetic/'+catalog.packFiles.live)).questions[0];
 const label=malicious?attack:'2026 Paper',description=malicious?alt:'Synthetic diagram';
 const q={...sample,text:'A "quoted" x<sup>2</sup> and $y$',opts:['One','Two'],ans:0,unit:1,exp:'Synthetic explanation',year:label,img:'/tiny.svg',imgAlt:description};
 const subject={key:'synthetic',label,desc:label,icon:'📘',color:'#64748b',colorBg:'#182033',units:{1:label},pastUnit:[q],pastPaper:[q]};
 const row={id:'synthetic|'+label,subjectLabel:label,sourceLabel:'Synthetic paper',unit:1,year:label,color:'#64748b',q};
 const window={_appSettings:{flags_enabled:true},MoraFormatting:formatting.f,matchMedia:()=>({matches:false})},state={currentSubject:'synthetic',current:0,questions:[q],results:[{question:q,selected:0,correct:true}],
  score:1,showReview:true,answered:false,selected:-1,appMode:'pastpaper',topics:[1],countdownLimit:0,countdownRemaining:0,timerSeconds:10,
  examPages:[[q]],examCurrentPage:0,examAnswers:{},examPaperTitle:label,viewAllQuestions:[q],viewAllTitle:label,viewAllToken:'pastUnit_unit_1',directoryOpenId:row.id};
 const c={window,state,subj:()=>subject,answerHistory:{[q.id]:{selected:0,correct:true}},rootAssetPath:s=>s,
  isSyntheticDevSubject:()=>false,isSyntheticDevQuestion:()=>false,isUnitOffline:()=>false,isPaperOffline:()=>false,
  letters:['A','B','C','D'],getQuizModeMeta:()=>({isTarget:false,label:'Practice'}),formatTime:()=> '00:10',unitClass:()=> 'u1',unitTag:()=> 'Unit 1',
  isFlagged:()=>false,savedAnswerIndex:()=>0,getGrade:()=>({color:'#4ade80',label:'A',msg:'Synthetic result'}),
  filteredDirectoryRecords:()=>[row],_resolveViewAllPool:()=>[q],document:{addEventListener(){},getElementById:()=>null,body:{insertAdjacentHTML:(_,html)=>c.dialog=html}}};
 vm.createContext(c);vm.runInContext(read('js/app_helpers.js'),c);vm.runInContext(read('js/app_desktop_ui.js'),c);Object.assign(c,window.MoraHelpers);
 for(const [start,end] of [
  ['function _offlineBtn(', 'window.downloadForOffline'],
  ['function confirmResetProgress(', 'window.confirmResetProgress'],
  ['function showViewAllConfirm(', 'function openViewAll('],
  ['function renderUnitChipPicker(', 'function renderTargetHome('],
  ['function renderQuiz(', 'function renderResults('],
  ['function renderResults(', 'function getDevCurriculumSelection('],
  ['function renderPaperHome(', 'function renderAllDone('],
  ['function renderDirectoryResults(', 'function toggleDirectoryQuestion('],
  ['function renderExamQuiz(', 'function renderViewAll('],
  ['function renderViewAll(', 'function renderHome(']
 ])vm.runInContext(section(source,start,end),c);
 return {c,q,subject,row,label,alt:description};
}
module.exports={harness,attack,alt,read,section};
