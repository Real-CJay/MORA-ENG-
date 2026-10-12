// Run against tests/serve.cjs --published-menu. Never calls the real backend.
const assert=require('node:assert/strict');
const {chromium}=require(process.argv[2]||'playwright');
(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true});
  try{
    for(const mobile of [false,true]){
      const context=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1280,height:900},
        isMobile:mobile,hasTouch:mobile});
      const page=await context.newPage(),errors=[],external=[];
      const activate=selector=>mobile?page.locator(selector).tap():page.locator(selector).click();
      page.on('pageerror',e=>errors.push(e.message));
      await page.route('**/*',route=>{
        // Existing stylesheet imports Google fonts; block them in this isolated test.
        if(route.request().url().startsWith('https://fonts.googleapis.com/'))return route.abort();
        if(!route.request().url().startsWith('http://127.0.0.1:4198/')){external.push(route.request().url());return route.abort();}
        return route.continue();
      });
      await page.goto('http://127.0.0.1:4198/published-menu-test');
      await page.locator('[data-remote-view="unitwise"]').waitFor();
      const accent=selector=>page.locator(selector).first().evaluate(el=>getComputedStyle(el).getPropertyValue('--card-color').trim());
      assert.equal(await accent('[data-remote-view="unitwise"]'),'#a78bfa');
      assert.equal(await accent('[data-remote-view="papers"]'),'#7fa3ff');
      assert.equal(await page.locator('.subject-mode-icon').count(),2);
      assert.equal(await page.locator('[data-remote-view="unitwise"] .subject-mode-icon').evaluate(el=>getComputedStyle(el).color),'rgb(167, 139, 250)');
      await page.screenshot({path:'.local-reports/published-menu-colours-'+(mobile?'mobile':'desktop')+'.png',fullPage:true});
      await activate('[data-remote-view="papers"]');
      assert.equal(await page.locator('[data-remote-entry][data-remote-bucket="pastPaper"]').count(),2);
      assert.equal(await accent('.published-entry-card:first-child'),'#7fa3ff');
      await activate('[data-remote-entry="paper_2024"]');
      await page.waitForFunction(()=>state.screen==='examQuiz');
      assert.deepEqual(await page.evaluate(()=>state.questions.map(q=>q.id)),['synthetic_Q001','synthetic_Q002']);
      assert.equal(await page.evaluate(()=>state.v2Attempt.state()),'active');
      assert.match(await page.evaluate(()=>{try{state.v2Attempt.feedback(state.questions[0].id);return 'leaked';}catch(e){return e.message;}}),/EXAM_FEEDBACK_LOCKED/);
      await activate('#return');
      await activate('#nav-back [data-remote-view="home"]');
      await activate('[data-remote-view="unitwise"]');
      await activate('[data-remote-view="units"]');
      if(mobile)await activate('[data-remote-unit-select="1"]');
      else await page.locator('[data-remote-unit-select="1"]').check();
      await activate('[data-remote-units-start]');
      await page.waitForFunction(()=>state.screen==='quiz');
      assert.deepEqual(await page.evaluate(()=>state.questions.map(q=>q.id)),['synthetic_Q001','synthetic_Q003']);
      await activate('#finish');await page.locator('#receipt').waitFor();
      assert.equal(await page.evaluate(()=>saved.filter(s=>s[0]==='answer').length),2);
      await activate('#return');
      await activate('#nav-back [data-remote-view="unitwise"]');
      await activate('[data-remote-view="targets"]');
      assert.equal(await accent('[data-remote-view="targetNormal"]'),'#43d7ff');
      assert.equal(await accent('[data-remote-view="targetHard"]'),'#f87171');
      await activate('[data-remote-view="targetHard"]');
      assert.equal(await accent('.published-entry-card:first-child'),'#f87171');
      await activate('[data-remote-unit-start="2"]');
      await page.waitForFunction(()=>state.screen==='quiz');
      assert.deepEqual(await page.evaluate(()=>state.questions.map(q=>q.id)),['synthetic_Q005']);
      await activate('#return');
      await page.screenshot({path:'.local-reports/published-menu-'+(mobile?'mobile':'desktop')+'.png',fullPage:true});
      assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'menu fits viewport');
      console.log('PASS '+(mobile?'mobile touch':'desktop')+' menus → full-paper exam / derived-unit practice / target-hard → source-pinned in-memory receipts; no hosted requests');
      await context.close();
    }
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
