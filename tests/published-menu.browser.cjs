// Run against tests/serve.cjs --published-menu. Never calls the real backend.
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require(process.argv[2]||'playwright');
const origin='http://127.0.0.1:'+(process.env.MORA_TEST_PORT||'4198');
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
        if(!route.request().url().startsWith(origin+'/')){external.push(route.request().url());return route.abort();}
        return route.continue();
      });
      await page.goto(origin+'/published-menu-test');
      await page.locator('[data-remote-view="unitwise"]').waitFor();
      if(process.env.MORA_MANY_SOURCES==='1'){
        await activate('[data-remote-view="unitwise"]');await activate('[data-remote-view="units"]');
        assert.match(await page.locator('[data-remote-unit-select="1"] .unit-chip-meta').textContent(),/0\/21 answered/);
        assert.match(await page.locator('.published-practice-status').textContent(),/21 unseen of 21/);
        await page.evaluate(()=>{
          window._manyBrowseCalls=0;
          const original=window._devV2Transport;window._manyOriginalTransport=original;
          const published=window.MoraPublishedContent;window._manyOriginalPublishedContent=published;
          window.MoraPublishedContent={...published,loadVersion:async(...args)=>{
            const entry=await published.loadVersion(...args);window._manyBrowseVerified=true;return entry;
          }};
          const gate=new Promise(resolve=>{window._manyReleaseBrowse=resolve;});
          window._devV2Transport=async(action,request)=>{
            if(action==='version'){window._manyBrowseCalls++;await gate;}
            const result=await original(action,request);window._manyBrowseReturned=true;return result;
          };
        });
        await activate('[data-remote-browse-unit="1"]');
        await page.waitForFunction(()=>window._manyBrowseCalls===1);
        await page.getByRole('button',{name:'Close',exact:true}).click();
        await page.evaluate(()=>window._manyReleaseBrowse());
        await page.waitForFunction(()=>window._manyBrowseVerified===true);
        assert.equal(await page.evaluate(()=>window._manyBrowseCalls),1);
        await page.evaluate(()=>{window._devV2Transport=window._manyOriginalTransport;window.MoraPublishedContent=window._manyOriginalPublishedContent;});
        await activate('[data-remote-browse-unit="1"]');await page.locator('dialog .mq-question').waitFor();
        assert.match(await page.locator('dialog .published-browse-nav').textContent(),/1 \/ 21/);
        await page.getByRole('button',{name:'Close',exact:true}).click();
        await page.locator('[data-remote-count-custom]').fill('5');
        await page.locator('[data-remote-count-custom]').dispatchEvent('change');
        await activate('[data-remote-units-start]');await page.getByRole('button',{name:'Practice',exact:false}).click();await activate('#noTimer');
        await page.waitForFunction(()=>state.screen==='quiz');
        assert.equal(await page.evaluate(()=>state.questions.length),5);
        assert.equal(await page.evaluate(()=>state.v2Entry.entries.length),21);
        await activate('#finish');await page.locator('#receipt').waitFor();
        assert.equal(await page.evaluate(()=>saved.filter(s=>s[0]==='answer').length),5);
        assert.equal(await page.evaluate(()=>saved.find(s=>s[0]==='session').at(-1).sources.length),21);
        assert.equal(await page.evaluate(()=>saved.filter(s=>s[0]==='answer').every(s=>s[2].contentVersionId===state.v2Entry.entryFor({id:s[2].questionId}).versionId)),true);
        await activate('#return');await page.waitForFunction(()=>state.remoteCatalog.progressStatus==='ready');
        assert.match(await page.locator('[data-remote-unit-select="1"] .unit-chip-meta').textContent(),/5\/21 answered/);
        await page.screenshot({path:'.local-reports/published-many-sources-'+(mobile?'mobile':'desktop')+'.png',fullPage:true});
        await page.evaluate(async()=>{
          const original=window.dbLoadV2History;
          const row=rows.find(r=>!saved.some(s=>s[0]==='answer'&&s[2].contentVersionId===r.versionId));
          const q=JSON.parse(new TextDecoder().decode(new Uint8Array(row.packRaw))).questions[0];
          window._manySourceWrong=q.id;
          window.dbLoadV2History=async()=>{const result=await original();result.answers.push({content_version_id:row.versionId,
            question_id:q.id,response:{formatVersion:2,contentVersionId:row.versionId,questionId:q.id,mode:'single',value:'a'},
            self_assessment:null,answered_at:'2026-01-01T00:00:00Z'});return result;};
          await loadRemotePracticeProgress();
        });
        await activate('[data-remote-practice-mode="weak"]');
        assert.match(await page.locator('.published-practice-status').textContent(),/1 wrong/);
        await activate('[data-remote-units-start]');await page.getByRole('button',{name:'Exam',exact:false}).click();await activate('#noTimer');
        await page.waitForFunction(()=>state.screen==='examQuiz');
        assert.equal(await page.evaluate(()=>state.questions.length===1&&state.questions[0].id===window._manySourceWrong),true);
        assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
        console.log('PASS '+(mobile?'mobile touch':'desktop')+' 21-paper unit → browse → 5-question practice/save/progress → weak exam; no hosted requests');
        await context.close();continue;
      }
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
      await page.locator('#modePickerModal').waitFor();
      await page.getByRole('button',{name:'Exam',exact:false}).click();await activate('#noTimer');
      await page.waitForFunction(()=>state.screen==='examQuiz');
      assert.deepEqual(await page.evaluate(()=>state.questions.map(q=>q.id)),['synthetic_Q001','synthetic_Q002']);
      assert.equal(await page.evaluate(()=>state.v2Attempt.state()),'active');
      assert.match(await page.evaluate(()=>{try{state.v2Attempt.feedback(state.questions[0].id);return 'leaked';}catch(e){return e.message;}}),/EXAM_FEEDBACK_LOCKED/);
      await activate('#return');
      await activate('#nav-back [data-remote-view="home"]');
      await activate('[data-remote-view="unitwise"]');
      await activate('[data-remote-view="units"]');
      await activate('[data-remote-units-none]');
      assert.equal(await page.locator('[data-remote-units-start]').isDisabled(),true);
      await activate('[data-remote-unit-select="1"]');
      assert.equal(await page.locator('[data-remote-unit-select="1"]').getAttribute('aria-pressed'),'true');
      assert.equal(await page.locator('.mode-row .mode-btn').count(),3);
      await page.locator('[data-remote-count-custom]').fill('1');
      await page.locator('[data-remote-count-custom]').dispatchEvent('change');
      await activate('[data-remote-browse-unit="1"]');
      await page.locator('dialog .mq-question').waitFor();
      assert.equal(await page.evaluate(()=>saved.length),0);
      assert.equal(await page.locator('dialog input:checked').count(),0);
      await page.getByRole('button',{name:'Reveal answer',exact:true}).click();
      assert.equal(await page.locator('dialog input:checked').count(),1);
      assert.equal(await page.locator('dialog input:checked').isDisabled(),true);
      await page.getByRole('button',{name:'Close',exact:true}).click();
      await page.screenshot({path:'.local-reports/published-practice-'+(mobile?'mobile':'desktop')+'.png',fullPage:true});
      await activate('[data-remote-units-start]');
      await page.getByRole('button',{name:'Practice',exact:false}).click();await activate('#noTimer');
      await page.waitForFunction(()=>state.screen==='quiz');
      assert.equal(await page.evaluate(()=>state.questions.length),1);
      assert.equal(await page.evaluate(()=>state.questions[0].unit),1);
      await activate('#finish');await page.locator('#receipt').waitFor();
      assert.equal(await page.evaluate(()=>saved.filter(s=>s[0]==='answer').length),1);
      await activate('#return');
      await page.waitForFunction(()=>state.remoteCatalog.progressStatus==='ready');
      assert.match(await page.locator('[data-remote-unit-select="1"] .unit-chip-meta').textContent(),/1\/2 answered/);
      await activate('[data-remote-units-all]');
      // Synthetic wrong response for the exact paper version. No real backend.
      await page.evaluate(()=>{
        const original=window.dbLoadV2History;
        window.dbLoadV2History=async()=>{const result=await original();result.answers.push({content_version_id:rows[1].versionId,
          question_id:'synthetic_Q002',response:{formatVersion:2,contentVersionId:rows[1].versionId,questionId:'synthetic_Q002',mode:'single',value:'a'},
          self_assessment:null,answered_at:'2026-01-01T00:00:00Z'});return result;};
        return loadRemotePracticeProgress();
      });
      await activate('[data-remote-practice-mode="weak"]');
      assert.match(await page.locator('.published-practice-status').textContent(),/1 wrong/);
      await activate('[data-remote-units-start]');
      await page.getByRole('button',{name:'Exam',exact:false}).click();await activate('#noTimer');
      await page.waitForFunction(()=>state.screen==='examQuiz');
      assert.deepEqual(await page.evaluate(()=>state.questions.map(q=>q.id)),['synthetic_Q002']);
      await activate('#return');
      await activate('#nav-back [data-remote-view="unitwise"]');
      await activate('[data-remote-view="targets"]');
      assert.equal(await accent('[data-remote-view="targetNormal"]'),'#43d7ff');
      assert.equal(await accent('[data-remote-view="targetHard"]'),'#f87171');
      await activate('[data-remote-view="targetHard"]');
      assert.equal(await page.locator('.published-practice-setup').evaluate(el=>getComputedStyle(el).getPropertyValue('--unit-accent').trim()),'#f87171');
      await activate('[data-remote-practice-mode="smart"]');
      await activate('[data-remote-units-start]');await activate('#noTimer');
      await page.waitForFunction(()=>state.screen==='quiz');
      assert.deepEqual(await page.evaluate(()=>state.questions.map(q=>q.id)),['synthetic_Q005']);
      await activate('#return');
      await page.screenshot({path:'.local-reports/published-menu-'+(mobile?'mobile':'desktop')+'.png',fullPage:true});
      if(process.env.MORA_MULTI_UNITS==='1'){
        await page.reload();await page.locator('[data-remote-view="unitwise"]').waitFor();
        await activate('[data-remote-view="unitwise"]');await activate('[data-remote-view="units"]');
        await activate('[data-remote-units-none]');await activate('[data-remote-unit-select="2"]');
        assert.match(await page.locator('[data-remote-unit-select="2"] .unit-chip-meta').textContent(),/0\/2 answered/);
        await activate('[data-remote-units-start]');await page.getByRole('button',{name:'Practice',exact:false}).click();await activate('#noTimer');
        await page.waitForFunction(()=>state.screen==='quiz');
        assert.deepEqual(await page.evaluate(()=>state.questions.map(q=>q.id).sort()),['synthetic_Q001','synthetic_Q002']);
        await activate('#finish');await page.locator('#receipt').waitFor();await activate('#return');
        await page.waitForFunction(()=>state.remoteCatalog.progressStatus==='ready');
        assert.match(await page.locator('[data-remote-unit-select="2"] .unit-chip-meta').textContent(),/2\/2 answered/);
        assert.match(await page.locator('[data-remote-unit-select="1"] .unit-chip-meta').textContent(),/1\/2 answered/);
        await page.evaluate(async()=>{saved.length=0;await loadRemotePracticeProgress();});
        await activate('[data-remote-units-all]');await activate('[data-remote-units-start]');
        await page.getByRole('button',{name:'Practice',exact:false}).click();await activate('#noTimer');
        await page.waitForFunction(()=>state.screen==='quiz');
        assert.deepEqual(await page.evaluate(()=>state.questions.map(q=>q.id).sort()),['synthetic_Q001','synthetic_Q002','synthetic_Q003']);
        await activate('#finish');await page.locator('#receipt').waitFor();
        assert.equal(await page.evaluate(()=>saved.filter(s=>s[0]==='answer').length),3);
        assert.equal(await page.evaluate(()=>saved.filter(s=>s[0]==='answer'&&s[2].questionId==='synthetic_Q001').length),1);
        console.log('PASS secondary-topic selection → shared progress in both topics → combined selection without duplicate questions/saves');
      }
      if(process.env.MORA_SPLIT_MEMBERSHIPS==='1'){
        await page.reload();await page.locator('[data-remote-view="unitwise"]').waitFor();
        await activate('[data-remote-view="unitwise"]');await activate('[data-remote-view="units"]');
        await activate('[data-remote-units-none]');await activate('[data-remote-unit-select="2"]');
        assert.match(await page.locator('[data-remote-unit-select="2"] .unit-chip-meta').textContent(),/0\/3 answered/);
        assert.match(await page.locator('.published-practice-status').textContent(),/3 unseen of 3/);
        await activate('[data-remote-browse-unit="2"]');await page.locator('dialog .mq-question').waitFor();
        assert.match(await page.locator('dialog .published-browse-nav').textContent(),/1 \/ 3/);
        await page.getByRole('button',{name:'Close',exact:true}).click();
        await activate('[data-remote-units-start]');await page.getByRole('button',{name:'Practice',exact:false}).click();await activate('#noTimer');
        await page.waitForFunction(()=>state.screen==='quiz');
        assert.deepEqual(await page.evaluate(()=>state.questions.map(q=>q.id).sort()),['synthetic_Q001','synthetic_Q002','synthetic_Q003']);
        assert.equal(await page.evaluate(()=>state.v2Entry.entryFor(state.questions.find(q=>q.id==='synthetic_Q001')).versionId),await page.evaluate(()=>rows[1].versionId));
        await activate('#finish');await page.locator('#receipt').waitFor();await activate('#return');
        await page.waitForFunction(()=>state.remoteCatalog.progressStatus==='ready');
        assert.match(await page.locator('[data-remote-unit-select="2"] .unit-chip-meta').textContent(),/3\/3 answered/);
        assert.match(await page.locator('.published-practice-status').textContent(),/0 unseen of 3/);
        await page.evaluate(async()=>{saved.length=0;await loadRemotePracticeProgress();});
        await activate('[data-remote-units-all]');await activate('[data-remote-units-start]');
        await page.getByRole('button',{name:'Practice',exact:false}).click();await activate('#noTimer');
        await page.waitForFunction(()=>state.screen==='quiz');
        assert.equal(await page.evaluate(()=>state.questions.length),3);
        assert.deepEqual(await page.evaluate(()=>state.questions.find(q=>q.id==='synthetic_Q001').unitKeys),[1,2]);
        await activate('#finish');await page.locator('#receipt').waitFor();
        assert.equal(await page.evaluate(()=>saved.filter(s=>s[0]==='answer').length),3);
        console.log('PASS differing topic copies → consistent counts/browse → original version saves → combined practice');
      }
      if(process.env.MORA_MANIFEST_UNITS==='1'){
        await page.reload();await page.waitForFunction(()=>state.remoteCatalog?.progressStatus==='ready');
        const directory=path.join(__dirname,'fixtures/published-client-v114');
        const provenance=require(path.join(directory,'provenance.json'));
        for(const name of Object.keys(provenance.files))await page.addScriptTag({path:path.join(directory,name)});
        const legacy=await page.evaluate(async()=>{
          const row=rows.find(r=>r.scope.bucket==='pastPaper'&&r.scope.entryId==='paper_2024');
          const pack=JSON.parse(new TextDecoder().decode(new Uint8Array(row.packRaw)));
          const entry=await MoraPublishedContent.loadVersion(row.scope,row.versionId,window._devV2Transport);
          const saved=[],attempt=MoraV2Attempt.create({moduleKey:'synthetic',contentVersionId:entry.versionId,ownerId:null,
            questions:entry.attemptQuestions(),mode:'practice',saveAnswer:async(_m,response,_a,meta)=>{saved.push(response);return meta.operationId;},
            saveSession:async(_m,_v,_mode,_summary,_time,meta)=>meta.operationId});
          for(const q of entry.questions)attempt.setAnswer(q.id,'b');attempt.complete();await attempt.persist();
          const result={hasManifestTopics:!!entry.manifest.questionUnits,
            hasInlineTopics:pack.questions.some(q=>Object.hasOwn(q,'unitKeys')),
            hasRestoredTopics:entry.questions.some(q=>Object.hasOwn(q,'unitKeys')),
            correct:attempt.feedback(entry.questions[0].id).correct,saves:saved.length,
            versionsMatch:saved.every(response=>response.contentVersionId===row.versionId)};
          entry.release();return result;
        });
        assert.deepEqual(legacy,{hasManifestTopics:true,hasInlineTopics:false,hasRestoredTopics:false,correct:true,saves:2,versionsMatch:true});
        console.log('PASS frozen v114 loader/schema/grader/attempt opens the same manifest-topic bytes and saves the original version');
      }
      assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'menu fits viewport');
      console.log('PASS '+(mobile?'mobile touch':'desktop')+' full setup → browse/no-save → custom-count practice/save/progress → weak exam → smart target; no hosted requests');
      await context.close();
    }
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
