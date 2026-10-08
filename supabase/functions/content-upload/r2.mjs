import { boundedBytes, UploadError } from './core.mjs';

export function createStorage({ AwsClient, account, bucket, accessKeyId, secretAccessKey, fetchFn = fetch }) {
  if (!/^[a-f0-9]{32}$/.test(account || '') || !/^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$/.test(bucket || '') || !accessKeyId || !secretAccessKey) throw new Error('R2 configuration missing');
  const signer = new AwsClient({ accessKeyId, secretAccessKey, service: 's3', region: 'auto' });
  function url(slot) {
    if (!/^drafts\/[0-9a-f-]{36}\/[0-9a-f-]{36}$/.test(slot.objectKey)) throw new UploadError('INVALID_OBJECT_KEY');
    return `https://${account}.r2.cloudflarestorage.com/${bucket}/${slot.objectKey}`;
  }
  return {
    async remove(slot) {
      const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 8000);
      try {
        const signed = await signer.sign(url(slot), { method: 'DELETE' });
        const response = await fetchFn(signed, { method: 'DELETE', signal: controller.signal, redirect: 'error' });
        if (!response.ok && response.status !== 404) throw new UploadError('STORAGE_UNAVAILABLE', 503);
      } finally { clearTimeout(timer); }
    },
    async ticket(slot) {
      const target = new URL(url(slot)); target.searchParams.set('X-Amz-Expires', '60');
      const request = await signer.sign(target, { method: 'PUT', headers: {
        'Content-Type': slot.mime, 'Content-Length': String(slot.bytes), 'If-None-Match': '*'
      }, aws: { signQuery: true, allHeaders: true } });
      return { putUrl: request.url, expiresIn: 60, putHeaders: { 'Content-Type': slot.mime, 'If-None-Match': '*' } };
    },
    async read(slot) {
      const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 15000);
      try {
        const signed = await signer.sign(url(slot), { method: 'GET' });
        const response = await fetchFn(signed, { signal: controller.signal, redirect: 'error' });
        if (response.status === 404) throw new UploadError('UPLOAD_NOT_STORED', 409);
        if (!response.ok) throw new UploadError('STORAGE_UNAVAILABLE', 503);
        if (response.headers.get('content-type')?.split(';')[0] !== slot.mime) throw new UploadError('UPLOAD_INTEGRITY', 409);
        return await boundedBytes(response.body, slot.bytes);
      } finally { clearTimeout(timer); }
    },
    async exists(slot) {
      const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 8000);
      try {
        const signed = await signer.sign(url(slot), { method: 'HEAD' });
        const response = await fetchFn(signed, { method: 'HEAD', signal: controller.signal, redirect: 'error' });
        if (response.status === 404) throw new UploadError('UPLOAD_NOT_STORED', 409);
        if (!response.ok) throw new UploadError('STORAGE_UNAVAILABLE', 503);
        const size = Number(response.headers.get('content-length'));
        const mime = response.headers.get('content-type')?.split(';')[0];
        if (size !== slot.bytes || mime !== slot.mime) throw new UploadError('UPLOAD_INTEGRITY', 409);
        return true;
      } finally { clearTimeout(timer); }
    }
  };
}
