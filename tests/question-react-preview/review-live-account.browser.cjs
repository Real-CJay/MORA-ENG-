const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.MORA_PLAYWRIGHT_MODULE ??
  path.join(process.env.USERPROFILE, '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright-core'));

const base = 'http://127.0.0.1:4280';
const output = '.local-reports/live-account-v200';
const viewports = [[732, 774], [1440, 900], [1920, 997], [1246, 774], [1024, 768], [390, 844], [360, 800]];

async function fixture(page) {
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== base) return route.abort();
    if (url.pathname.startsWith('/subject_data/')) return route.fulfill({ contentType:'text/javascript', body:'' });
    return route.continue();
  });
  await page.addInitScript(() => {
    const user = {
      id: '00000000-0000-4000-8000-000000000111',
      email: 'student@example.test', user_metadata:{ display_name:'Synthetic Student' }, created_at:new Date().toISOString()
    };
    const session = { user, access_token:'synthetic' };
    const calls = window.accountFixtureCalls = [];
    window.accountFixtureCase = 'ready';
    const questions = Array.from({length:5},(_,index)=>({
      id:`you-sample-${index+1}`, unit:1, text:`Synthetic question ${index+1}`, opts:['A','B'], ans:0, year:'Sample'
    }));
    window.MORA_SUBJECT_CHUNKS = { materials:{pastUnit:questions} };
    let flags=questions.map(question=>({subject:'materials',question_id:question.id}));
    const practice = [{ user_id:user.id, subject:'materials', app_mode:innerWidth===732?'practice':'fullpaper', score:4, total:5,
      time_taken:90, completed_at:new Date().toISOString() }];
    const v2 = { operation_id:'00000000-0000-4000-8000-000000000333',module_key:'materials',app_mode:'fullpaper',
      client_automatic_correct:1,client_automatic_total:2,time_taken:40,completed_at:practice[0].completed_at };
    let profile = { id:user.id, display_name:'Synthetic Student', created_at:user.created_at };
    window.setFixtureAdmin = value => { profile = { ...profile, is_admin:value }; };
    let intake = null;
    let department = null;
    let intakeGate = Promise.resolve();
    window.holdFixtureIntake = () => { intakeGate = new Promise(resolve => { window.releaseFixtureIntake = resolve; }); };
    window.setFixtureDepartment = value => { department = value; };
    function query(table) {
      let readOne = false;
      let deleting = false;
      let counting = false;
      let patch, fields;
      const filters = new Map();
      const chain = {
        select:(columns,options)=>{fields=columns;counting=options?.head===true;return chain;}, eq:(field,value)=>{filters.set(field,value);return chain;},
        order:()=>chain, range:()=>chain, in:()=>chain, limit:()=>chain,
        gt:()=>chain, gte:()=>chain, lte:()=>chain, filter:()=>chain, insert:()=>chain, upsert:()=>chain,
        update:values=>{patch=values;return chain;}, delete:()=>{deleting=true;return chain;},
        single:()=>{readOne=true;return chain;}, maybeSingle:()=>{readOne=true;return chain;},
        then(resolve,reject) {
          const state=window.accountFixtureCase;
          if (table==='quiz_sessions'&&state==='error') return Promise.resolve({data:null,error:{message:'Synthetic history unavailable'}}).then(resolve,reject);
          if (table==='user_flags'&&deleting) {
            flags=flags.filter(row=>row.question_id!==filters.get('question_id'));
            return Promise.resolve({data:null,error:null}).then(resolve,reject);
          }
          if (table==='user_profiles' && patch) profile = { ...profile, ...patch };
          const rows = {
            user_profiles: [profile],
            quiz_sessions:state==='empty'?[]:state==='manual'?practice.map(row=>({...row,score:0,total:0,manual_total:2,manual_completed:1})):practice,
            v2_quiz_sessions:state==='review'?[v2]:[],
            user_flags:flags.filter(row=>!filters.has('subject')||row.subject===filters.get('subject')),
            question_performance:[{subject:'materials',question_id:questions[0].id,correct_count:1,incorrect_count:1}],
            smart_attempt_history:table==='smart_attempt_history'&&filters.get('module_key')==='materials'?[{
              operation_id:'00000000-0000-4000-8000-000000000222',module_key:'materials',occurred_at:practice[0].completed_at,
              answers:[{versionId:window.MoraSmart.version(questions[0]),questionId:questions[0].id,correct:false}]
            }]:[],
            student_intakes:intake ? [{ batch:intake, ...(fields?.split(',').includes('department') ? { department } : {}) }] : [],
          }[table] || [];
          const result = { data:counting?null:readOne?rows[0]??null:rows, count:counting?rows.length:null,error:null };
          return (table==='student_intakes' ? intakeGate.then(()=>result) : Promise.resolve(result)).then(resolve,reject);
        }
      };
      return chain;
    }
    window.supabase = { createClient() {
      return {
        from:query,
        rpc: async (name,args) => {
          if(name==='load_v2_attempt_review' && args.p_session_id===v2.operation_id) {
            return {data:{session:v2,total:1,answers:[{position:1,response:{questionId:'synthetic-receipt-question',value:'Synthetic saved answer'}}]},error:null};
          }
          if (name==='set_student_intake') {
            calls.push([name,args.p_batch]);
            intake ||= args.p_batch;
            return { data:intake,error:null };
          }
          return { data:[],error:null };
        },
        auth:{
          getSession:async()=>({data:{session:null},error:null}),
          onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}}),
          signUp:async input=>{calls.push(['signup',input.options.data]);return {data:{user,session:null},error:null};},
          signInWithPassword:async ({password})=>password==='bad-demo'
            ? {data:null,error:{message:'Invalid login credentials',status:400}}
            : {data:{user,session},error:null},
          resetPasswordForEmail:async email=>{calls.push(['recovery',email]);await new Promise(resolve=>setTimeout(resolve,600));return {data:{},error:null};}
        },
        functions:{invoke:async()=>({data:null,error:null})}
      };
    } };
  });
}

async function review(browser, [width,height]) {
  const mobile=width<500;
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,isMobile:mobile,hasTouch:mobile,serviceWorkers:'block'});
  try {
    const page=await context.newPage();
    const failures=[];
    page.on('pageerror', error=>failures.push(error.message));
    await fixture(page);
    await page.goto(base+'/analytics');
    const button = name => page.getByRole('button',{name,exact:true});
    const snapshots=[];
    async function capture(surface,state,area) {
      const observations=await area.evaluate(async el=>{
        const style=getComputedStyle(el);
        const faces=await document.fonts.load('400 16px "Mora Inter"');
        const canvas=el.getBoundingClientRect().width>0 && getComputedStyle(document.body).backgroundColor==='rgb(255, 255, 255)'?'#FFFFFF':'other';
        const header = document.querySelector('.nav-bar');
        const headerCanvas = getComputedStyle(header).backgroundColor === 'rgb(255, 255, 255)' ? '#FFFFFF' : 'other';
        const adminTabVisible = !!document.querySelector('#desktopMainNav [data-desktop-destination=admin]')?.getClientRects().length;
        return {canvas,headerCanvas,adminTabVisible,uiFont:style.fontFamily.split(',')[0].replaceAll('"','').trim(),
          fontLoaded:faces.length>0 && faces.every(face=>face.status==='loaded'),
          noPageOverflow:document.documentElement.scrollWidth <= innerWidth};
      });
      assert.equal(observations.canvas,'#FFFFFF');
      assert.equal(observations.uiFont,'Mora Inter');
      assert.ok(observations.fontLoaded&&observations.noPageOverflow, `${surface}/${state}: ${JSON.stringify(observations)}`);
      const file=`${output}/${surface}-${state}-${width}x${height}.png`;
      await page.screenshot({ path:file,animations:'disabled' });
      snapshots.push({ surface,state,viewport:[width,height],file,observations });
    }
    await page.locator('#app .mora-account').getByRole('button',{name:'Sign in',exact:true}).click();
    const account=page.getByRole('dialog',{name:'Mora account'});
    await account.getByRole('heading',{name:'Welcome back'}).waitFor();
    await capture('account','ready',account);
    await account.getByLabel('Email',{exact:true}).fill('student@example.test');
    await account.getByLabel('Password',{exact:true}).fill('bad-demo');
    await account.locator('form').getByRole('button',{name:'Sign in',exact:true}).click();
    await account.getByRole('alert').waitFor();
    await capture('account','error',account);
    await account.getByRole('button',{name:'Forgot password?'}).click();
    await account.getByRole('button',{name:'Send reset link'}).click();
    await account.getByRole('button',{name:'Please wait…'}).waitFor();
    if (width===1440) await capture('account','loading',account);
    await account.getByText('Reset link sent. Check your inbox.').waitFor();
    await account.getByRole('button',{name:'Back to sign in'}).click();
    await account.getByRole('button',{name:'Create account',exact:true}).click();
    await account.getByLabel('Display name').fill('Synthetic Student');
    await account.getByLabel('Password',{exact:true}).fill('test-only-secret');
    await account.getByLabel('Confirm password').fill('test-only-secret');
    await account.getByLabel('Your intake batch').selectOption('Batch 24');
    await capture('account','form-dialog',account);
    await account.locator('form').getByRole('button',{name:'Create account',exact:true}).click();
    await account.getByText(/Account created. Check your email/).waitFor();
    assert.deepEqual(await page.evaluate(()=>window.accountFixtureCalls),[
      ['recovery','student@example.test'],
      ['signup',{display_name:'Synthetic Student',intake_batch:24}]
    ]);
    await account.getByRole('button',{name:'Sign in',exact:true}).first().click();
    await account.getByLabel('Password',{exact:true}).fill('test-only-secret');
    await page.evaluate(()=>window.holdFixtureIntake());
    await account.locator('form').getByRole('button',{name:'Sign in',exact:true}).click();
    const you=page.locator('#app .mora-account').getByRole('main');
    const loading=you.getByRole('status').filter({hasText:'Loading your study activity'});
    await loading.waitFor();
    const card=you.locator('.you-loading-shape').last();
    await card.waitFor();
    assert.deepEqual(await card.evaluate(el=>{
      const css=getComputedStyle(el);
      return [css.backgroundColor,css.animationName,el.closest('[aria-hidden=true]')!==null];
    }),['rgb(240, 240, 241)','none',true]);
    assert.equal(await loading.evaluate(el=>getComputedStyle(el).clipPath),'inset(50%)');
    await page.locator('#authToast').waitFor({state:'hidden'});
    await capture('you','loading',card);
    await page.evaluate(()=>window.releaseFixtureIntake());
    const prompt = page.getByRole('dialog',{name:'Choose your intake batch'});
    await prompt.getByRole('button',{name:'Skip for now'}).click();
    await loading.waitFor({state:'hidden'});
    await you.getByRole('heading',{name:'Synthetic Student'}).waitFor();
    await you.getByRole('heading',{name:'Flagged questions (5)'}).waitFor();
    await you.getByRole('button',{name:'Start Smart Practice'}).waitFor();
    const profileDetails = you.locator('header h1 + p');
    assert.equal(await profileDetails.count(),0);
    assert.equal(await you.getByText(/^Synthetic question [1-5]$/).count(),3);
    await capture('you','ready',you);
    await button('Detailed view').click();
    const flags=page.getByRole('dialog',{name:'Flagged questions'});
    assert.equal(await flags.getByText(/^Synthetic question [1-5]$/).count(),5);
    await flags.getByRole('button',{name:'Clear flag',exact:true}).last().click();
    await flags.getByRole('heading',{name:'All flagged questions (4)'}).waitFor();
    await page.keyboard.press('Escape');
    await flags.waitFor({state:'hidden'});
    const activity=you.getByRole('region',{name:'Learning activity'});
    for (const period of ['Month','Year','All time','Week']) {
      const filter=activity.getByRole('button',{name:period,exact:true});
      await filter.click();
      assert.equal(await filter.getAttribute('aria-pressed'),'true');
    }
    const bar=activity.getByRole('button',{name:/5 questions, 80% correct/});
    if (mobile) await bar.tap();
    else await bar.hover();
    await activity.getByText(/· 5 questions · 80% correct/).waitFor();
    await capture('you','period-change',you);
    await button('Modules & Papers').click();
    await you.getByRole('heading',{name:'Module mastery'}).waitFor();
    await you.getByText('80%',{exact:true}).last().waitFor();
    await capture('you','modules',you);
    const measure = () => you.evaluate(el => {
      const viewport = document.documentElement;
      const round = value => Math.round(value * 100) / 100;
      const coords = node => {
        const { left, width } = node.getBoundingClientRect();
        return [round(left), round(width)];
      };
      return {
        scrolls: viewport.scrollHeight > viewport.clientHeight,
        documentHeight: viewport.scrollHeight,
        gutter: round(window.innerWidth - document.body.getBoundingClientRect().width),
        anchors: [coords(document.querySelector('.nav-bar')), coords(document.querySelector('.mora-brand-logo')),
          coords(el.getElementsByTagName('nav')[0]),coords(el.getElementsByTagName('section')[0])]
      };
    });
    const shortTab = await measure();
    await button('Leaderboards').click();
    await you.getByRole('heading',{name:'Milestones',exact:true}).waitFor();
    await page.getByText('Batch rankings are not available yet.').waitFor();
    const longTab = await measure();
    if (width === 732) {
      await capture('you','long-tab',you);
      console.log('732px scrollbar check', JSON.stringify({shortTab,longTab}));
      assert.equal(shortTab.scrolls,false);
      assert.equal(longTab.scrolls,true);
      assert.ok(longTab.gutter>0,'Use a visible desktop scrollbar for the split-width test');
    }
    assert.deepEqual(longTab.anchors,shortTab.anchors);
    await button('Modules & Papers').click();
    await you.getByRole('heading',{name:'Module mastery'}).waitFor();
    assert.deepEqual((await measure()).anchors,shortTab.anchors);

    const toggle = button('Open menu');
    await toggle.click();
    const panel = page.locator('#moraHeaderMenuPanel');
    const settings = panel.getByRole('button',{name:'Settings',exact:true});
    await settings.waitFor();
    await capture('shell','ready',settings);
    for (const action of ['Settings','About','Help','Log out']) {
      const style = await panel.getByRole('button',{name:action,exact:true}).evaluate(el=>{
        const css=getComputedStyle(el);
        return [css.fontFamily.split(',')[0].replaceAll('"',''),css.fontSize,css.lineHeight,css.fontWeight,el.offsetHeight];
      });
      assert.deepEqual(style,['Mora Inter','16px','24px','400',48]);
    }
    await page.keyboard.press('Escape');
    assert.equal(await toggle.evaluate(el=>el===document.activeElement),true);
    await toggle.press('Enter');
    assert.equal(await settings.evaluate(el=>el===document.activeElement && el.matches(':focus-visible')),true);
    await settings.click();
    const menuDialog = page.getByRole('dialog',{name:'Settings'});
    await menuDialog.getByRole('button',{name:'Close',exact:true}).click();

    if(width===1440) {
      await page.evaluate(()=>setThemePreference('dark'));
      assert.equal(await page.evaluate(()=>getThemePreference()),'dark');
      await toggle.click();
      await capture('shell','saved-theme',settings);
      await page.keyboard.press('Escape');
      await page.evaluate(async()=>{
        window.setFixtureAdmin(true);
        await loadUserProfile();
        renderAuthPill();
      });
      await button('Admin').waitFor();
      await page.evaluate(async()=>{
        window.setFixtureAdmin(false);
        await loadUserProfile();
        renderAuthPill();
      });
      await button('Admin').waitFor({state:'hidden'});
      await toggle.click();
      await capture('shell','role-change',settings);
      await page.keyboard.press('Escape');
      await button('Leaderboards').click();
      await you.getByRole('heading',{name:'Milestones',exact:true}).scrollIntoViewIfNeeded();
      await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
      await toggle.click();
      assert.ok(await page.evaluate(()=>scrollY>0));
      await capture('shell','scroll',settings);
      await page.keyboard.press('Escape');
      await button('Modules & Papers').click();
    }
    await you.getByRole('button',{name:/Materials Science.*completed attempts/}).click();
    const mastery=page.getByRole('dialog',{name:'Module mastery'});
    const coverage=mastery.getByRole('progressbar',{name:/Materials Science question coverage/});
    await coverage.waitFor();
    assert.equal(await coverage.evaluate(el=>el.position),1/5);
    await page.keyboard.press('Escape');
    await mastery.waitFor({state:'hidden'});
    await button('Leaderboards').click();
    await button('Choose your intake batch').click();
    await prompt.getByRole('combobox').selectOption('23');
    await prompt.getByRole('button',{name:'Save batch'}).click();
    await you.getByText('Batch 23',{exact:true}).waitFor();
    assert.equal(await profileDetails.locator('span').count(),1);
    assert.deepEqual(await page.evaluate(()=>window.accountFixtureCalls.at(-1)),['set_student_intake',23]);
    await page.evaluate(()=>{
      window.setFixtureDepartment('  Electronic and Telecommunication Engineering  ');
      window.MoraYou.unmount();
      renderApp();
    });
    const department=you.getByText('Electronic and Telecommunication Engineering',{exact:true});
    await department.waitFor();
    assert.equal(await department.textContent(),'Electronic and Telecommunication Engineering');
    assert.equal(await profileDetails.locator('span').count(),2);
    assert.equal(await you.getByText('University of Moratuwa',{exact:true}).count(),0);
    await capture('you','profile-details',you);
    const visit = url => page.evaluate(pathname => {
      history.pushState({},'',pathname);
      window.dispatchEvent(new PopStateEvent('popstate'));
    },url);
    for (const [url, heading] of [
      ['/achievements','Milestones'], ['/leaderboards','Leaderboards'], ['/stats','Learning activity'],
      ['/weak-areas','Most Attention Needed'], ['/history','Quiz history'], ['/profile','Profile settings']
    ]) {
      await visit(url);
      await you.getByRole('heading',{name:heading,exact:true}).waitFor();
      assert.equal(await page.locator('#desktopSectionNav').evaluate(el=>el.hidden && !el.children.length),true);
      assert.equal(await page.locator('#app .lp-page').count(),0);
      assert.equal(await you.getByRole('navigation',{name:'You sections'}).getByRole('button').count(),3);
      if (['/achievements','/profile','/history'].includes(url)) await capture('you',url.slice(1),you);
    }
    await you.getByLabel('Display name',{exact:true}).fill('Updated Synthetic Student');
    await button('Save profile').click();
    await you.getByText('Profile saved.',{exact:true}).waitFor();
    await you.getByRole('heading',{name:'Updated Synthetic Student'}).waitFor();
    await button('← Overview').click();
    await you.getByRole('heading',{name:'Learning activity'}).waitFor();

    if(width===1440) {
      await page.evaluate(()=>{
        window.accountFixtureCase='review';
        _learningSnapshotCache=null;
        window.MoraYou.unmount();
        renderApp();
      });
      await button('Modules & Papers').click();
      await you.getByRole('listitem').filter({hasText:'1/2 correct'}).getByRole('button',{name:'Review',exact:true}).click();
      await you.getByRole('heading',{name:'Quiz history',exact:true}).waitFor();
      await page.getByText('Synthetic saved answer',{exact:true}).waitFor();
      await capture('you','saved-response',you);
      await button('← Overview').click();
      for(const [synthetic,state,expected] of [
        ['empty','empty','No learning activity in this period.'],
        ['error','error','Your study progress could not load.'],
        ['manual','manual-only','Written work completed: 1/2']
      ]) {
        await page.evaluate(value=>{
          window.accountFixtureCase=value;
          _learningSnapshotCache=null;
          window.MoraYou.unmount();
          renderApp();
        },synthetic);
        const surface=page.locator('#app .mora-account');
        await surface.getByText(expected,{exact:true}).scrollIntoViewIfNeeded();
        await capture('you',state,surface.getByText(expected,{exact:true}));
      }
      await page.evaluate(()=>{
        window.accountFixtureCase='ready';
        _learningSnapshotCache=null;
        window.MoraYou.unmount();
        renderApp();
      });
      await button('Start Smart Practice').click();
      await page.locator('#timerModalBox').waitFor({state:'visible'});
      assert.equal(await page.evaluate(()=>_pathQuizStart?.smart),true);
      await page.getByRole('button',{name:'Cancel quiz start'}).click();
      await page.evaluate(()=>navigateDesktopPage('analytics'));
      await button('Detailed view').click();
      await page.getByRole('dialog',{name:'Flagged questions'}).getByRole('button',{name:'Practice →',exact:true}).first().click();
      await page.waitForFunction(()=>state.screen==='quiz'&&state.questions.length===1&&state.questions[0].id==='you-sample-1');
    }
    assert.deepEqual(failures,[]);
    console.log(`Brave ${width}×${height}: actual routes, real UI, synthetic auth and study responses passed`);
    return snapshots;
  } finally {
    await context.close();
  }
}

(async()=>{
  fs.mkdirSync(output,{recursive:true});
  const browser=await chromium.launch({
    executablePath:process.env.MORA_BRAVE_PATH??'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe',
    headless:true,
    ignoreDefaultArgs:['--hide-scrollbars']
  });
  try {
    const captures=[];
    for(const size of viewports) captures.push(...await review(browser,size));
    const fallback = await browser.newPage({serviceWorkers:'block'});
    try {
      await fixture(fallback);
      await fallback.route('**/account.min.js?*',route=>route.abort());
      await fallback.goto(base+'/achievements');
      await fallback.getByRole('heading',{name:'You could not load'}).waitFor();
      assert.equal(await fallback.locator('#desktopSectionNav').evaluate(el=>el.hidden),true);
      await fallback.evaluate(()=>showAuthModal('login'));
      await fallback.getByRole('heading',{name:'Sign in could not load'}).waitFor();
      assert.equal(await fallback.locator('#authModal input').count(),0);
    } finally { await fallback.close(); }
    fs.writeFileSync(`${output}/browser-observations.json`,JSON.stringify(captures,null,2));
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
