// Explicit synthetic harness; real banks and hosted services are never contacted.
const assert=require('node:assert/strict');
const {chromium}=require(process.argv[2]||'playwright');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 try{for(const width of (process.env.MORA_CROP_WIDTHS||'1280,768,390,320').split(',').map(Number)){
  const mobile=width<800;
  const context=await browser.newContext({viewport:{width,height:900},isMobile:mobile,hasTouch:mobile});
  const page=await context.newPage(),errors=[],writes=[],externalRequests=[];
  const openRecovery=()=>page.getByText('Local workspace recovery',{exact:true}).evaluate(summary=>{summary.parentElement.open=true;});
  page.on('pageerror',e=>errors.push(e.message));page.on('dialog',dialog=>dialog.accept());
  await page.route('**/*',route=>{
   const request=route.request(),url=request.url();
   if(url.includes('cdnjs.cloudflare.com/ajax/libs/pdf.js/'))return route.fulfill({contentType:'text/javascript',body:
    `window.pdfjsLib={GlobalWorkerOptions:{},getDocument:()=>({promise:Promise.resolve({numPages:1,destroy(){},getPage:async()=>({getViewport:({scale})=>({width:240*scale,height:200*scale}),render:({canvasContext:c})=>{c.fillStyle='#56aaff';c.fillRect(0,0,480,400);return {promise:Promise.resolve(),cancel(){}};}})})})};`});
   if(url.startsWith('https://fonts.googleapis.com/'))return route.fulfill({contentType:'text/css',body:''});
   if(!url.startsWith('http://127.0.0.1:4199/')&&!url.startsWith('blob:http://127.0.0.1:4199/')){externalRequests.push(url);return route.abort();}
   if(request.method()!=='GET')writes.push(url);return route.continue();
  });
  await page.goto('http://127.0.0.1:4199/content-upload-test');
  await page.locator('#studio-semesterId:not([disabled])').waitFor();
  await page.locator('#studio-semesterId').selectOption('sem1');await page.locator('#studio-moduleKey').selectOption('math');
  await page.locator('#studio-entryId').selectOption('unit_math_one');
  const assetId='synthetic_recovery_with_a_long_asset_identifier_to_check_narrow_screen_wrapping';
  const pack={schemaVersion:2,subject:'math',bucket:'pastUnit',stimuli:{},images:{[assetId]:{src:assetId+'.png'}},
   questions:[{id:'__dev_synthetic_studio_recovery',source:{order:1,qno:'1'},type:'mcq',unit:1,
    body:[{type:'text',value:'Synthetic recovery check'},{type:'image',assetId}],
    options:[{label:'a',body:[{type:'text',value:'One'}]},{label:'b',body:[{type:'text',value:'Two'}]}],answer:{mode:'single',value:'b'}}]};
  await page.locator('[name="full_json"]').fill(JSON.stringify(pack));
  await page.getByRole('button',{name:'Validate full JSON & open cropping',exact:true}).click();
  await page.locator('input[type="file"]').setInputFiles({name:'synthetic-recovery.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF synthetic stub')});
  await page.getByText('Changes pending local save…',{exact:true}).waitFor();
  const canvas=page.locator('canvas').first();await canvas.scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>document.querySelector('canvas')?.width===480);
  await page.getByText('Saved locally on this device.',{exact:true}).waitFor();
  const pageWidth=await page.evaluate(()=>document.documentElement.scrollWidth);
  assert.ok(pageWidth<=width+2,`crop page overflows: ${pageWidth}px at ${width}px`);
  const rect=await canvas.boundingBox();
  const scrollBefore=await page.evaluate(()=>scrollY);
  if(mobile){
   const session=await context.newCDPSession(page);
   await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:rect.x+10,y:rect.y+10}]});
   // Deliver a real gesture over browser frames, not a zero-duration down/move/up.
   for(let step=1;step<=7;step++){
    await page.evaluate(()=>new Promise(requestAnimationFrame));
    await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:rect.x+10+step*10,y:rect.y+10+step*10}]});
   }
   assert.equal(await page.evaluate(()=>scrollY),scrollBefore,'touch drag must crop rather than scroll the page');
   await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   await session.detach();
  }else{
   await page.mouse.move(rect.x+10,rect.y+10);await page.mouse.down();
   await page.mouse.move(rect.x+80,rect.y+80);await page.mouse.up();
  }
  const saveCrop=page.getByRole('button',{name:'Save Crop',exact:true});
  await saveCrop.scrollIntoViewIfNeeded();
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  // Edge's raw CDP drag suppresses the following emulated tap even on a minimal
  // standalone button/canvas page. Verify normal (unforced) activation here;
  // physical-device touch taps remain separate manual acceptance.
  await saveCrop.click();
  await page.getByText('All images cropped! Proceed to Tab 5.',{exact:true}).waitFor();
  await page.getByText('Changes pending local save…',{exact:true}).waitFor();
  await page.getByText('Saved locally on this device.',{exact:true}).waitFor();
  const editor=await page.locator('.studio-crop-editor').boundingBox();
  const checklist=await page.locator('.studio-crop-checklist').boundingBox();
  assert.ok(width<=900?checklist.y>=editor.y+editor.height:checklist.x>=editor.x+editor.width,'responsive checklist placement');
  // Zoom changes CSS size, never bitmap resolution; oversized PDFs scroll inside
  // the editor instead of increasing the whole page's width.
  for(let n=0;n<4;n++)await page.getByRole('button',{name:'Zoom In (+)',exact:true}).click();
  const zoomed=await canvas.boundingBox();assert.ok(Math.abs(zoomed.width-432)<1);
  assert.equal(await canvas.evaluate(c=>c.width),480);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth)<=width+2);
  if(width===390||width===320){
   const wrap=page.locator('.studio-crop-canvas');
   assert.ok(await wrap.evaluate(e=>e.scrollWidth>e.clientWidth));
   await wrap.evaluate(e=>{e.scrollLeft=70;});
   assert.equal(await wrap.evaluate(e=>e.scrollLeft),70);
  }
  for(let n=0;n<4;n++)await page.getByRole('button',{name:'Zoom Out (-)',exact:true}).click();
  await page.screenshot({path:'.local-reports/studio-cropping-'+width+'.png',fullPage:true});
  const before=await page.locator('img').first().getAttribute('src');assert.ok(before.startsWith('blob:'));
  await page.reload();await openRecovery();
  await page.getByRole('button',{name:'Restore',exact:true}).click();
  await page.getByText('Local copy rechecked against the current curriculum. No upload or publication was resumed.',{exact:true}).waitFor();
  await page.getByText('All images cropped! Proceed to Tab 5.',{exact:true}).waitFor();
  const restored=page.locator('img').first();assert.notEqual(await restored.getAttribute('src'),before);
  await restored.evaluate(img=>img.decode());
  assert.deepEqual(await restored.evaluate(img=>[img.naturalWidth,img.naturalHeight]),[140,140]);
  assert.equal(await page.locator('input[type="file"]').evaluate(el=>el.files.length),0);
  assert.match(await page.locator('#host').textContent(),/Reselect the source PDF/);
  await page.getByRole('button',{name:'Remove',exact:true}).click();
  await page.getByText('Changes pending local save…',{exact:true}).waitFor();
  await page.getByText('Saved locally on this device.',{exact:true}).waitFor();
  await page.reload();await openRecovery();
  await page.getByRole('button',{name:'Restore',exact:true}).click();
  await page.getByText('Local copy rechecked against the current curriculum. No upload or publication was resumed.',{exact:true}).waitFor();
  assert.equal(await page.locator('.studio-crop-checklist img').count(),0);
  await page.getByText('Pending',{exact:true}).waitFor();
  assert.deepEqual(writes,[]);assert.deepEqual(errors,[]);assert.deepEqual(externalRequests,[]);
  await openRecovery();
  await page.getByRole('button',{name:'Delete local copy',exact:true}).click();
  await page.getByText('Local copy deleted. Autosave paused; Save as new workspace to retain the current in-memory work.',{exact:true}).waitFor();
  await page.reload();await openRecovery();
  assert.equal(await page.getByRole('button',{name:'Restore',exact:true}).count(),0);
  console.log('PASS '+width+'px '+(mobile?'native touch drag + unforced mouse Save':'mouse drag + Save')+' → crop PNG → zoom/internal scroll → autosave → reload → restore → remove → autosave → reload → restore → local delete; no hosted/upload writes');
  await context.close();
 }}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
