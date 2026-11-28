const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm');
const {harness,attack,alt,read}=require('./metadata-security-fixture.cjs');
const decode=s=>s.replace(/&(amp|lt|gt|quot|#39);/g,(_,v)=>({amp:'&',lt:'<',gt:'>',quot:'"','#39':"'"}[v]));
const handlers=html=>[...html.matchAll(/\bonclick="([^"]*)"/g)].map(m=>decode(m[1]));
const attr=(html,name)=>decode(html.match(new RegExp('\\b'+name+'="([^"]*)"'))?.[1]||'');
test('real legacy practice, review, exam and browse images keep descriptions in one attribute and preserve rich formatting',()=>{
 const {c,q}=harness();
 for(const name of ['renderQuiz','renderResults','renderExamQuiz','renderViewAll']){
  const html=c[name]();assert.ok(html.includes('alt="'+c.escapeHTML(alt)+'"'),name);
  assert.ok(!html.includes(' onload="'),name);assert.ok(!html.includes('data-extra="'),name);
  assert.ok(html.includes('<sup>2</sup>'),name);assert.ok(!handlers(html).some(h=>h.includes('__metadataSentinel')),name);
  if(name!=='renderResults')assert.ok(html.includes(c.escapeHTML(q.year)),name);
 }
 const review=c.renderResults();assert.equal(attr(review,'data-question-html'),q.text);
 assert.ok(handlers(review).includes('openImgViewer(this.src,this.alt,this.dataset.questionHtml)'));
});
test('paper cards, offline actions and reset dialog retain exact values without compiling metadata into handlers',()=>{
 const {c,label}=harness();const normal=harness(undefined,false);
 const cards=c.renderPaperHome();assert.ok(cards.includes('<h3>'+c.escapeHTML(label)+'</h3>'));
 assert.equal(attr(cards,'data-paper'),label);assert.equal(attr(cards,'data-title'),label+' Past Paper');
 assert.deepEqual(handlers(cards),handlers(normal.c.renderPaperHome()));
 for(const saved of [false,true]){
  c.isPaperOffline=()=>saved;
  const html=c._offlineBtn('paper','synthetic',label);
  assert.equal(attr(html,'data-offline-id'),label);assert.ok(!handlers(html).some(h=>h.includes('__metadataSentinel')));
  const calls=[],action=saved?'removeFromOffline':'downloadForOffline';
  const fn=vm.runInNewContext('(function(){'+handlers(html)[0]+'})',{[action]:(...args)=>calls.push(args)});
  fn.call({dataset:{offlineType:'paper',offlineSubject:'synthetic',offlineId:label}});
  assert.deepEqual(calls,[['paper','synthetic',label]]);
 }
 const unit=c._offlineBtn('unit','synthetic',1),calls=[];
 vm.runInNewContext('(function(){'+handlers(unit)[0]+'})',{downloadForOffline:(...a)=>calls.push(a)}).call({dataset:{offlineType:'unit',offlineSubject:'synthetic',offlineId:'1'}});
 assert.deepEqual(calls,[['unit','synthetic',1]]);
 c.confirmResetProgress('paper',label,label);assert.equal(attr(c.dialog,'data-reset-label'),label);
 assert.ok(!handlers(c.dialog).some(h=>h.includes('__metadataSentinel')));assert.ok(c.dialog.includes('Start '+c.escapeHTML(label)+' over?'));
});
test('directory records, unit labels and browse titles remain inert without changing their identifiers',()=>{
 const {c,row,label}=harness(),normal=harness(undefined,false);
 const html=c.renderDirectoryResults();assert.equal(attr(html,'data-record-id'),row.id);
 assert.deepEqual(handlers(html),handlers(normal.c.renderDirectoryResults()));
 const chips=c.renderUnitChipPicker({units:{1:label},sourcePool:[{unit:1}],selected:[1],answeredIds:[],toggleFn:'toggleTopic',accent:'#64748b'});
 assert.ok(chips.includes(c.escapeHTML(label)));assert.ok(!chips.includes('<img'));
 c.showViewAllConfirm('pastUnit_unit_1',label,'home');assert.ok(c.dialog.includes(c.escapeHTML(label)));
});
test('all legacy question image attribute sites use the same escaping boundary',()=>{
 const source=read('quiz_app.js');
 const imageSites=source.match(/<img[^\n]*rootAssetPath\(q\.img\)[^\n]*/g)||[];
 assert.ok(imageSites.length>0);
 for(const site of imageSites)assert.match(site,/src="\$\{escapeHTML\(rootAssetPath\(q\.img\)\)\}" alt="\$\{escapeHTML\(q\.imgAlt\|\|'Figure'\)\}"/);
 assert.ok(!source.includes('onclick="openImgViewer(this.src, this.alt, ${JSON.stringify'));
});

test('real server validation accepts quoted descriptions and literal labels, so consumers must escape them',async()=>{
 const {randomUUID}=require('node:crypto'),{packageFiles,encode}=require('./content-upload-fixture.cjs');
 const {validateDraft}=await import('../supabase/functions/content-upload/validation.mjs');
 const {sha256}=await import('../supabase/functions/content-upload/core.mjs'),{png}=await import('./image-fixtures.mjs');
 const draftId=randomUUID(),files=await packageFiles(draftId,p=>p.questions[0].year=attack),image=png();
 const manifest=JSON.parse(new TextDecoder().decode(files['manifest.json']));
 manifest.units[0].label=attack;manifest.papers=[{year:attack,label:attack}];
 manifest.assets=[{assetId:'synthetic_image',mime:'image/png',bytes:image.length,sha256:await sha256(image),width:2,height:2}];
 manifest.questionImages={synthetic_q1:{assetId:'synthetic_image',alt}};
 files['synthetic_image.png']=image;files['manifest.json']=encode(manifest);
 const uploads=await Promise.all(Object.entries(files).map(async([filename,bytes])=>({filename,uploadId:randomUUID(),bytes:bytes.length,sha256:await sha256(bytes),
  state:'stored_unvalidated',kind:filename.endsWith('.png')?'image':filename==='manifest.json'?'manifest':'pack',mime:filename.endsWith('.png')?'image/png':'application/json'})));
 const result=await validateDraft({draftId,moduleKey:'synthetic',uploads},{read:async slot=>files[slot.filename]},
  {inventory:{version:1,ids:{}},validateImage:async()=>({width:2,height:2})});
 assert.equal(result.state,'validated',JSON.stringify(result.diagnostics.errors));
});
