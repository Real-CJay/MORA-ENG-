const {test}=require('node:test'),assert=require('node:assert/strict');
const {environment,read}=require('./formatting-fixture.cjs');
const {waitFor}=require('./math-worker-fixture.cjs');
test('the real sanitizer preserves rich formatting and complete multiline math while removing executable attributes and URLs',async()=>{
 const {w,f,dom}=environment();try{
  const markup='<p style="text-align:center;color:#445566">Bold <strong>A</strong>, x<sup>2</sup>, H<sub>2</sub>O</p><table style="border-collapse:collapse"><tr><th colspan="2">Values</th></tr><tr><td>a</td><td>b</td></tr></table>';
  const host=w.document.createElement('div');host.innerHTML=f.html(markup);
  assert.equal(host.querySelector('strong').textContent,'A');assert.equal(host.querySelector('sup').textContent,'2');assert.equal(host.querySelector('th').colSpan,2);assert.equal(host.querySelector('p').style.textAlign,'center');
  const attacks=['<a href="java&#x73;cript:window.__sentinel=1">bad</a>','<a href="java&#9;script:window.__sentinel=1">bad</a>',
   '<img src=x onerror="window.__sentinel=1">','<svg><a href="javascript:1">x</a></svg>','<math><mtext><img src=x onerror=alert(1)></mtext></math>',
   '<form><input name="authUser"></form>','<p id="app" data-admin-reset-user="x" onclick="alert(1)">x</p>',
   '<div style="color:red;position:fixed;background-image:url(javascript:1)">x</div>'];
  for(const value of attacks){host.innerHTML=f.html(value);assert.equal(host.querySelector('script,svg,math,form,input,iframe'),null);
   for(const node of host.querySelectorAll('*'))for(const attr of node.attributes){assert.ok(!/^on|^data-|^id$|^name$/.test(attr.name));if(['href','src'].includes(attr.name))assert.ok(!/javascript/i.test(attr.value));}
   assert.ok(!host.innerHTML.includes('position:fixed'));}
  const expression='$$\\begin{aligned}x&<y\\\\\nx&=y+1\\end{aligned}$$';
  w.document.body.append(host);host.innerHTML=w.MoraHelpers.formatQuestionText(expression);assert.equal(host.textContent,expression);await f.renderMath(host);assert.equal(host.querySelectorAll('.katex').length,1);assert.equal(host.querySelector('.katex-error'),null);
  host.innerHTML=f.html('$x &lt; y$');assert.equal(host.textContent,'$x < y$');await f.renderMath(host);assert.equal(host.querySelector('.katex-error'),null);
 }finally{dom.window.close();}
});
test('KaTeX blocks trusted extensions, isolates question macros and resists inherited trust settings',async()=>{
 const {w,f,dom}=environment();try{
  const host=w.document.createElement('div');host.innerHTML='<div class="mora-math-scope">$\\gdef\\moraTest{A}\\moraTest$</div><div class="mora-math-scope">$\\moraTest$</div>';
  w.document.body.append(host);await f.renderMath(host);assert.equal(host.children[0].querySelector('.katex-error'),null);assert.ok(host.children[1].textContent.includes('\\moraTest'));
  w.eval('Object.prototype.trust=true');
  w.katex.render('\\href{javascript:alert(1)}{bad}',host,f.mathOptions());assert.equal(host.querySelector('a[href]'),null);w.eval('delete Object.prototype.trust');
  assert.equal(w.katex.version,'0.19.1');assert.equal(f.mathOptions().trust,false);assert.equal(f.mathOptions().maxExpand,1000);
  assert.notEqual(f.mathOptions().macros,f.mathOptions().macros);
 }finally{dom.window.close();}
});
test('formula insertion escapes JSON exactly once and never edits scoring metadata or splits an escape',async()=>{
 const {w,f,author,dom}=environment();try{
  const q={id:'synthetic_q',text:'Before  after',opts:['A','B'],ans:0,unit:1},source=JSON.stringify({questions:[q]});
  const position=source.indexOf(' after'),result=author.insert(source,position,position,'\\frac{a}{b}',false),pack=JSON.parse(result.value);
  assert.equal(pack.questions[0].text,'Before $\\frac{a}{b}$ after');assert.equal(pack.questions[0].ans,0);assert.equal(pack.questions[0].id,q.id);
  assert.throws(()=>author.insert(source,source.indexOf('synthetic_q'),source.indexOf('synthetic_q'),'x',false),/ID|answer|setting/);
  const v2=JSON.stringify({questions:[{id:'x',body:[{type:'math',latex:'old'}],answer:{mode:'text',value:'secret'}}]});
  const at=v2.indexOf('old');assert.equal(JSON.parse(author.insert(v2,at,at+3,'x^2',true).value).questions[0].body[0].latex,'x^2');
  assert.throws(()=>author.insert(v2,v2.indexOf('secret'),v2.indexOf('secret'),'x',true),/ID|answer|setting/);
  const escaped=JSON.stringify({questions:[{text:'a\nb'}]}),split=escaped.indexOf('\\n')+1;assert.throws(()=>author.insert(escaped,split,split,'x',false),/escape sequence/);
  assert.ok(w.MoraMathCatalogue.examples.length>800);assert.ok(new Set(w.MoraMathCatalogue.examples.map(x=>x.category)).size>=15);
 }finally{dom.window.close();}
});
test('toolbar uses the real engine, inserts into existing draft input events and ignores disconnected owners',async()=>{
 const {w,f,author,dom}=environment();try{
  const host=w.document.createElement('div'),textarea=w.document.createElement('textarea');w.document.body.append(host,textarea);
  textarea.value=JSON.stringify({questions:[{text:'Here: '} ]});const cursor=textarea.value.indexOf('Here: ')+6;textarea.setSelectionRange(cursor,cursor);let saves=0,allowed=true;
  textarea.addEventListener('input',()=>saves++);author.mount({host,textarea,current:()=>allowed});
  assert.ok(host.querySelectorAll('option').length>800);const button=[...host.querySelectorAll('button')].find(b=>b.textContent==='Insert equation into JSON');
  assert.equal(button.disabled,true);await waitFor(()=>!button.disabled);button.click();assert.equal(saves,1);assert.ok(JSON.parse(textarea.value).questions[0].text.includes('\\frac'));
  const expression=host.querySelector('textarea');expression.value='\\frac{';expression.dispatchEvent(new w.Event('input'));
  assert.equal(button.disabled,true);button.click();assert.equal(saves,1);await new Promise(resolve=>setTimeout(resolve,180));assert.equal(button.disabled,true);
  [...host.querySelectorAll('button')].find(b=>b.textContent==='Fraction').click();await waitFor(()=>!button.disabled);
  const before=textarea.value;allowed=false;button.click();assert.equal(textarea.value,before);assert.equal(saves,1);
 }finally{dom.window.close();}
});
test('every vendored formatting asset matches its pinned provenance',async()=>{
 const {createHash}=require('node:crypto'),fs=require('node:fs'),path=require('node:path'),provenance=JSON.parse(read('vendor/formatting-provenance.json'));
 for(const [file,expected] of Object.entries(provenance.files))assert.equal('sha384-'+createHash('sha384').update(fs.readFileSync(path.join(__dirname,'..',file))).digest('base64'),expected,file);
});

test('server policy rejects encoded and malformed executable HTML while accepting the original rich source unchanged',async()=>{
 const {packageFiles}=require('./content-upload-fixture.cjs'),{randomUUID}=require('node:crypto');
 const {validateDraft}=await import('../supabase/functions/content-upload/validation.mjs'),{sha256}=await import('../supabase/functions/content-upload/core.mjs');
 async function check(text){const draftId=randomUUID(),files=await packageFiles(draftId,p=>p.questions[0].text=text);
  const uploads=await Promise.all(Object.entries(files).map(async([filename,bytes])=>({filename,uploadId:randomUUID(),bytes:bytes.length,sha256:await sha256(bytes),state:'stored_unvalidated',kind:filename==='manifest.json'?'manifest':'pack',mime:'application/json'})));
  const before=JSON.stringify([...Object.entries(files)].map(([k,v])=>[k,Buffer.from(v).toString('base64')]));
  const result=await validateDraft({draftId,moduleKey:'synthetic',uploads},{read:async slot=>files[slot.filename]},{inventory:{version:1,ids:{}}});
  assert.equal(JSON.stringify([...Object.entries(files)].map(([k,v])=>[k,Buffer.from(v).toString('base64')])),before);return result;
 }
 for(const text of ['<a href="java&#x73;cript:alert(1)">click</a>','<a href="java&#9;script:alert(1)">click</a>','<img src=x onerror=alert(1)>',
  '<svg><foreignObject><p onload=alert(1)>x</p></foreignObject></svg>','<span style="filter:url(https://evil.invalid/a.svg)">x</span>'])assert.equal((await check(text)).state,'invalid');
 assert.equal((await check('<p style="text-align:center">H<sub>2</sub>O and <strong>bold</strong></p> $x &lt; y$')).state,'validated');
});

test('content-safe formatting profile emits only fixed-vocabulary metadata',async()=>{
 const {spawnSync}=require('node:child_process'),path=require('node:path');
 const privateText='SYNTHETIC_PRIVATE_PROSE';const result=spawnSync(process.execPath,[path.join(__dirname,'../tools/audit_formatting.cjs')],{encoding:'utf8',input:JSON.stringify([{text:privateText+'<b style="color:red;private-prose:secret">x</b>',opts:[]}])});
 assert.equal(result.status,0);assert.ok(!result.stdout.includes(privateText));assert.ok(!result.stdout.includes('private-prose'));assert.equal(JSON.parse(result.stdout).blockedFields,1);
});

test('valid V2 content accepts toolbar insertion and table equations without interpreting text cells as HTML',async()=>{
 const {w,f,author,dom}=environment();try{
  const pack={schemaVersion:2,subject:'math',bucket:'pastUnit',images:{},stimuli:{},questions:[{id:'__dev_synthetic_formatting_q',type:'mcq',unit:1,source:{order:1},
   body:[{type:'text',value:'Insert here: '}],options:[{label:'A',body:[{type:'text',value:'A'}]},{label:'B',body:[{type:'text',value:'B'}]}],answer:{mode:'single',value:'A'}}]};
  w.MoraContentSchema.validate(pack);const source=JSON.stringify(pack),at=source.indexOf('Insert here: ')+13;
  const changed=JSON.parse(author.insert(source,at,at,'\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}',true).value);w.MoraContentSchema.validate(changed);
  assert.equal(changed.questions[0].id,pack.questions[0].id);assert.deepEqual(changed.questions[0].answer,pack.questions[0].answer);
  w.eval(read('js/question_renderer.js').replace(/^export /gm,''));const host=w.document.createElement('div');w.document.body.append(host);
  w.renderBlock({type:'table',header:true,rows:[['Equation'],['<img src=x onerror=alert(1)> $x^2$']]},host);
  await f.renderMath(host);assert.ok(host.querySelector('table .katex'));assert.equal(host.querySelector('img'),null);assert.ok(host.textContent.includes('<img src=x onerror=alert(1)>'));
 }finally{dom.window.close();}
});

test('missing V2 figures leave an explanation and usable answers without an enlarge action',()=>{
 const {w,dom}=environment();try{
  w.eval(read('js/question_renderer.js').replace(/^export /gm,''));
  const host=w.document.createElement('div');w.document.body.append(host);
  const question={id:'synthetic_figure_failure',type:'mcq',body:[{type:'image',assetId:'figure'}],
   options:[{label:'a',body:[{type:'text',value:'One'}]},{label:'b',body:[{type:'text',value:'Two'}]}],
   answer:{mode:'single',value:'b'}};
  w.renderQuestion(host,question,{images:{figure:{src:'/missing-synthetic.svg',alt:'Synthetic diagram'}}},{hideControls:true});
  const figure=host.querySelector('.mq-image-block');
  const enlarge=w.document.createElement('button');enlarge.dataset.demoEnlarge='';figure.append(enlarge);
  figure.querySelector('img').dispatchEvent(new w.Event('error'));
  assert.equal(figure.querySelector('img,[data-demo-enlarge]'),null);
  assert.match(figure.querySelector('[role="status"]').textContent,/Figure unavailable: Synthetic diagram/);
  assert.equal(host.querySelectorAll('.mq-option input').length,2);
  w.renderQuestion(host,question,{images:{}},{hideControls:true});
  assert.match(host.querySelector('.mq-image-unavailable').textContent,/Figure unavailable/);
  assert.equal(host.querySelectorAll('.mq-option input').length,2);
 }finally{dom.window.close();}
});

test('an over-budget formula preserves safe question content and cannot stop the following question',async()=>{
 const {w,f,dom}=environment();try{
  const host=w.document.createElement('div'),source='$'+'{'.repeat(6000)+'x'+'}'.repeat(6000)+'$';w.document.body.append(host);
  host.innerHTML='<section class="mora-math-scope"><strong>Preserved</strong><table><tr><td>Cell</td></tr></table>'+f.html(source)+
   '<button>Answer</button></section><section class="mora-math-scope">$x^2$</section>';
  const first=host.children[0],next=host.children[1],button=first.querySelector('button');let actions=0;button.addEventListener('click',()=>actions++);
  assert.equal(await f.renderMath(host),false);assert.ok(first.textContent.includes(source));assert.ok(first.querySelector('strong'));assert.ok(first.querySelector('table'));
  assert.equal(first.querySelectorAll('[data-mora-math-warning="inline"]').length,1);assert.ok(next.querySelector('.katex'));button.click();assert.equal(actions,1);
  assert.equal(await f.renderMath(host),false);assert.equal(first.querySelectorAll('[data-mora-math-warning="inline"]').length,1);
  first.replaceChildren(w.document.createTextNode('$y^2$'));assert.equal(await f.renderMath(host),true);assert.ok(first.querySelector('.katex'));assert.equal(first.querySelector('.format-warning'),null);
 }finally{dom.window.close();}
});

test('V2 math blocks show a safe failure notice once without rerendering a rejected worker job',async()=>{
 const {w,f,dom}=environment();try{
  w.eval(read('js/question_renderer.js').replace(/^export /gm,''));const host=w.document.createElement('div');w.document.body.append(host);
  const source='{'.repeat(6000)+'x'+'}'.repeat(6000);
  w.renderBlock({type:'math',latex:source},host);await waitFor(()=>host.querySelector('[data-mora-math-warning]'));assert.ok(host.textContent.includes(source));
  assert.equal(host.querySelectorAll('[data-mora-math-warning="block"]').length,1);
  await f.renderMath(host);assert.equal(host.querySelectorAll('[data-mora-math-warning="block"]').length,1);
  w.renderBlock({type:'math',latex:'x^2'},host);await waitFor(()=>host.querySelector('.katex'));assert.ok(host.querySelector('.katex'));
 }finally{dom.window.close();}
});

test('parent render passes keep one failure notice per V2 text/table block and leave failed typed math literal',async()=>{
 const {w,f,dom}=environment();try{
  w.eval(read('js/question_renderer.js').replace(/^export /gm,''));const host=w.document.createElement('div'),article=w.document.createElement('article');
  article.className='mora-math-scope';host.append(article);w.document.body.append(host);const source='$'+'{'.repeat(6000)+'x'+'}'.repeat(6000)+'$';
  w.renderBlock({type:'text',value:source},article);w.renderBlock({type:'table',rows:[[source]]},article);
  const typed=w.document.createElement('div');typed.className='mq-math-display';typed.textContent='$y^2$';f.mathFailure(typed,'block');article.append(typed);
  await f.renderMath(host);assert.equal(host.querySelectorAll('[data-mora-math-warning]').length,3);
  assert.equal(await f.renderMath(host),false);assert.equal(host.querySelectorAll('[data-mora-math-warning]').length,3);assert.equal(typed.querySelector('.katex'),null);assert.ok(typed.textContent.includes('$y^2$'));
  assert.equal(await f.renderMath(host),false);assert.equal(host.querySelectorAll('[data-mora-math-warning]').length,3);
  const paragraph=article.querySelector('.mq-text-block');paragraph.replaceChildren(w.document.createTextNode('$x^2$'));await f.renderMath(host);
  assert.equal(paragraph.querySelector('[data-mora-math-warning]'),null);assert.ok(paragraph.querySelector('.katex'));assert.equal(host.querySelectorAll('[data-mora-math-warning]').length,2);
 }finally{dom.window.close();}
});

test('opt-in data-mora-displaystyle-inline upgrades inline fractions and limits without altering plain targets or worker limits',async()=>{
 const {w,f,dom}=environment();try{
  const host=w.document.createElement('div');w.document.body.append(host);
  host.innerHTML='<div id="opt" class="mora-math-scope" data-mora-displaystyle-inline="1">$\\lim_{z\\to 0}\\frac{1}{z^3}$ and $\\lim_{z\\to\\infty}\\bar{z}$ and $x^2$ and $\\textstyle\\frac{a}{b}$</div>'+
   '<div id="plain" class="mora-math-scope">$\\lim_{z\\to 0}\\frac{1}{z^3}$</div>';
  assert.equal(await f.renderMath(host),true);
  const opt=host.querySelector('#opt'),plain=host.querySelector('#plain');
  assert.equal(opt.querySelectorAll('.mora-math-di').length,2,'Both \\lim_\\frac and standalone \\lim_{z\\to\\infty} without \\textstyle must get .mora-math-di');
  assert.equal(opt.querySelectorAll('.mora-math-di .op-limits').length,2,'Both upgraded inline limits must render with display-style stacked limits (.op-limits)');
  assert.equal(plain.querySelector('.mora-math-di'),null,'Generic scopes without data-mora-displaystyle-inline must stay in default textstyle');
  assert.equal(plain.querySelector('.op-limits'),null,'Generic scope inline limit must not stack limits');
 }finally{dom.window.close();}
});
