// Stage 13.2 account-owned module selections. No progress or access grants.
(function () {
  'use strict';

  let config = null;
  let owner = null;
  let generation = null;
  let request = 0;
  let status = 'idle';
  let ids = new Set();
  let pending = new Set();
  let error = '';

  function notify() { config?.onChange?.(); }
  function syncAccount() {
    if (!config) return false;
    const nextOwner = config.userId() || null;
    const nextGeneration = config.accountGeneration();
    if (owner === nextOwner && generation === nextGeneration) return false;
    owner = nextOwner;
    generation = nextGeneration;
    request++;
    ids = new Set();
    pending = new Set();
    status = owner ? 'idle' : 'guest';
    error = '';
    notify();
    return true;
  }
  function current(expectedOwner, expectedGeneration, serial) {
    return owner === expectedOwner && generation === expectedGeneration && request === serial
      && config.userId() === expectedOwner && config.accountGeneration() === expectedGeneration;
  }
  function snapshot() {
    syncAccount();
    return {status, ids:[...ids], pending:[...pending], error};
  }
  function messageFor(problem) {
    if (['42P01','PGRST205','PGRST204'].includes(problem?.code))
      return 'Enrollment is unavailable until its database update is applied.';
    return 'Could not check or change enrollment. Try again.';
  }
  async function bounded(operation) {
    let timer;
    try {
      return await Promise.race([operation,new Promise((_,reject)=>{
        timer=setTimeout(()=>reject(new Error('ENROLLMENT_UNCONFIRMED')),10000);
      })]);
    } finally { clearTimeout(timer); }
  }
  async function refresh() {
    if (!config) return;
    syncAccount();
    if (!owner) { notify(); return; }
    const expectedOwner = owner, expectedGeneration = generation, serial = ++request;
    status = 'loading'; error = ''; notify();
    let result;
    try {
      result = await bounded(config.client.from('user_module_enrollments').select('module_id').eq('user_id', expectedOwner));
    } catch (problem) { result = {error:problem}; }
    if (!current(expectedOwner, expectedGeneration, serial)) return;
    if (result?.error || !Array.isArray(result?.data) || result.data.some(row=>
      !row || typeof row.module_id !== 'string' || !/^[a-z][a-z0-9_-]{0,63}$/.test(row.module_id))) {
      status = 'error'; error = messageFor(result?.error);
    } else {
      ids = new Set((result?.data || []).map(row => row.module_id));
      status = 'ready'; error = '';
    }
    notify();
  }
  async function set(moduleId, shouldEnroll) {
    if (!config) return {ok:false,reason:'NOT_READY'};
    syncAccount();
    if (!owner) return {ok:false,reason:'SIGN_IN'};
    if (!/^[a-z][a-z0-9_-]{0,63}$/.test(moduleId) || status !== 'ready')
      return {ok:false,reason:'NOT_READY'};
    if (pending.has(moduleId)) return {ok:false,reason:'PENDING'};
    if (ids.has(moduleId) === shouldEnroll) return {ok:true};
    const expectedOwner = owner, expectedGeneration = generation;
    pending.add(moduleId); error = ''; notify();
    let result;
    try {
      result = await bounded(shouldEnroll
        ? config.client.from('user_module_enrollments').insert({user_id:expectedOwner,module_id:moduleId})
        : config.client.from('user_module_enrollments').delete()
            .eq('user_id',expectedOwner).eq('module_id',moduleId));
    } catch (problem) { result = {error:problem}; }
    if (owner !== expectedOwner || generation !== expectedGeneration ||
        config.userId() !== expectedOwner || config.accountGeneration() !== expectedGeneration) return {ok:false,reason:'ACCOUNT_CHANGED'};
    pending.delete(moduleId);
    if (result?.error && !(shouldEnroll && result.error.code === '23505')) {
      error = messageFor(result.error); notify();
      return {ok:false,reason:'FAILED'};
    }
    await refresh();
    const confirmed = status === 'ready' && ids.has(moduleId) === shouldEnroll;
    if (!confirmed && status === 'ready') {
      error = 'Could not confirm enrollment. Try again.';
      notify();
    }
    return {ok:confirmed,reason:confirmed?'':status === 'ready'?'CONFIRMATION_FAILED':'FAILED'};
  }
  async function setMany(moduleIds, shouldEnroll) {
    if (!config) return {ok:false,reason:'NOT_READY'};
    syncAccount();
    if (!owner) return {ok:false,reason:'SIGN_IN'};
    if (!Array.isArray(moduleIds) || status !== 'ready')
      return {ok:false,reason:'NOT_READY'};
    if (moduleIds.some(id=>pending.has(id))) return {ok:false,reason:'PENDING'};
    const targets = [...new Set(moduleIds.filter(id =>
      typeof id === 'string' && /^[a-z][a-z0-9_-]{0,63}$/.test(id) &&
      ids.has(id) !== shouldEnroll && !pending.has(id)
    ))];
    if (!targets.length) return {ok:true};
    const expectedOwner = owner, expectedGeneration = generation;
    for (const id of targets) pending.add(id);
    error = '';
    notify();
    const settled = await Promise.all(targets.map(async moduleId => {
      try {
        const result = await bounded(shouldEnroll
          ? config.client.from('user_module_enrollments').insert({user_id:expectedOwner,module_id:moduleId})
          : config.client.from('user_module_enrollments').delete()
              .eq('user_id',expectedOwner).eq('module_id',moduleId));
        if (result?.error && !(shouldEnroll && result.error.code === '23505')) {
          return {moduleId, error:result.error};
        }
        return {moduleId, error:null};
      } catch (problem) {
        return {moduleId, error:problem};
      }
    }));
    if (owner !== expectedOwner || generation !== expectedGeneration ||
        config.userId() !== expectedOwner || config.accountGeneration() !== expectedGeneration)
      return {ok:false,reason:'ACCOUNT_CHANGED'};
    for (const id of targets) pending.delete(id);
    const firstError = settled.find(item => item.error)?.error || null;
    await refresh();
    if (owner !== expectedOwner || generation !== expectedGeneration ||
        config.userId() !== expectedOwner || config.accountGeneration() !== expectedGeneration)
      return {ok:false,reason:'ACCOUNT_CHANGED'};
    const confirmed = !firstError && status === 'ready' && moduleIds.every(id => ids.has(id) === shouldEnroll);
    if (!confirmed) {
      if (firstError) error = messageFor(firstError);
      else if (status === 'ready') error = 'Could not confirm enrollment. Try again.';
      notify();
    }
    return {ok:confirmed,reason:confirmed?'':firstError?'FAILED':status === 'ready'?'CONFIRMATION_FAILED':'FAILED'};
  }
  function configure(options) {
    config = options;
    syncAccount();
    window.addEventListener('mora-auth-ready', refresh);
    refresh();
  }
  window.MoraEnrollments = {configure,refresh,snapshot,set,setMany};
})();
