const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(require('node:path').join(__dirname,'../js/app_semester_enrollments.js'),'utf8');
const tick=()=>new Promise(r=>setImmediate(r));
function fixture(){
 let owner=null,generation=0,fail=false,hold=null,writes=0,moduleRefresh=0;const rows=new Map(),handlers={};
 const client={from(table){assert.equal(table,'user_semester_enrollments');return {
  select(){return {eq:async(_key,id)=>{const captured=rows.get(id)||[];if(hold){const gate=hold;hold=null;await gate;}return fail?{error:{code:'OFFLINE'}}:{data:captured};}};},
  delete(){let user;return {eq(k,v){if(k==='user_id'){user=v;return this;}writes++;if(fail)return Promise.resolve({error:{code:'OFFLINE'}});rows.set(user,(rows.get(user)||[]).filter(r=>r.semester_id!==v));return Promise.resolve({});}};}
 };},async rpc(name,p){assert.equal(name,'enroll_semester');writes++;if(fail)return {error:{code:'OFFLINE'}};const list=rows.get(owner)||[];rows.set(owner,[...list,{semester_id:p.p_semester_id,department_id:p.p_department_id,stream_id:p.p_stream_id}]);return {};}};
 const c={window:{addEventListener:(name,fn)=>handlers[name]=fn},Set,setTimeout,clearTimeout};vm.createContext(c);vm.runInContext(source,c);
 const api=c.window.MoraSemesterEnrollments;api.configure({client,userId:()=>owner,accountGeneration:()=>generation,onChange(){},onJoined:async()=>{moduleRefresh++;}});
 return {api,rows,switchTo:async id=>{owner=id;generation++;await handlers['mora-auth-ready']();},fail:v=>fail=v,hold:p=>hold=p,get writes(){return writes;},get moduleRefresh(){return moduleRefresh;}};
}
test('semester client confirms joins/removal, refreshes modules once and keeps failed operations visible',async()=>{
 const f=fixture();assert.equal(f.api.snapshot().status,'guest');assert.equal((await f.api.set('sem1',true)).reason,'SIGN_IN');
 await f.switchTo('a');assert.equal((await f.api.set('sem1',true)).ok,true);assert.equal(f.moduleRefresh,1);
 assert.equal((await f.api.set('sem1',true)).ok,true);assert.equal(f.writes,1);
 f.fail(true);assert.equal((await f.api.set('sem1',false)).ok,false);assert.deepEqual([...f.api.snapshot().ids],['sem1']);assert.ok(f.api.snapshot().error);
 f.fail(false);assert.equal((await f.api.set('sem1',false)).ok,true);assert.equal(f.api.snapshot().ids.length,0);
 await f.api.set('sem2',true,'dep','stream');assert.equal(f.api.snapshot().records[0].stream_id,'stream');
 await f.switchTo('b');assert.equal(f.api.snapshot().ids.length,0);await f.switchTo('a');assert.deepEqual([...f.api.snapshot().ids],['sem2']);
});
test('late semester response cannot leak a previous account into the current account',async()=>{
 const f=fixture();f.rows.set('a',[{semester_id:'sem1',department_id:null,stream_id:null}]);let release;
 f.hold(new Promise(r=>release=r));const first=f.switchTo('a');await tick();await f.switchTo('b');release();await first;
 assert.equal(f.api.snapshot().status,'ready');assert.equal(f.api.snapshot().ids.length,0);
});


test('malformed semester rows preserve confirmed records and expose retry state',async()=>{
 let rows=[{semester_id:'sem1',department_id:null,stream_id:null}];
 const c={window:{addEventListener(){}},setTimeout,clearTimeout};vm.runInNewContext(source,c);
 const api=c.window.MoraSemesterEnrollments;api.configure({userId:()=> 'A',accountGeneration:()=>1,
 client:{from:()=>({select:()=>({eq:async()=>({data:rows})})})}});await tick();
 rows=[null];await api.refresh();assert.equal(api.snapshot().status,'error');assert.deepEqual(Array.from(api.snapshot().ids),['sem1']);
 rows=[];await api.refresh();assert.equal(api.snapshot().status,'ready');
});

test('owner-scoped SWR hydrates semester enrollments silently, validates records, and isolates accounts',async()=>{
 const store=new Map();
 const swr={
  read(kind,uid){return store.get(`${uid}:${kind}`)||null;},
  write(kind,uid,data){store.set(`${uid}:${kind}`,{v:1,owner:uid,data});}
 };
 swr.write('semester-enrollments','a',[{semester_id:'sem1',department_id:null,stream_id:null}]);
 swr.write('semester-enrollments','bad',[{semester_id:'../bad',department_id:null,stream_id:null}]);
 const handlers={},statuses=[];
 let owner='a',generation=1,holdPromise=null;
 const client={from:()=>({select:()=>({eq:async(_k,id)=>{
  if(holdPromise){const p=holdPromise;holdPromise=null;await p;}
  return {data:id==='a'?[{semester_id:'sem1',department_id:null,stream_id:null},{semester_id:'sem2',department_id:'cse',stream_id:null}]:[],error:null};
 }})})};
 const c={window:{MoraSWRCache:swr,addEventListener:(n,fn)=>{handlers[n]=fn;}},Set,setTimeout,clearTimeout};
 vm.createContext(c);vm.runInContext(source,c);
 let release;holdPromise=new Promise(r=>{release=r;});
 const api=c.window.MoraSemesterEnrollments;
 api.configure({client,userId:()=>owner,accountGeneration:()=>generation,onChange:()=>{statuses.push(api.snapshot().status);}});
 assert.equal(api.snapshot().status,'ready');
 assert.deepEqual([...api.snapshot().ids],['sem1']);
 assert.ok(!statuses.includes('loading'),'background SWR revalidation must not flash loading status');
 release();await tick();
 assert.deepEqual([...api.snapshot().ids],['sem1','sem2']);
 assert.equal(swr.read('semester-enrollments','a').data.length,2);
 owner='bad';generation=2;
 let releaseBad;holdPromise=new Promise(r=>{releaseBad=r;});
 handlers['mora-auth-ready']();
 assert.equal(api.snapshot().status,'loading');
 releaseBad();await tick();
 assert.equal(api.snapshot().status,'ready');
 owner='b';generation=3;
 assert.equal(api.snapshot().ids.length,0);
});
