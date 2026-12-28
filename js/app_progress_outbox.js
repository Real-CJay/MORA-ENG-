// Durable, account-owned operations. Retries are deduplicated by the server receipt.
(function () {
  'use strict';
  const DB_NAME = 'mora-progress-v2';
  let database, running = null, sendOperation, currentUser;
  let queuedDuringFlush = false;
  function open() {
    if (!database) database = new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error('Persistent storage is unavailable'));
      const request = indexedDB.open(DB_NAME, 2);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains('operations')) {
          const operations = db.createObjectStore('operations', { keyPath: 'operationId' });
          operations.createIndex('userId', 'userId');
          db.createObjectStore('recovery', { keyPath: 'key' });
        }
        if (!db.objectStoreNames.contains('imports')) db.createObjectStore('imports', { keyPath: 'key' });
      };
      request.onsuccess = () => {
        request.result.onversionchange = () => { request.result.close(); database = null; };
        resolve(request.result);
      };
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error('Close older Mora Quiz tabs to enable progress storage'));
    }).catch(error => { database = null; throw error; });
    return database;
  }
  async function transaction(storeName, mode, action) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, mode);
      let value;
      const request = action(tx.objectStore(storeName));
      if (request) request.onsuccess = () => { value = request.result; };
      tx.oncomplete = () => resolve(value);
      tx.onerror = () => reject(tx.error || new Error('Progress storage failed'));
      tx.onabort = () => reject(tx.error || new Error('Progress storage aborted'));
    });
  }
  async function enqueue(operation) {
    if (!operation.userId || !operation.operationId) throw new Error('Progress owner and receipt are required');
    // add, not put: an existing receipt must never be overwritten with a new payload.
    try { await transaction('operations', 'readwrite', store => store.add(operation)); }
    catch (error) {
      const previous = await transaction('operations', 'readonly', store => store.get(operation.operationId));
      if (!previous || JSON.stringify(previous) !== JSON.stringify(operation)) throw error;
    }
    queuedDuringFlush = true;
    return operation.operationId;
  }
  // Commit the whole attempt before notifying readers or starting replay.
  async function enqueueBatch(operations) {
    const owner = operations[0]?.userId;
    if (!owner || operations.some(op => op.userId !== owner || !op.operationId))
      throw Error('Progress owner and receipts are required');
    const unique = new Map();
    for (const op of operations) {
      const prior = unique.get(op.operationId);
      if (prior && JSON.stringify(prior) !== JSON.stringify(op)) throw Error('Conflicting progress receipt');
      unique.set(op.operationId, op);
    }
    const db = await open();
    await new Promise((resolve, reject) => {
      const tx = db.transaction('operations', 'readwrite');
      const store = tx.objectStore('operations');
      let failure;
      tx.oncomplete = () => resolve();
      tx.onabort = () => reject(failure || tx.error || Error('Progress storage aborted'));
      for (const op of unique.values()) {
        const request = store.get(op.operationId);
        request.onsuccess = () => {
          try {
            if (!request.result) store.add(op);
            else if (JSON.stringify(request.result) !== JSON.stringify(op)) throw Error('Conflicting progress receipt');
          } catch (error) { failure = error; tx.abort(); }
        };
      }
    });
    queuedDuringFlush = true;
  }
  function pending(userId) {
    return transaction('operations', 'readonly', store => store.index('userId').getAll(userId));
  }
  async function flush() {
    if (running) return running;
    if (!navigator.onLine || !sendOperation || !currentUser?.()) return false;
    running = (async () => {
      const owner = currentUser();
      const blocked = new Set();
      let firstFailure;
      // Related answers, sessions and regrades must keep their original order.
      const scope = op => op.payload.moduleKey || op.payload.subject || op.operationId;
      // Other tabs may also replay. Server receipts make this safe; deletes are per ID.
      do {
        queuedDuringFlush = false;
        const operations = (await pending(owner)).sort((a,b)=>
          Number(a.type==='regrade_attempt')-Number(b.type==='regrade_attempt')||a.occurredAt.localeCompare(b.occurredAt));
        for (const operation of operations) {
          if (currentUser() !== owner || !navigator.onLine) return false;
          if (blocked.has(scope(operation))) continue;
          let timer;
          let acknowledgement;
          try{acknowledgement=await Promise.race([sendOperation(operation),new Promise((_,reject)=>{
            timer=setTimeout(()=>reject(Error('Progress sync timed out. Retry when online.')),10000);
          })]);
            if (acknowledgement?.operationId !== operation.operationId) throw new Error('Save was not acknowledged');
          }catch(error){
            // Regrading is independent of personal save receipts. An inactive
            // backend or unavailable historical key must not block other saves.
            // Keep the answers and immutable ID for a later explicit retry.
            if(operation.type==='regrade_attempt')continue;
            if (!navigator.onLine || currentUser()!==owner || error?.message?.includes('timed out') ||
                error?.name==='AbortError' || error?.name==='TypeError') throw error;
            firstFailure ||= error;
            blocked.add(scope(operation));
            continue;
          }finally{clearTimeout(timer);}
          await transaction('operations', 'readwrite', store => store.delete(operation.operationId));
        }
      } while (queuedDuringFlush);
      if (firstFailure) throw firstFailure;
      return (await pending(owner)).length === 0;
    })().finally(() => { running = null; });
    return running;
  }
  async function preserveLegacy() {
    // Never delete the originals or infer who owns these records.
    const keys = Object.keys(localStorage).filter(key => key === 'mora_quiz_pending_sync_v1' || key.startsWith('mora_flags_v1_'));
    for (const key of keys) {
      const existing = await transaction('recovery', 'readonly', store => store.get(key));
      if (!existing) await transaction('recovery', 'readwrite', store => store.put({ key, raw: localStorage.getItem(key), preservedAt: new Date().toISOString() }));
    }
  }
  async function exportRecovery() {
    const owner=currentUser?.();
    if(!owner)return transaction('recovery', 'readonly', store => store.getAll());
    const rows=await pending(owner);
    if(currentUser()!==owner)throw Error('Account changed');
    // Same recovery envelope as the old download. Never mix accounts or
    // assume that unowned legacy rows belong to the signed-in student.
    return rows.filter(op=>op.userId===owner).map(op=>({
      key:'operations/'+op.operationId,raw:JSON.stringify(op),preservedAt:new Date().toISOString()
    }));
  }
  async function getOrCreateImport(key, candidate) {
    const db = await open();
    return new Promise((resolve, reject) => {
      // One read/write transaction serializes first import across tabs/accounts.
      const tx = db.transaction('imports', 'readwrite');
      const store = tx.objectStore('imports');
      let manifest;
      const request = store.get(key);
      request.onsuccess = () => {
        manifest = request.result || { ...candidate, key };
        if (!request.result) store.add(manifest);
      };
      tx.oncomplete = () => resolve(manifest);
      tx.onerror = tx.onabort = () => reject(tx.error || new Error('Guest import storage failed'));
    });
  }
  function configure(sender, getUser) {
    sendOperation = sender;
    currentUser = getUser;
  }
  window.downloadProgressRecovery = async function () {
    try {
      await preserveLegacy();
      const rows = await exportRecovery();
      if(!rows.length)throw Error('No pending records are available for this account.');
      const url = URL.createObjectURL(new Blob([JSON.stringify(rows, null, 2)], { type: 'application/json' }));
      const link = document.createElement('a');
      link.href = url; link.download = 'mora-offline-recovery.json';
      document.body.appendChild(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      const message = 'Recovery export failed. ' + error.message;
      if (typeof showAuthToast === 'function') showAuthToast(message, 'danger');
      else window.alert(message);
    }
  };
  window.MoraProgressOutbox = { enqueue, enqueueBatch, pending, flush, preserveLegacy, exportRecovery, getOrCreateImport, configure };
})();
