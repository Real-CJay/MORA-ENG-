import { AwsClient } from 'aws4fetch';
import { createHandler, configuredUploadOrigins, UploadError } from './core.mjs';
import { createStorage } from './r2.mjs';
import { createAdminAuthenticator } from './admin-auth.mjs';
import inventory from './bundled-ids.json' with { type: 'json' };
import '../../../js/question_runtime.js';
import '../../../js/app_smart.js';
import '../../../js/grading_contract.js';

const env = name => Deno.env.get(name);
const base = env('SUPABASE_URL');
async function jsonFetch(path, options) {
  const response = await fetch(base + path, { ...options, signal: AbortSignal.timeout(8000), redirect: 'error' });
  const data = await response.json();
  return { response, data };
}
// Initialization fails closed when deployment secrets are absent.
const handler = createHandler({
  registerGrading:env('OFFLINE_GRADING_ENABLED')==='true'?async(draft,checked)=>{
    await globalThis.MoraSmart.prepare(checked.questions);
    const keys=checked.questions.map(q=>({versionId:q.body?draft.draftId:globalThis.MoraSmart.version(q),
      question:globalThis.MoraGradingContract.project(q)}));
    const key=env('SUPABASE_SERVICE_ROLE_KEY');
    for(let start=0;start<keys.length;start+=50){
      const {response}=await jsonFetch('/rest/v1/rpc/register_grading_questions',{
        method:'POST',headers:{Authorization:`Bearer ${key}`,apikey:key,'Content-Type':'application/json'},
        body:JSON.stringify({p_module_key:checked.manifest.moduleKey,p_keys:keys.slice(start,start+50)})});
      if(!response.ok)throw Error('GRADING_REGISTRATION_FAILED');
    }
  }:null,
  inventory,
  // The default in core.mjs remains off; only this reviewed deployment opts in.
  // Every publish still revalidates the immutable draft and requires admin auth.
  allowV2Publication: true,
  origins: configuredUploadOrigins(env('UPLOAD_ALLOWED_ORIGINS'), env('UPLOAD_PREVIEW_ORIGIN'), env('UPLOAD_LOCAL_ORIGIN')),
  storage: createStorage({ AwsClient, account: env('R2_ACCOUNT_ID'), bucket: env('R2_PRIVATE_BUCKET'), accessKeyId: env('R2_ACCESS_KEY_ID'), secretAccessKey: env('R2_SECRET_ACCESS_KEY'),
    onIntegrityFailure: metadata => console.warn(JSON.stringify({ event: 'UPLOAD_INTEGRITY_METADATA', ...metadata })) }),
  authenticate: createAdminAuthenticator({ jsonFetch, anonKey: env('SUPABASE_ANON_KEY'), serviceKey: env('SUPABASE_SERVICE_ROLE_KEY') }),
  async manage(actor, action, payload) {
    const key = env('SUPABASE_SERVICE_ROLE_KEY');
    const { response, data } = await jsonFetch('/rest/v1/rpc/content_upload_manage', {
      method: 'POST', headers: { Authorization: `Bearer ${key}`, apikey: key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_actor: actor, p_action: action, p_payload: payload })
    });
    if (!response.ok) {
      const allowed = ['UPLOAD_DRAFT_DELETED','UPLOAD_SCOPE_REQUIRED','UPLOAD_DESTINATION_MISMATCH','UPLOAD_DESTINATION_UNAVAILABLE','UPLOAD_FROZEN', 'UPLOAD_FILENAME_CONFLICT', 'UPLOAD_ADMIN_REQUIRED', 'UPLOAD_INVALID_INPUT', 'UPLOAD_INVALID_ACTION', 'UPLOAD_OPERATION_CONFLICT', 'UPLOAD_MODULE_UNAVAILABLE', 'UPLOAD_DRAFT_LIMIT', 'UPLOAD_NOT_FOUND', 'UPLOAD_FILE_TYPE', 'UPLOAD_VERSION_LIMIT', 'UPLOAD_BYTE_BUDGET', 'UPLOAD_INTEGRITY'];
      const code = allowed.includes(data?.message) ? data.message : 'UPLOAD_UNAVAILABLE';
      throw new UploadError(code, code === 'UPLOAD_ADMIN_REQUIRED' ? 403 : code === 'UPLOAD_UNAVAILABLE' ? 503 : 409);
    }
    return data;
  },
  async lifecycle(actor, action, draftId) {
    const key = env('SUPABASE_SERVICE_ROLE_KEY');
    const {response,data} = await jsonFetch('/rest/v1/rpc/content_draft_lifecycle', {
      method:'POST',headers:{Authorization:`Bearer ${key}`,apikey:key,'Content-Type':'application/json'},
      body:JSON.stringify({p_actor:actor,p_action:action,p_draft_id:draftId})
    });
    if (!response.ok) {
      const allowed=['UPLOAD_ADMIN_REQUIRED','UPLOAD_NOT_FOUND','UPLOAD_NOT_VALIDATED','UPLOAD_PUBLISHED_PROTECTED','UPLOAD_DELETE_PENDING','UPLOAD_INVALID_INPUT'];
      throw new UploadError(allowed.includes(data?.message)?data.message:'UPLOAD_MANAGEMENT_UNAVAILABLE',data?.message==='UPLOAD_ADMIN_REQUIRED'?403:409);
    }
    return data;
  },
  async cleanupEntry(actor, removed) {
    const key = env('SUPABASE_SERVICE_ROLE_KEY');
    const { response, data } = await jsonFetch('/rest/v1/rpc/content_entry_cleanup', {
      method:'POST',headers:{Authorization:'Bearer '+key,apikey:key,'Content-Type':'application/json'},
      body:JSON.stringify({p_actor:actor,p_removed:removed})
    });
    if (!response.ok || !Array.isArray(data)) throw new UploadError('UPLOAD_MANAGEMENT_UNAVAILABLE',503);
    return data;
  },
  async deleteEntry(actor, entity, id, revision, force) {
    const key = env('SUPABASE_SERVICE_ROLE_KEY');
    const { response, data } = await jsonFetch('/rest/v1/rpc/content_entry_delete_queued', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, apikey: key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        p_actor: actor,

        p_entity: entity,
        p_id: id,
        p_revision: revision,
        p_force: force
      })
    });
    if (!response.ok) {
      const allowed = ['UPLOAD_ADMIN_REQUIRED', 'DELETE_INVALID_INPUT', 'CATALOG_CONFLICT', 'CATALOG_NOT_FOUND', 'ENTRY_HAS_HISTORY'];
      const code = allowed.includes(data?.message) ? data.message : 'UPLOAD_MANAGEMENT_UNAVAILABLE';
      throw new UploadError(code, code === 'UPLOAD_ADMIN_REQUIRED' ? 403 : code === 'UPLOAD_MANAGEMENT_UNAVAILABLE' ? 503 : 409);
    }
    return data;
  },
  async freeze(actor, draftId) {
    const key = env('SUPABASE_SERVICE_ROLE_KEY');
    const { response, data } = await jsonFetch('/rest/v1/rpc/content_upload_freeze', {
      method: 'POST', headers: { Authorization: `Bearer ${key}`, apikey: key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_actor: actor, p_draft_id: draftId })
    });
    if (!response.ok) throw new UploadError('UPLOAD_FREEZE_FAILED', 409);
    return data;
  },
  async setDiagnostics(actor, draftId, token, state, hash, diagnostics) {
    const key = env('SUPABASE_SERVICE_ROLE_KEY');
    const { response, data } = await jsonFetch('/rest/v1/rpc/content_upload_validate_result', {
      method: 'POST', headers: { Authorization: `Bearer ${key}`, apikey: key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_actor: actor, p_draft_id: draftId, p_token: token, p_state: state, p_hash: hash, p_diagnostics: diagnostics })
    });
    if (!response.ok) throw new UploadError(data?.message === 'UPLOAD_QUESTION_ID_CONFLICT' ? data.message : 'UPLOAD_VALIDATION_SAVE_FAILED', 409);
    return data;
  },
  async listDrafts(actor) {
    const key = env('SUPABASE_SERVICE_ROLE_KEY');
    const { response, data } = await jsonFetch('/rest/v1/rpc/content_owned_drafts', {
      method: 'POST', headers: { Authorization: `Bearer ${key}`, apikey: key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_actor: actor })
    });
    if (!response.ok || !Array.isArray(data)) {
      const denied = data?.message === 'UPLOAD_ADMIN_REQUIRED';
      throw new UploadError(denied ? 'UPLOAD_ADMIN_REQUIRED' : 'DRAFT_LIST_UNAVAILABLE', denied ? 403 : 503);
    }
    return { drafts: data };
  },
  async publicationStatus(actor, moduleKey) {
    const key = env('SUPABASE_SERVICE_ROLE_KEY');
    const { response, data } = await jsonFetch('/rest/v1/rpc/content_publication_status', {
      method: 'POST', headers: { Authorization: `Bearer ${key}`, apikey: key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_actor: actor, p_module_key: moduleKey })
    });
    if (!response.ok) throw new UploadError(data?.message === 'UPLOAD_MODULE_UNAVAILABLE' ? data.message : 'PUBLICATION_STATUS_UNAVAILABLE', 409);
    return data;
  },
  async scopeStatus(actor, scope) {
    const key = env('SUPABASE_SERVICE_ROLE_KEY');
    const { response, data } = await jsonFetch('/rest/v1/rpc/content_scope_status', {
      method: 'POST', headers: { Authorization: `Bearer ${key}`, apikey: key, 'Content-Type':'application/json' },
      body: JSON.stringify({p_actor:actor,p_module_key:scope.moduleKey,p_placement_id:scope.placementId,p_entry_id:scope.entryId,p_bucket:scope.bucket})
    });
    if (!response.ok) throw new UploadError('PUBLICATION_STATUS_UNAVAILABLE',409);
    return data;
  },
  async publish(actor, operationId, draftId, expectedRevision, catalogRevision) {
    const key = env('SUPABASE_SERVICE_ROLE_KEY');
    const { response, data } = await jsonFetch(catalogRevision ? '/rest/v1/rpc/content_batch_publish' : '/rest/v1/rpc/content_publish', {
      method: 'POST', headers: { Authorization: `Bearer ${key}`, apikey: key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_actor: actor, p_operation_id: operationId, p_draft_id: draftId, p_expected_revision: expectedRevision, p_catalog_revision: catalogRevision })
    });
    if (!response.ok) {
      const allowed = ['CATALOG_CONFLICT','UPLOAD_SCOPE_REQUIRED','UPLOAD_DESTINATION_MISMATCH','UPLOAD_DESTINATION_UNAVAILABLE','PUBLICATION_PREVIEW_ONLY','UPLOAD_ADMIN_REQUIRED', 'UPLOAD_NOT_FOUND', 'UPLOAD_MODULE_UNAVAILABLE', 'UPLOAD_OPERATION_CONFLICT', 'UPLOAD_INCOMPLETE', 'PUBLICATION_INVALID_INPUT', 'PUBLICATION_NOT_VALIDATED', 'CONTENT_PUBLICATION_CONFLICT'];
      throw new UploadError(allowed.includes(data?.message) ? data.message : 'PUBLICATION_UNAVAILABLE', data?.message === 'UPLOAD_ADMIN_REQUIRED' ? 403 : 409);
    }
    return data;
  }
});
Deno.serve(handler);
