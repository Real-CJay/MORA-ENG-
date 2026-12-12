// Native browser evidence on the opt-in fixture.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const {chromium}=require(process.env.MORA_PLAYWRIGHT ||
  'C:/Users/LENOVO/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright-core');
const output=path.resolve(process.env.MORA_JANUDA_TEST_OUTPUT||'.local-reports/januda-v181');
const origin='http://127.0.0.1:4279';
const cases=[],captures=[],requests=[],errors=[];
fs.mkdirSync(output,{recursive:true});
const target=origin+'/januda-preview';
const waitForAnswer=(page,pattern)=>page.locator('#chatBody').getByText(pattern).last().waitFor();
function findButton(page,name){return page.getByRole('button',{name,exact:true});}
async function snapshot(page,file,surface,state,role){
  const size=page.viewportSize();
  const observations=await page.evaluate(surface=>{
    const canvas=surface==='admin'?document.getElementById('mora-admin-tabs'):document.getElementById('chatWindow');
    const css=getComputedStyle(canvas||document.querySelector('#app section')||document.body);
    return {
      background:css.backgroundColor,
      bodyFont:css.fontFamily,
      fontLoaded:document.fonts.check('400 14px "Mora Inter"'),
      noPageOverflow:document.documentElement.scrollWidth<=window.innerWidth+1,
      adminTabVisible:!!document.querySelector('#admin-tab-januda')
    };
  },surface||file.startsWith('admin')&&'admin'||'mascot-chat');
  assert.ok(observations.noPageOverflow, file+' overflows');
  assert.equal(observations.fontLoaded,true);
  assert.match(observations.bodyFont,/Mora Inter/);
  assert.equal(observations.background,'rgb(255, 255, 255)');
  const capture=path.join(output,file+'.png');
  await page.screenshot({path:capture,scale:'css'});
  captures.push({name:file,viewport:size});
  if(!surface)return;
  if(state==='role-loss')assert.equal(observations.adminTabVisible,false);
  cases.push({surface,case:state,viewport:[size.width,size.height],zoom:1,deviceScaleFactor:1,role,
    references:surface==='admin'?['paper-foundations']:['owner-chat-window','owner-mascot'],
    captures:[{path:path.relative(process.cwd(),capture).replaceAll('\\','/'),
      sha256:createHash('sha256').update(fs.readFileSync(capture)).digest('hex')}],
    observations:{...observations,canvas:'#FFFFFF',uiFont:'Mora Inter'},
    reviewed:['composition','typography','palette','content','controls','behavior']});
}
async function ready(browser,size){
  const context=await browser.newContext({viewport:size,hasTouch:size.width<500,isMobile:size.width<500});
  const page=await context.newPage();
  await page.route('**/*',route=>route.request().url().startsWith(origin)?route.continue():route.abort());
  page.on('pageerror',error=>errors.push(error.message));
  page.on('request',req=>{if(req.url().endsWith('/api/januda'))requests.push(req.postDataJSON());});
  await page.goto(target);
  await page.evaluate(()=>document.fonts.ready);
  return {context,page};
}
async function openChat(page){
  await page.locator('.chat-toggle').click();
  await page.locator('#chatWindow').waitFor();
  await page.waitForFunction(()=>MoraChatMascot.snapshot().frame!==null||MoraChatMascot.snapshot().state==='fallback');
  await page.waitForFunction(()=>document.getElementById('chatWindow').getAnimations().every(a=>a.playState!=='running')&&
    document.querySelector('.chat-toggle').getAnimations().every(a=>a.playState!=='running'));
  const geometry=await page.evaluate(()=>{
    const inside=document.getElementById('chatWindow').getBoundingClientRect();
    const menu=document.getElementById('chatIntent').getBoundingClientRect();
    const composer=document.getElementById('chatInput').getBoundingClientRect();
    const launcher=document.querySelector('.chat-toggle').getBoundingClientRect();
    return {fits:inside.left>=-1&&inside.top>=-1&&inside.right<=innerWidth+1&&inside.bottom<=innerHeight+1,
      menuHeight:document.getElementById('chatIntent').offsetHeight,aligned:menu.top>=composer.bottom,clear:launcher.bottom<=composer.top+1};
  });
  assert.ok(geometry.fits);
  assert.ok(geometry.aligned);
  assert.ok(geometry.clear,JSON.stringify(geometry));
  assert.ok(geometry.menuHeight>=(page.viewportSize().width<500?44:36),JSON.stringify(geometry));
}
async function send(page,intent,text=''){
  await page.getByLabel('Help with').selectOption(intent);
  if(text)await page.getByRole('textbox',{name:'Message',exact:true}).fill(text);
  await findButton(page,'Send').click();
}
async function reviewStudio(browser,width,height){
  const context=await browser.newContext({viewport:{width,height},hasTouch:width<500,isMobile:width<500});
  const page=await context.newPage();
  page.on('pageerror',error=>errors.push(error.message));
  await page.route('**/*',route=>route.request().url().startsWith(origin)?route.continue():route.abort());
  await page.goto(origin+'/content-upload-test');
  await page.addStyleTag({url:origin+'/desktop_ui.css'});
  await page.evaluate(()=>{document.documentElement.dataset.theme='light';document.body.style.background='#fff';});
  await page.evaluate(()=>document.fonts.ready);
  await page.locator('#studio-semesterId:not([disabled])').waitFor();
  await page.locator('#studio-semesterId').selectOption('sem1');
  await page.locator('#studio-moduleKey').selectOption('math');
  await page.locator('#studio-entryId').selectOption('unit_math_one');
  const pack={schemaVersion:2,subject:'math',bucket:'pastUnit',stimuli:{},images:{},questions:[{
    id:'__dev_synthetic_tutor_category',source:{order:1,qno:'1'},type:'mcq',unit:1,
    body:[{type:'code',language:'python',value:'print(1 + 1)'}],
    options:[{label:'a',body:[{type:'text',value:'One'}]},{label:'b',body:[{type:'text',value:'Two'}]}],
    answer:{mode:'single',value:'b'}
  }]};
  await page.locator('[name=full_json]').fill(JSON.stringify(pack));
  await findButton(page,'Validate full JSON & open cropping').click();
  await findButton(page,'5. Private Testing').click();
  await page.getByText('Tutor categories',{exact:true}).click();
  const category=page.locator('.mora-tutor-categories select').first();
  await category.waitFor();
  assert.equal(await category.locator('option:checked').textContent(),'Automatic (reasoning)');
  await category.selectOption('standard');
  assert.equal(await category.inputValue(),'standard');
  await category.scrollIntoViewIfNeeded();
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await page.screenshot({path:path.join(output,'studio-categories-'+width+'.png'),scale:'css'});
  await context.close();
}
async function reviewAppBoot(browser) {
  for (const [width,height] of [[1440,900],[390,844],[360,800]]) {
    const context=await browser.newContext({viewport:{width,height},hasTouch:width<500,isMobile:width<500,serviceWorkers:'block'});
    try {
      await context.route('**/*',route=>route.request().url().startsWith(origin+'/')?route.continue():route.abort());
      await context.route('**/supabase.js*',route=>route.abort());
      await context.addInitScript(()=>{
        localStorage.setItem('mora_quiz_app_tutorial_v2_seen_guest','1');
        window.supabase={createClient:()=>({
          auth:{onAuthStateChange(){},async getSession(){return {data:{session:null}};}},
          async rpc(){return {error:{message:'Synthetic offline catalog'}};}
        })};
      });
      const page=await context.newPage();
      const pageError=page.waitForEvent('pageerror',{timeout:0}).then(error=>{throw error;});
      await Promise.race([pageError,(async()=>{
        await page.goto(origin+'/');
        await page.locator('#app .study-home').waitFor({timeout:10000});
        await page.locator('.mora-mascot-launcher').click();
        await page.getByLabel('Help with').waitFor({timeout:10000});
        assert.equal(await page.locator('#modelDropdownBtn').count(),0);
        await page.locator('#chatInput').blur();
        await page.keyboard.press('Alt+m');
        assert.equal(await page.evaluate(()=>document.activeElement.id),'chatIntent');
        await page.locator('#chatWindow').evaluate(node=>Promise.all(node.getAnimations().map(animation=>animation.finished.catch(()=>{}))));
        await page.screenshot({path:path.join(output,'app-boot-'+width+'.png'),scale:'css'});
      })()]);
      console.log('PASS full app boot and Januda chat '+width+'×'+height);
    } finally {
      await context.close();
    }
  }
}
async function reviewMissingBackend(browser){
  for(const [width,height] of [[1440,900],[390,844],[360,800]]){
    const {page,context}=await ready(browser,{width,height});
    try {
      await page.route('**/api/januda',route=>route.fulfill({status:404,body:''}));
      await page.locator('[data-januda-preview=admin]').click();
      await page.getByText('Januda Ayya’s API is unavailable on this server.',{exact:false}).waitFor();
      const preview=page.getByRole('link',{name:'Open the local Admin preview'});
      const href=await preview.getAttribute('href');
      assert.equal(href,origin+'/januda-preview?view=admin');
      await snapshot(page,'admin-missing-api-'+width,null,'error','admin');

      await page.unroute('**/api/januda');
      await page.goto(href);
      await page.getByRole('heading',{name:'Category routing',exact:true}).waitFor();
      assert.ok(await findButton(page,'Add model').isVisible());
      console.log('PASS missing API and direct Admin preview '+width+'×'+height);
    } finally {
      await context.close();
    }
  }
}
async function review(){
  const browser=await chromium.launch({headless:true,executablePath:process.env.MORA_BRAVE ||
    'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe'});
  try{
    await reviewAppBoot(browser);
    if(process.argv.includes('--boot-only'))return;
    await reviewMissingBackend(browser);
    if(process.argv.includes('--backend-only')){
      assert.deepEqual(errors,[]);
      return;
    }
    for(const [width,height] of [[1920,1200],[1440,900],[1024,768],[768,800],[390,844],[360,800]]){
      const {page,context}=await ready(browser,{width,height});
      const evidence=[1440,1024].includes(width);
      await openChat(page);
      assert.equal(await page.locator('#modelDropdownBtn').count(),0);
      await snapshot(page,'chat-'+width,evidence?'mascot-chat':null,'ready','student');
      if(width===1440||width===390){
        await send(page,'hint');
        assert.equal(requests.at(-1).question.questionId,'synthetic_Q001');
        await page.getByLabel('Help with').isDisabled().then(assert.ok);
        await snapshot(page,'thinking-'+width,width===1440?'mascot-chat':null,'thinking','student');
        await waitForAnswer(page,'Start with the governing equation.');
        await snapshot(page,'answer-'+width,width===1440?'mascot-chat':null,'answer','student');
        await page.locator('[data-januda-preview=diagram]').click();
        await send(page,'diagram');
        await waitForAnswer(page,'The vertical axis shows stress and the horizontal axis shows strain.');
        await page.locator('[data-januda-preview=exam]').click();
        await send(page,'chat','Explain elasticity.');
        await waitForAnswer(page,'Start with the governing equation.');
        assert.equal(requests.at(-1).exam,true);
        assert.equal(Object.hasOwn(requests.at(-1),'question'),false);
        await send(page,'chat','Synthetic failure');
        await waitForAnswer(page,'Januda Ayya couldn’t answer this time. Try again shortly.');
        await snapshot(page,'chat-error-'+width,width===1440?'mascot-chat':null,'error','student');
      }
      if(width===1440){
        await page.locator('#chatWcMax').click();
        await page.waitForFunction(()=>document.getElementById('chatWindow').classList.contains('maximized'));
        await page.waitForTimeout(350);
        await snapshot(page,'chat-window-controls','mascot-chat','window-controls','student');
        await page.locator('#chatWcMax').click();
        await page.waitForTimeout(350);
        await page.emulateMedia({reducedMotion:'reduce'});
        await page.waitForFunction(()=>MoraChatMascot.snapshot().paused);
        await snapshot(page,'chat-reduced','mascot-chat','reduced-motion','student');
        await context.setOffline(true);
        await send(page,'chat','Offline check.');
        await waitForAnswer(page,'Januda Ayya needs internet. Your loaded quiz can continue offline.');
        await snapshot(page,'chat-offline','mascot-chat','offline','student');
        await context.setOffline(false);
      }
      await page.locator('.chat-toggle').click();
      await page.locator('#chatWindow').waitFor({state:'hidden'});
      await page.locator('[data-januda-preview=admin]').click();
      await page.getByRole('heading',{name:'Category routing',exact:true}).waitFor();
      if(width<500)assert.equal(await page.locator('.chat-toggle').isVisible(),false);
      await snapshot(page,'admin-'+width,evidence?'admin':null,'ready','admin');
      if(width===1440||width===390||width===360){
        await findButton(page,'Add model').click();
        const edit=page.locator('.mora-januda-model-form');
        assert.ok(await edit.getByLabel('Model ID',{exact:true}).evaluate(e=>document.activeElement===e));
        await snapshot(page,'admin-model-'+width,width===1440?'admin':null,'form-dialog','admin');
        await findButton(page,'Cancel').click();
      }
      if(width===1440){
        await page.getByRole('group',{name:'Standard',exact:true}).scrollIntoViewIfNeeded();
        await snapshot(page,'admin-routes','admin','inner-tabs','admin');
        await findButton(page,'Add model').click();
        await page.getByLabel('Model ID',{exact:true}).fill('openai/gpt-oss-local-browser');
        await findButton(page,'Save model').click();
        await page.locator('strong').filter({hasText:'openai/gpt-oss-local-browser'}).waitFor();
        const standard=page.getByRole('group',{name:'Standard',exact:true});
        await standard.getByLabel('Model to add',{exact:true}).selectOption('groq:openai/gpt-oss-local-browser');
        await standard.getByRole('button',{name:'Add to Standard',exact:true}).click();
        await standard.getByText('openai/gpt-oss-local-browser · Disabled',{exact:true}).waitFor();
        const newModel=page.locator('.mora-januda-model').filter({has:page.getByText('openai/gpt-oss-local-browser',{exact:true})});
        await newModel.getByRole('button',{name:'Archive',exact:true}).click();
        await newModel.getByText('Groq · Archived',{exact:true}).waitFor();
        await page.getByRole('heading',{name:'Models',exact:true}).scrollIntoViewIfNeeded();
        await snapshot(page,'admin-model-list','admin','long-table','admin');
        await page.getByLabel('Module key',{exact:true}).fill('synthetic');
        await page.getByLabel('Question ID',{exact:true}).fill('synthetic_diagram');
        await findButton(page,'Look up question').click();
        await page.getByText('Current category: Diagram',{exact:true}).waitFor();
        await snapshot(page,'admin-question','admin','preview','admin');
        await page.route('**/api/januda',route=>route.fulfill({
          status:503,contentType:'application/json',body:JSON.stringify({code:'NO_CAPACITY',error:'Synthetic outage'})
        }));
        await findButton(page,'Reload settings').click();
        await page.getByText('Synthetic outage',{exact:true}).waitFor();
        await snapshot(page,'admin-error','admin','error','admin');
        await page.unroute('**/api/januda');
        await page.evaluate(()=>janudaFixture.roleLoss());
        await page.getByText('Synthetic admin security locked',{exact:true}).waitFor();
        await page.locator('[data-januda-preview=practice]').click();
        assert.equal(await page.locator('#admin-tab-januda').count(),0);
        await snapshot(page,'admin-role-loss','admin','role-loss','student');
      }
      await context.close();
      console.log('PASS native Januda '+width+'×'+height);
    }
    const {page,context}=await ready(browser,{width:1024,height:768});
    await page.route('**/assets/mascot/v1/short-celebration.json',route=>route.abort());
    await page.reload();
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForFunction(()=>MoraChatMascot.snapshot().state==='fallback');
    await snapshot(page,'chat-fallback','mascot-chat','fallback','student');
    await context.close();
    assert.deepEqual(errors,[]);
    fs.writeFileSync(path.join(output,'cases.json'),JSON.stringify({cases,captures},null,2));
    await reviewStudio(browser,1440,900);
    await reviewStudio(browser,390,844);
    await reviewStudio(browser,360,800);
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
}
review().catch(error=>{console.error(error);process.exitCode=1;});
