const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm');
const {database,read}=require('./admin-security-fixture.cjs');
test('prepared MFA gates preserve defaults, deny direct/legacy bypasses, enforce session/factor revocation and retain student reads',async()=>{
 const f=await database(),{db,admin,student}=f;
 try{
  await f.role('authenticated',f.claims(admin,{aal:'aal1'}));
  assert.equal((await db.query('select public.admin_overview() result')).rows[0].result.synthetic,true);
  assert.equal((await db.query('select public.admin_security_status() result')).rows[0].result.required,false);
  await f.role('service_role');await assert.rejects(db.query('select mora_private.set_admin_mfa_enforcement(true,true)'),/ENROLLMENT_AND_RECOVERY_REQUIRED/);
  await f.verified();await f.role('service_role');await assert.rejects(db.query('select mora_private.set_admin_mfa_enforcement(true,false)'),/ENROLLMENT_AND_RECOVERY_REQUIRED/);
  await f.enable();await f.role('authenticated',f.claims(admin,{aal:'aal1'}));
  for(const name of ['public.admin_overview()','mora_private.admin_overview()','public.admin_most_missed()','public.admin_reset_user_history(null)'])
   await assert.rejects(db.query('select * from '+name),/ADMIN_MFA_REQUIRED/);
  await assert.rejects(db.query("select public.curriculum_write('semesters','create','mfa_synthetic_sem','{\"label\":\"Synthetic\",\"kind\":\"common\"}',1)"),/ADMIN_MFA_REQUIRED/);
  await assert.rejects(db.query("insert into public.app_settings values('evil','1')"),/row-level security/);
  assert.equal((await db.query("update public.app_settings set value='1' returning *")).rows.length,0);
  for(const name of ['mfa_original_pub_admin_overview','mfa_original_priv_admin_overview'])
   await assert.rejects(db.query('select mora_private.'+name+'()'),/permission denied/);
  await assert.rejects(db.query('select public.check_admin_edge_session($1,$2)',[admin,f.claims()]),/permission denied/);
  await assert.rejects(db.query('select mora_private.set_admin_mfa_enforcement(false,true)'),/permission denied/);
  await assert.rejects(db.query('update mora_private.admin_security_policy set require_mfa=false'),/permission denied/);
  await f.role('authenticated',f.claims());
  assert.equal((await db.query('select * from public.admin_most_missed()')).rows.length,2);
  await db.query('select public.admin_reset_user_history($1)',[student]);
  assert.equal((await db.query("update public.app_settings set value='2' returning *")).rows.length,1);
  const revision=(await db.query('select public.curriculum_snapshot(true) result')).rows[0].result.revision;
  await db.query("select public.curriculum_write('semesters','create','mfa_synthetic_sem','{\"label\":\"Synthetic\",\"kind\":\"common\"}',$1)",[revision]);
  for(const mutate of ["update auth.sessions set not_after=now()-interval '1 second'","update auth.sessions set aal='aal1'","update auth.mfa_factors set status='unverified'","delete from auth.sessions"]){
   await f.verified();await db.exec(mutate);await f.role('authenticated',f.claims());
   await assert.rejects(db.query('select public.admin_overview()'),/ADMIN_MFA_REQUIRED/);
  }
  await f.verified();await f.role('authenticated',f.claims(student,{user_metadata:{is_admin:true}}));
  await assert.rejects(db.query('select public.admin_overview()'),/ADMIN_REQUIRED/);
  assert.ok((await db.query('select public.curriculum_snapshot(false) result')).rows[0].result.modules.length);
  assert.equal((await db.query('select * from public.app_settings')).rows.length,1);
  await db.query("insert into storage.objects values('avatars',$1)",[student]);
  await assert.rejects(db.query("insert into storage.objects values('short-notes',$1)",[student]),/row-level security/);
  await db.exec('reset role');await db.query('insert into public.question_reports values($1,\'own\'),($2,\'other\')',[student,admin]);
  await f.role('authenticated',f.claims(student));assert.equal((await db.query('select * from public.question_reports')).rows.length,1);
  await f.role('service_role');await db.query('select mora_private.set_admin_mfa_enforcement(false,false)');
  await f.role('authenticated',f.claims(admin,{aal:'aal1'}));assert.equal((await db.query('select public.admin_overview() result')).rows[0].result.synthetic,true);
 }finally{await db.close();}
});

// Minimal DOM for the real enrollment event handlers, not a reimplementation of MFA.
class Element {
 constructor(tag='div'){this.tagName=tag;this.children=[];this.attributes={};this.handlers={};this.isConnected=true;this.value='';}
 append(...nodes){this.children.push(...nodes);}appendChild(node){this.append(node);return node;}
 replaceChildren(...nodes){this.children=nodes;this.text='';}
 set innerHTML(html){this.replaceChildren();for(const match of html.matchAll(/<([a-z]+)\b([^>]*)>/g)){
  const el=new Element(match[1]);for(const a of match[2].matchAll(/\b(data-[a-z]+)(?:="([^"]*)")?/g))el.attributes[a[1]]=a[2]||'';this.append(el);
 }}
 set textContent(value){this.replaceChildren();this.text=String(value);}get textContent(){return (this.text||'')+this.children.map(c=>c.textContent).join('');}
 querySelectorAll(selector){const nodes=this.children.flatMap(c=>[c,...c.querySelectorAll(selector)]);return nodes.filter(c=>selector.startsWith('[')?Object.hasOwn(c.attributes,selector.slice(1,-1)):c.tagName===selector);}
 querySelector(selector){return this.querySelectorAll(selector)[0]||null;}
 addEventListener(name,fn){this.handlers[name]=fn;}fire(name){this.handlers[name]?.({preventDefault(){}});}
}
const tick=()=>new Promise(r=>setImmediate(r));
async function until(fn){for(let i=0;i<100;i++){if(fn())return;await tick();}throw Error('Synthetic action did not settle');}
function interactive(){
 const f=client();let finish,adoptions=0,verified=false,entered=false;
 const host=new Element();f.ctx.document={createElement:tag=>new Element(tag)};
 f.ctx.runAuthMutation=fn=>fn();f.ctx.SUPABASE_URL='https://synthetic.invalid';f.ctx.SUPABASE_ANON='synthetic';
 f.ctx._sb.auth.getSession=async()=>({data:{session:{user:{id:'admin-A'},expires_at:Date.now()/1000+3600,access_token:'old',refresh_token:'old'}}});
 f.ctx._sb.auth.mfa={listFactors:async()=>({data:{all:[]}})};
 f.ctx._sb.auth.setSession=async()=>{adoptions++;return {};};
 f.ctx.supabase={createClient:(_url,_key,options)=>{assert.equal(options.auth.persistSession,false);assert.equal(options.auth.autoRefreshToken,false);return {auth:{setSession:async()=>({}),mfa:{
 enroll:async()=>({data:{id:'synthetic-factor',totp:{secret:'JBSWY3DPEHPK3PXP',qr_code:'data:image/svg+xml,test'}}}),
 challengeAndVerify:async()=>{entered=true;await new Promise(r=>finish=r);verified=true;return {data:{user:{id:'admin-A'},access_token:'verified',refresh_token:'verified'}};}
 }}};}};
 f.set({data:{required:true,isAdmin:true,allowed:false}});
 return {...f,host,entered:()=>entered,finish:()=>finish(),adoptions:()=>adoptions,verified:()=>verified};
}
test('real enrollment clears setup keys on leave and discards a late verified session after an account change',async()=>{
 const f=interactive();await f.api.refresh();await f.api.mount(f.host);
 f.host.querySelector('[data-enroll]').fire('click');await until(()=>f.host.querySelector('input'));
 assert.match(f.host.textContent,/JBSWY3DPEHPK3PXP/);
 f.host.querySelector('input').value='123456';f.host.querySelector('form').fire('submit');await until(f.entered);
 assert.equal(f.host.querySelector('input').value,'');
 f.account('admin-B');f.api.reset();assert.equal(f.host.textContent,'');
 f.finish();await until(f.verified);await tick();assert.equal(f.adoptions(),0);assert.equal(f.api.canAccess(),false);
});
test('the real auth mutation queue serializes sign-in behind session adoption',async()=>{
 const source=read('auth.js'),order=[],ctx={Promise,window:{},_sb:{auth:{signInWithPassword:async()=>{order.push('sign-in');return {data:{user:{id:'B'}}};}}},setAuthUser:user=>order.push(user.id)};
 vm.createContext(ctx);
 vm.runInContext(source.slice(source.indexOf('let _authMutationTail'),source.indexOf('let _passwordRecoveryActive')),ctx);
 vm.runInContext(source.slice(source.indexOf('async function authSignIn('),source.indexOf('// ── Sign out')),ctx);
 let finish;const adoption=ctx.runAuthMutation(async()=>{order.push('adopt');await new Promise(r=>finish=r);order.push('adopted');});
 await tick();const signin=ctx.authSignIn('synthetic@example.invalid','synthetic-test');await tick();assert.deepEqual(order,['adopt']);
 finish();await Promise.all([adoption,signin]);assert.deepEqual(order,['adopt','adopted','sign-in','B']);
});
test('the actual Edge authenticator checks verified bearer before the service bridge; fails closed for policy outages and revoked users',async()=>{
 const f=await database(),{db,admin,student}=f;const {createAdminAuthenticator}=await import('../supabase/functions/content-upload/admin-auth.mjs');
 try{
  await f.verified();await f.enable();let authValid=true,unavailable=false,calls=[];
  const authenticate=createAdminAuthenticator({anonKey:'public-synthetic',serviceKey:'server-synthetic',jsonFetch:async(url,options)=>{
   calls.push(url);
   if(url==='/auth/v1/user'){const c=JSON.parse(Buffer.from(options.headers.Authorization.split('.')[1],'base64url'));return {response:{ok:authValid},data:{id:c.sub}};}
   assert.equal(options.headers.Authorization,'Bearer server-synthetic');if(unavailable)return {response:{ok:false},data:null};
   const p=JSON.parse(options.body);await f.role('service_role');
   const result=(await db.query('select public.check_admin_edge_session($1,$2) result',[p.p_actor,p.p_claims])).rows[0].result;
   await db.exec('reset role');return {response:{ok:true},data:result};
  }});
  const token=claims=>'Bearer '+Buffer.from('{"alg":"test"}').toString('base64url')+'.'+Buffer.from(JSON.stringify(claims)).toString('base64url')+'.synthetic';
  await assert.rejects(authenticate(token(f.claims(admin,{aal:'aal1'}))),/ADMIN_MFA_REQUIRED/);
  assert.equal(await authenticate(token(f.claims())),admin);
  await assert.rejects(authenticate(token(f.claims(student))),/ADMIN_MFA_REQUIRED/);
  authValid=false;calls=[];await assert.rejects(authenticate(token(f.claims())),/SIGN_IN_REQUIRED/);assert.equal(calls.length,1);
  authValid=true;unavailable=true;await assert.rejects(authenticate(token(f.claims())),/UPLOAD_UNAVAILABLE/);unavailable=false;
  await assert.rejects(authenticate(token(f.claims(admin,{exp:0}))),/SIGN_IN_REQUIRED/);
  await db.exec('reset role');await db.query('update public.user_profiles set is_admin=false where id=$1',[admin]);
  await assert.rejects(authenticate(token(f.claims())),/ADMIN_MFA_REQUIRED/);
 }finally{await db.close();}
});
function client(){
 let uid='admin-A',gen=0,role=true,policy={required:true,isAdmin:true,allowed:false};
 const events=new Map(),window={addEventListener:(name,fn)=>{if(!events.has(name))events.set(name,[]);events.get(name).push(fn);},dispatchEvent:event=>{for(const fn of events.get(event.type)||[])fn(event);}};
 const ctx={window,Event,AbortController,setTimeout,clearTimeout,Date,getUserId:()=>uid,isAdmin:()=>role,
 _sb:{auth:{getSession:async()=>({data:{session:{user:{id:uid},expires_at:Date.now()/1000+3600}}})},rpc:()=>({abortSignal:()=>Promise.resolve(policy)})}};
 Object.defineProperty(ctx,'authGeneration',{get:()=>gen});vm.runInNewContext(read('js/app_admin_security.js'),ctx);
 return {api:window.MoraAdminSecurity,ctx,set:p=>policy=p,account:(id)=>{uid=id;gen++;},student:()=>role=false};
}
test('client policy status is account-pinned, bounded, fail-closed after required status and compatible with an explicitly older backend',async()=>{
 const f=client(),{api}=f;
 f.set({data:{required:true,isAdmin:true,allowed:false}});await api.refresh();assert.equal(api.canAccess(),false);
 f.set({data:{required:true,isAdmin:true,allowed:true}});await api.refresh();assert.equal(api.canAccess(),true);
 f.set({error:{code:'PGRST202',message:'admin_security_status not found'}});await api.refresh();assert.equal(api.canAccess(),false);
 let finish;f.ctx._sb.rpc=()=>({abortSignal:()=>new Promise(r=>finish=r)});
 const request=api.refresh();await new Promise(r=>setImmediate(r));f.account('admin-B');api.reset();finish({data:{required:true,isAdmin:true,allowed:true}});await request;assert.equal(api.canAccess(),false);
 const old=client();old.set({error:{code:'PGRST202',message:'admin_security_status not found'}});await old.api.refresh();assert.equal(old.api.canAccess(),true);
 old.set({error:{message:'network'}});await old.api.refresh();assert.equal(old.api.canAccess(),false);
 old.student();await old.api.refresh();assert.equal(old.api.canAccess(),false);
});
test('an Admin tab and its edits survive a pending same-account recheck, while denial opens Security',async()=>{
 const {JSDOM}=require('jsdom');
 const dom=new JSDOM('<main id="app"></main>');
 const {window}=dom,{document}=window;
 const allowed={data:{required:true,isAdmin:true,allowed:true}};
 const pending=[];
 const tick=()=>new Promise(resolve=>setImmediate(resolve));
 const c=vm.createContext({window,document,Date,Event:window.Event,AbortController,setTimeout,clearTimeout,
  getUserId:()=> 'synthetic-admin',isAdmin:()=>true,authGeneration:1,renderAdminStatistics:async()=>'',
  _sb:{auth:{getSession:async()=>({data:{session:{user:{id:'synthetic-admin'},expires_at:Date.now()/1000+3600}}}),
   mfa:{listFactors:async()=>({data:{all:[]}})}},rpc:()=>({abortSignal:()=>new Promise(resolve=>pending.push(resolve))})}});
 window.MoraJanudaAdmin={open:({host})=>{host.innerHTML='<input aria-label="Model ID">';},close(){}};
 window.MoraContentStudio={open(){},close(){},canLeave:()=>true};
 try{
  for(const name of ['app_admin_security','app_admin_tabs'])vm.runInContext(read('js/'+name+'.js'),c);
  document.querySelector('#app').innerHTML=window.MoraAdminTabs.render();
  window.MoraAdminTabs.mount();
  await tick();pending.shift()(allowed);await tick();
  const panel=document.querySelector('#admin-panel'),januda=document.querySelector('#admin-tab-januda');
  januda.click();
  const draft=panel.querySelector('input');draft.value='synthetic-unsaved-model';
  window.dispatchEvent(new window.Event('focus'));
  const recheck=window.MoraAdminSecurity.sessionChanged();
  assert.equal(window.MoraAdminSecurity.canAccess(),false);
  assert.equal(panel.inert,true);
  assert.equal(januda.getAttribute('aria-selected'),'true');
  assert.equal(panel.querySelector('input'),draft);
  await tick();pending.shift()(allowed);pending.shift()(allowed);await recheck;
  assert.equal(panel.inert,false);
  assert.equal(panel.querySelector('input'),draft);
  assert.equal(draft.value,'synthetic-unsaved-model');
  const loss=window.MoraAdminSecurity.sessionChanged();
  await tick();pending.shift()({data:{required:true,isAdmin:true,allowed:false}});await loss;
  assert.equal(window.MoraAdminSecurity.canAccess(),false);
  assert.equal(panel.inert,false);
  assert.equal(document.querySelector('#admin-tab-security').getAttribute('aria-selected'),'true');
  assert.ok(panel.querySelector('#mora-admin-security'));
 }finally{window.MoraAdminSecurity.reset();window.close();}
});
