const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

function fixture(clock={setTimeout,clearTimeout}){
  const handlers={},rows=new Map();
  let owner=null,generation=0,reads=0,writes=0,failWrite=false,holdRead=null,holdWrite=null,readOverride=null;
  const client={from(table){
    assert.equal(table,'user_module_enrollments');
    return {
      select(column){assert.equal(column,'module_id');return {eq:async(key,id)=>{
        assert.equal(key,'user_id');reads++;
        if(holdRead){const promise=holdRead;holdRead=null;await promise;}
        if(readOverride)return readOverride();
        return {data:[...(rows.get(id)||[])].map(module_id=>({module_id})),error:null};
      }};},
      async insert(row){writes++;
        if(holdWrite){const gate=holdWrite;holdWrite=null;await gate;}
        if(failWrite)return {error:{code:'OFFLINE'}};
        const set=rows.get(row.user_id)||new Set();
        if(set.has(row.module_id))return {error:{code:'23505'}};
        set.add(row.module_id);rows.set(row.user_id,set);return {error:null};
      },
      delete(){let id=null;return {eq(key,value){
        if(key==='user_id'){id=value;return this;}
        assert.equal(key,'module_id');return Promise.resolve((()=>{
          writes++;if(failWrite)return {error:{code:'OFFLINE'}};
          rows.get(id)?.delete(value);return {error:null};
        })());
      }};}
    };
  }};
  const context={...clock,window:{addEventListener:(name,fn)=>handlers[name]=fn},Set};
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../js/app_enrollments.js'),'utf8'),context);
  const api=context.window.MoraEnrollments;
  api.configure({client,userId:()=>owner,accountGeneration:()=>generation,onChange:()=>{}});
  const switchTo=id=>{owner=id;generation++;handlers['mora-auth-ready']();};
  return {api,rows,switchTo,get reads(){return reads;},get writes(){return writes;},
    respond:fn=>{readOverride=fn;},fail:value=>{failWrite=value;},hold:promise=>{holdRead=promise;},holdWrite:promise=>{holdWrite=promise;}};
}
const tick=()=>new Promise(resolve=>setImmediate(resolve));

test('client confirms one module selection, retries failures and clears account state',async()=>{
  const f=fixture();
  assert.equal(f.api.snapshot().status,'guest');
  assert.equal((await f.api.set('math',true)).reason,'SIGN_IN');
  assert.equal(f.reads,0);
  f.switchTo('account-a');await tick();
  assert.equal(f.api.snapshot().status,'ready');
  assert.equal((await f.api.set('math',true)).ok,true);
  assert.equal((await f.api.set('math',true)).ok,true);
  assert.equal(f.writes,1,'repeat click issues no second insert');
  assert.deepEqual([...f.api.snapshot().ids],['math']);
  f.fail(true);
  assert.equal((await f.api.set('math',false)).ok,false);
  assert.deepEqual([...f.api.snapshot().ids],['math'],'failed delete does not hide selection');
  f.fail(false);
  assert.equal((await f.api.set('math',false)).ok,true);
  assert.equal(f.api.snapshot().ids.length,0);
  f.switchTo('account-b');await tick();
  assert.equal(f.api.snapshot().ids.length,0);
  assert.equal((await f.api.set('math',true)).ok,true);
  f.switchTo('account-a');await tick();
  assert.equal(f.api.snapshot().ids.length,0,'other account selection never leaks');
});

test('late account-A read cannot replace account-B enrollments',async()=>{
  const f=fixture();
  let release;
  f.hold(new Promise(resolve=>{release=resolve;}));
  f.switchTo('account-a');await tick();
  f.switchTo('account-b');await tick();
  assert.equal(f.api.snapshot().status,'ready');
  release();await tick();
  assert.equal(f.api.snapshot().status,'ready');
  assert.equal(f.api.snapshot().ids.length,0);
});

function manualClock(){
 const timers=new Map();let serial=0;
 return {setTimeout(fn,ms){assert.equal(ms,10000);timers.set(++serial,fn);return serial;},clearTimeout(id){timers.delete(id);},expire(){for(const [id,fn] of [...timers]){timers.delete(id);fn();}},get size(){return timers.size;}};
}
test('stalled reads leave loading, preserve selections and ignore a late result after retry',async()=>{
 const clock=manualClock(),f=fixture(clock);f.switchTo('account-a');await tick();
 await f.api.set('math',true);let release;
 f.hold(new Promise(r=>release=r));const pending=f.api.refresh();await tick();
 assert.equal(f.api.snapshot().status,'loading');clock.expire();await pending;
 assert.equal(f.api.snapshot().status,'error');assert.deepEqual([...f.api.snapshot().ids],['math']);
 f.rows.set('account-a',new Set(['fluid']));await f.api.refresh();release();await tick();
 assert.equal(f.api.snapshot().status,'ready');assert.deepEqual([...f.api.snapshot().ids],['fluid']);assert.equal(clock.size,0);
});
test('a timed-out write clears saving without claiming success; retry confirms late server success',async()=>{
 const clock=manualClock(),f=fixture(clock);f.switchTo('account-a');await tick();let release;
 f.holdWrite(new Promise(r=>release=r));const pending=f.api.set('math',true);await tick();
 assert.deepEqual([...f.api.snapshot().pending],['math']);clock.expire();assert.equal((await pending).ok,false);
 assert.equal(f.api.snapshot().pending.length,0);assert.equal(f.api.snapshot().ids.length,0);assert.ok(f.api.snapshot().error);
 release();await tick();assert.equal(f.api.snapshot().ids.length,0,'late write cannot invent a confirmed selection');
 assert.equal((await f.api.set('math',true)).ok,true,'duplicate insert is confirmed by readback');
 assert.deepEqual([...f.api.snapshot().ids],['math']);assert.equal(clock.size,0);
});


test('invalid module-enrollment replies retain confirmed selections and expose retry instead of false emptiness',async()=>{
 const f=fixture();f.switchTo('account-a');await tick();await f.api.set('math',true);
 for(const reply of [undefined,null,{}, {data:null},{data:{}},{data:[{}]},{data:[null]},{data:[{module_id:'../invalid'}]}]){
  f.respond(()=>reply);await f.api.refresh();
  assert.equal(f.api.snapshot().status,'error');assert.deepEqual([...f.api.snapshot().ids],['math']);assert.ok(f.api.snapshot().error);
  f.respond(null);await f.api.refresh();assert.equal(f.api.snapshot().status,'ready');
 }
 f.rows.set('account-a',new Set());await f.api.refresh();assert.equal(f.api.snapshot().ids.length,0);
});

test('setMany batch-enrolls and batch-removes modules with one readback and reconciles failures',async()=>{
 const f=fixture();f.switchTo('account-a');await tick();
 await f.api.set('math',true);
 const readsBefore=f.reads;
 const addRes=await f.api.setMany(['math','fluid','mechanics','cs'],true);
 assert.equal(addRes.ok,true);
 assert.deepEqual([...f.api.snapshot().ids].sort(),['cs','fluid','math','mechanics']);
 assert.equal(f.reads-readsBefore,1,'batch enroll should confirm with one readback refresh');

 const remRes=await f.api.setMany(['fluid','mechanics'],false);
 assert.equal(remRes.ok,true);
 assert.deepEqual([...f.api.snapshot().ids].sort(),['cs','math']);

 f.fail(true);
 const failRes=await f.api.setMany(['cs','math'],false);
 assert.equal(failRes.ok,false);
 assert.deepEqual([...f.api.snapshot().ids].sort(),['cs','math'],'failed batch delete keeps confirmed selections');
 assert.ok(f.api.snapshot().error);
 f.fail(false);
});

test('Join all waits for the result of an overlapping module request before reporting success',async()=>{
  const f=fixture();f.switchTo('account-a');await tick();
  let release;
  f.holdWrite(new Promise(resolve=>release=resolve));
  const adding=f.api.set('math',true);
  const blocked=await f.api.setMany(['math','fluid'],true);
  assert.equal(blocked.ok,false);assert.equal(blocked.reason,'PENDING');
  assert.equal(f.writes,1);release();await adding;
  assert.equal((await f.api.setMany(['math','fluid'],true)).ok,true);
  assert.equal(f.writes,2);
  assert.deepEqual([...f.api.snapshot().ids].sort(),['fluid','math']);
});

test('owner-scoped SWR hydrates enrollments immediately, revalidates silently without loading flash, validates rows, and isolates accounts',async()=>{
  const store=new Map();
  const swr={
    read(kind,uid){return store.get(`${uid}:${kind}`)||null;},
    write(kind,uid,data){store.set(`${uid}:${kind}`,{v:1,owner:uid,data});}
  };
  swr.write('enrollments','account-a',['math','fluid']);
  swr.write('enrollments','account-bad',['../bad']);
  const handlers={};
  let owner='account-a',generation=1,releaseRead;
  const statuses=[];
  const client={from:()=>({select:()=>({eq:async(_k,id)=>{
    if(releaseRead){const p=releaseRead;releaseRead=null;await p;}
    return {data:id==='account-a'?[{module_id:'math'},{module_id:'cs'}]:[],error:null};
  }})})};
  const ctx={setTimeout,clearTimeout,Set,window:{MoraSWRCache:swr,addEventListener:(n,fn)=>{handlers[n]=fn;}}};
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../js/app_enrollments.js'),'utf8'),ctx);
  let resolveHold;
  releaseRead=new Promise(r=>{resolveHold=r;});
  ctx.window.MoraEnrollments.configure({client,userId:()=>owner,accountGeneration:()=>generation,onChange:()=>{statuses.push(ctx.window.MoraEnrollments.snapshot().status);}});
  // Immediately ready from owner-scoped SWR without entering 'loading'
  assert.equal(ctx.window.MoraEnrollments.snapshot().status,'ready');
  assert.deepEqual([...ctx.window.MoraEnrollments.snapshot().ids].sort(),['fluid','math']);
  assert.ok(!statuses.includes('loading'),'background SWR revalidation must not flash loading status');
  resolveHold();await tick();
  assert.deepEqual([...ctx.window.MoraEnrollments.snapshot().ids].sort(),['cs','math']);
  assert.deepEqual([...swr.read('enrollments','account-a').data].sort(),['cs','math']);
  // Malformed SWR data is ignored and falls back to normal loading
  owner='account-bad';generation=2;
  let resolveBad;
  releaseRead=new Promise(r=>{resolveBad=r;});
  handlers['mora-auth-ready']();
  assert.equal(ctx.window.MoraEnrollments.snapshot().status,'loading');
  assert.deepEqual([...ctx.window.MoraEnrollments.snapshot().ids],[]);
  resolveBad();await tick();
  assert.equal(ctx.window.MoraEnrollments.snapshot().status,'ready');
  // Switching to Account B never sees Account A's cached modules
  owner='account-b';generation=3;
  assert.equal(ctx.window.MoraEnrollments.snapshot().ids.length,0);
});
