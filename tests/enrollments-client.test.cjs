const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

function fixture(){
  const handlers={},rows=new Map();
  let owner=null,generation=0,reads=0,writes=0,failWrite=false,holdRead=null;
  const client={from(table){
    assert.equal(table,'user_module_enrollments');
    return {
      select(column){assert.equal(column,'module_id');return {eq:async(key,id)=>{
        assert.equal(key,'user_id');reads++;
        if(holdRead){const promise=holdRead;holdRead=null;await promise;}
        return {data:[...(rows.get(id)||[])].map(module_id=>({module_id})),error:null};
      }};},
      async insert(row){writes++;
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
  const context={window:{addEventListener:(name,fn)=>handlers[name]=fn},Set};
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../js/app_enrollments.js'),'utf8'),context);
  const api=context.window.MoraEnrollments;
  api.configure({client,userId:()=>owner,accountGeneration:()=>generation,onChange:()=>{}});
  const switchTo=id=>{owner=id;generation++;handlers['mora-auth-ready']();};
  return {api,rows,switchTo,get reads(){return reads;},get writes(){return writes;},
    fail:value=>{failWrite=value;},hold:promise=>{holdRead=promise;}};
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
