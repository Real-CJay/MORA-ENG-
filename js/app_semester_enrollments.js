// Account-owned semester choices. Module/progress identities remain unchanged.
(function () {
  'use strict';
  let config,owner=null,generation=null,serial=0,status='idle',records=[],pending=new Set(),error='';
  const valid=id=>typeof id==='string'&&/^[a-z][a-z0-9_-]{0,63}$/.test(id);
  const notify=()=>config?.onChange?.();
  function sync(){
    const next=config?.userId()||null,nextGeneration=config?.accountGeneration();
    if(next===owner&&nextGeneration===generation)return;
    owner=next;generation=nextGeneration;serial++;records=[];pending=new Set();error='';status=owner?'idle':'guest';
  }
  const current=(id,epoch)=>owner===id&&generation===epoch&&config.userId()===id&&config.accountGeneration()===epoch;
  const message=problem=>['42P01','PGRST205','PGRST204','PGRST202','42883'].includes(problem?.code)
    ?'Semester enrollment is unavailable until its database update is applied.'
    :'Could not confirm semester enrollment. Retry when you are online.';
  async function bounded(operation){let timer;try{return await Promise.race([operation,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('UNCONFIRMED')),10000);})]);}finally{clearTimeout(timer);}}
  function snapshot(){sync();return {status,ids:records.map(r=>r.semester_id),records:records.map(r=>({...r})),pending:[...pending],error};}
  async function refresh(){
    if(!config)return;sync();if(!owner){notify();return;}
    const id=owner,epoch=generation,request=++serial;status='loading';error='';notify();
    let result;try{result=await bounded(config.client.from('user_semester_enrollments')
      .select('semester_id,department_id,stream_id').eq('user_id',id));}catch(e){result={error:e};}
    if(!current(id,epoch)||request!==serial)return;
    if(result?.error){status='error';error=message(result.error);}
    else if(!Array.isArray(result?.data)||result.data.some(r=>!r||typeof r!=='object'||!valid(r.semester_id)||
      (r.department_id!==null&&!valid(r.department_id))||(r.stream_id!==null&&!valid(r.stream_id)))){
      status='error';error='Could not read semester enrollment. Retry.';
    }else{records=result.data.map(r=>({...r}));status='ready';}
    notify();
  }
  async function set(semesterId,join,departmentId='',streamId=''){
    sync();if(!owner)return {ok:false,reason:'SIGN_IN'};
    if(!valid(semesterId)||(departmentId&&!valid(departmentId))||(streamId&&(!departmentId||!valid(streamId)))||status!=='ready')
      return {ok:false,reason:'NOT_READY'};
    if(pending.has(semesterId))return {ok:false,reason:'PENDING'};
    if(records.some(r=>r.semester_id===semesterId)===join)return {ok:true};
    const id=owner,epoch=generation;pending.add(semesterId);error='';notify();let result;
    try{result=await bounded(join?config.client.rpc('enroll_semester',{p_semester_id:semesterId,p_expected_user_id:id,p_department_id:departmentId||null,p_stream_id:streamId||null}):
      config.client.from('user_semester_enrollments').delete().eq('user_id',id).eq('semester_id',semesterId));
    }catch(e){result={error:e};}
    if(!current(id,epoch))return {ok:false,reason:'ACCOUNT_CHANGED'};
    pending.delete(semesterId);
    if(result?.error){error=message(result.error);notify();return {ok:false,reason:'FAILED'};}
    if(join)await config.onJoined?.();
    if(!current(id,epoch))return {ok:false,reason:'ACCOUNT_CHANGED'};
    await refresh();
    const confirmed=status==='ready'&&records.some(r=>r.semester_id===semesterId)===join;
    if(!confirmed&&status==='ready'){error='Semester change is unconfirmed. Retry.';notify();}
    return {ok:confirmed,reason:confirmed?'':'UNCONFIRMED'};
  }
  function configure(options){config=options;sync();window.addEventListener('mora-auth-ready',refresh);refresh();}
  window.MoraSemesterEnrollments={configure,refresh,snapshot,set};
})();
