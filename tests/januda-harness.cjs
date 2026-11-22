// Opt-in only. Real chat, Admin and routing code with synthetic accounts,
// questions and replies. The database is disposable and process-local.
const {database,handler,published,diagram,student,admin}=require('./januda-fixture.cjs');
let mock;
async function makeMock(){
  const db=await database(),{settings,revision}=await db.store('config');
  settings.turnsPerDay=100;
  settings.advancedPerDay=60;
  await db.store('save',{revision,settings});
  return handler(db,async(_model,prompt)=>{
    await new Promise(resolve=>setTimeout(resolve,1600));
    if(prompt.text.includes('Synthetic failure'))return {status:'failed',retry:false};
    return {status:'success',text:prompt.images.length?
      'The vertical axis shows stress and the horizontal axis shows strain.':
      'Start with the governing equation. For a linear spring, $F = kx$.',
    complete:true,usage:{input:180,output:22,total:202}};
  });
}
async function handle(req,res,pathname){
  if(pathname==='/januda-preview'&&req.method==='GET'){
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});
    res.end(require('./home-chat-harness.cjs').html({januda:true}));
    return true;
  }
  if(pathname!=='/api/januda')return false;
  try{
    const chunks=[];
    let size=0;
    for await(const chunk of req){
      size+=chunk.length;
      if(size>32768){res.writeHead(413).end();return true;}
      chunks.push(chunk);
    }
    req.body=Buffer.concat(chunks);
    mock ||= makeMock().catch(error=>{mock=null;throw error;});
    await (await mock)(req,res);
  }catch{
    res.writeHead(503,{'Content-Type':'application/json'});
    res.end(JSON.stringify({code:'NO_CAPACITY',error:'Synthetic tutor server is unavailable.'}));
  }
  return true;
}
function configurePreview({fixtureRef,diagramRef,admin,student}){
  const fixtureBar=document.createElement('div');
  document.body.style.background='#fff';
  fixtureBar.setAttribute('aria-label','Local Januda preview controls');
  fixtureBar.style.cssText='display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:12px 20px;background:#f5f7fa;';
  const previewLabel=document.createElement('strong');
  previewLabel.textContent='Local mock · Januda Ayya';
  fixtureBar.append(previewLabel);
  let fixtureAccount='student',fixtureMfa=true;
  window.authGeneration=0;
  getUserId=()=>fixtureAccount==='admin'?admin:student;
  isAdmin=()=>fixtureAccount==='admin';
  window._sb={auth:{getSession:async()=>({data:{session:{access_token:'synthetic-'+fixtureAccount,user:{id:getUserId()}}}})}};
  window.MoraAdminSecurity={
    refresh:async()=>true,unmount(){},canAccess:()=>fixtureMfa&&isAdmin(),
    mount(host){host.textContent='Synthetic admin security locked';}
  };
  window.renderAdminStatistics=()=>'<p>Synthetic statistics</p>';
  window.renderAdminSettings=()=>'<p>Synthetic settings</p>';
  function selectFixture(view){
    MoraAdminTabs.close();
    const previous=fixtureAccount;
    fixtureAccount=view==='admin'?'admin':'student';
    if(previous!==fixtureAccount){authGeneration++;dispatchEvent(new Event('mora-auth-ready'));}
    if(view==='admin'){
      state={screen:'admin'};
      MoraDesktopShell.sync({screen:'admin',readAdmin:isAdmin,navigate:navigateDesktopPage});
      app.innerHTML=MoraAdminTabs.render();
      MoraAdminTabs.mount();
      setTimeout(()=>document.querySelector('[data-admin-tab=januda]')?.click(),50);
      return;
    }
    state={screen:view==='exam'?'examQuiz':'quiz',current:0,
      questions:[{id:view==='diagram'?diagramRef.questionId:fixtureRef.questionId}],currentSubject:'synthetic'};
    MoraDesktopShell.sync({screen:state.screen,readAdmin:isAdmin,navigate:navigateDesktopPage});
    if(view!=='diagram'){
      const {kind,versionId,questionId,...scope}=fixtureRef;
      state.v2Attempt=true;
      state.v2Entry={versionId,scope};
    }
    app.innerHTML='<section style="margin:32px auto;width:min(920px,calc(100% - 32px));background:#fff;border:1px solid #e1e4e9;border-radius:18px;padding:24px"><h1></h1><p>Open the mascot to use Januda Ayya with this synthetic question.</p></section>';
    app.querySelector('h1').textContent=view==='exam'?'Synthetic exam':view==='diagram'?'Synthetic diagram':'Synthetic spring question';
  }
  for(const [key,title] of [['practice','Practice'],['diagram','Diagram'],['exam','Exam'],['admin','Admin']]){
    const control=document.createElement('button');
    control.type='button';control.textContent=title;control.dataset.janudaPreview=key;
    control.addEventListener('click',()=>selectFixture(key));
    fixtureBar.append(control);
  }
  app.before(fixtureBar);
  window.janudaFixture={switch:selectFixture,roleLoss(){
    fixtureMfa=false;
    dispatchEvent(new Event('mora-admin-security-changed'));
  }};
  selectFixture(new URLSearchParams(location.search).get('view')==='admin'?'admin':'practice');
}
function previewScript(){
  return '('+configurePreview.toString()+')('+JSON.stringify({fixtureRef:published,diagramRef:diagram,student,admin})+');';
}
module.exports={handle,previewScript};
