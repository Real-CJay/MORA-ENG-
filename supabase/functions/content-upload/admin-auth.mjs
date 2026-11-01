import { UploadError } from './core.mjs';

// Claims are read ONLY after Auth has validated this exact bearer. The private
// database bridge also checks the current admin role, session and factor state.
export function createAdminAuthenticator({ jsonFetch, anonKey, serviceKey, now = Date.now }) {
  return async function authenticate(token) {
    if (!/^Bearer [A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token || ''))
      throw new UploadError('SIGN_IN_REQUIRED', 401);
    const user = await jsonFetch('/auth/v1/user', { headers: { Authorization: token, apikey: anonKey } });
    if (!user.response.ok || !user.data?.id || user.data.is_anonymous)
      throw new UploadError('SIGN_IN_REQUIRED', 401);
    let claims;
    try { claims = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))); }
    catch (_) { throw new UploadError('SIGN_IN_REQUIRED', 401); }
    if (claims.sub !== user.data.id || claims.role !== 'authenticated' ||
        !Number.isFinite(claims.exp) || claims.exp <= now() / 1000)
      throw new UploadError('SIGN_IN_REQUIRED', 401);
    const policy = await jsonFetch('/rest/v1/rpc/check_admin_edge_session', {
      method: 'POST', headers: { Authorization: `Bearer ${serviceKey}`, apikey: serviceKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_actor: user.data.id, p_claims: claims })
    });
    if (!policy.response.ok) throw new UploadError('UPLOAD_UNAVAILABLE', 503);
    if (policy.data !== true) throw new UploadError('ADMIN_MFA_REQUIRED', 403);
    return user.data.id;
  };
}
