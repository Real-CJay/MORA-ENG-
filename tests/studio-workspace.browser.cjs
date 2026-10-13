// Explicit synthetic harness; real banks and hosted services are never contacted.
const assert=require('node:assert/strict');
const {chromium}=require(process.argv[2]||'playwright');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{for(const mobile of [false,true]){
  // Crop creation is desktop-sized; this suite verifies recovery, not mobile crop layout.
  const context=await browser.newContext({viewport:{width:1280,height:900},isMobile:mobile,hasTouch:mobile});
  const page=await context.newPage(),errors=[],writes=[];
  const openRecovery=()=>page.getByText('Local workspace recovery',{exact:true}).evaluate(summary=>{summary.parentElement.open=true;});
  page.on('pageerror',e=>errors.push(e.message));page.on('dialog',dialog=>dialog.accept());
  await page.route('**/*',route=>{
   const request=route.request(),url=request.url();
   if(url.includes('cdnjs.cloudflare.com/ajax/libs/pdf.js/'))return route.fulfill({contentType:'text/javascript',body:
    `window.pdfjsLib={GlobalWorkerOptions:{},getDocument:()=>({promise:Promise.resolve({numPages:1,destroy(){},getPage:async()=>({getViewport:({scale})=>({width:240*scale,height:200*scale}),render:({canvasContext:c})=>{c.fillStyle='#56aaff';c.fillRect(0,0,480,400);return {promise:Promise.resolve(),cancel(){}};}})})})};`});
   if(!url.startsWith('http://127.0.0.1:4199/')&&!url.startsWith('blob:http://127.0.0.1:4199/'))return route.abort();
   if(request.method()!=='GET')writes.push(url);return route.continue();
  });
  await page.goto('http://127.0.0.1:4199/content-upload-test');
  await page.locator('#studio-semesterId:not([disabled])').waitFor();
  await page.locator('#studio-semesterId').selectOption('sem1');await page.locator('#studio-moduleKey').selectOption('math');
  await page.locator('#studio-entryId').selectOption('unit_math_one');
  const pack={schemaVersion:2,subject:'math',bucket:'pastUnit',stimuli:{},images:{synthetic_recovery:{src:'synthetic_recovery.png'}},
   questions:[{id:'__dev_synthetic_studio_recovery',source:{order:1,qno:'1'},type:'mcq',unit:1,
    body:[{type:'text',value:'Synthetic recovery check'},{type:'image',assetId:'synthetic_recovery'}],
    options:[{label:'a',body:[{type:'text',value:'One'}]},{label:'b',body:[{type:'text',value:'Two'}]}],answer:{mode:'single',value:'b'}}]};
  await page.locator('[name="full_json"]').fill(JSON.stringify(pack));
  await page.getByRole('button',{name:'Validate full JSON & open cropping',exact:true}).click();
  await page.locator('input[type="file"]').setInputFiles({name:'synthetic-recovery.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF synthetic stub')});
  const canvas=page.locator('canvas').first();await canvas.scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>document.querySelector('canvas')?.width===480);
  const rect=await canvas.boundingBox();await page.mouse.move(rect.x+10,rect.y+10);await page.mouse.down();
  await page.mouse.move(rect.x+80,rect.y+80);await page.mouse.up();
  await page.getByRole('button',{name:'Save Crop',exact:true}).click();
  await page.getByText('All images cropped! Proceed to Tab 5.',{exact:true}).waitFor();
  await openRecovery();await page.getByRole('button',{name:'Save now',exact:true}).click();
  await page.getByText('Saved locally on this device.',{exact:true}).waitFor();
  const before=await page.locator('img').first().getAttribute('src');assert.ok(before.startsWith('blob:'));
  if(mobile)await page.setViewportSize({width:390,height:844});
  await page.reload();await openRecovery();
  await page.getByRole('button',{name:'Restore',exact:true}).click();
  await page.getByText('Local copy rechecked against the current curriculum. No upload or publication was resumed.',{exact:true}).waitFor();
  await page.getByText('All images cropped! Proceed to Tab 5.',{exact:true}).waitFor();
  const restored=page.locator('img').first();assert.notEqual(await restored.getAttribute('src'),before);
  await restored.evaluate(img=>img.decode());assert.equal(await page.locator('input[type="file"]').evaluate(el=>el.files.length),0);
  assert.match(await page.locator('#host').textContent(),/Reselect the source PDF/);
  assert.deepEqual(writes,[]);assert.deepEqual(errors,[]);
  await page.screenshot({path:'.local-reports/studio-recovery-'+(mobile?'mobile':'desktop')+'.png',fullPage:true});
  await openRecovery();
  await page.getByRole('button',{name:'Delete local copy',exact:true}).click();
  await page.getByText('Local copy deleted. Autosave paused; Save as new workspace to retain the current in-memory work.',{exact:true}).waitFor();
  await page.reload();await openRecovery();
  assert.equal(await page.getByRole('button',{name:'Restore',exact:true}).count(),0);
  console.log('PASS '+(mobile?'mobile':'desktop')+' import → crop PNG → local save → reload → restore/revalidate → local delete; no hosted/upload writes');
  await context.close();
 }}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
