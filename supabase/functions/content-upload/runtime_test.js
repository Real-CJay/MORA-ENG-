import { AwsClient } from 'aws4fetch';
import { createStorage } from './r2.mjs';
import { controlJSON, sha256 } from './core.mjs';

Deno.test('Edge-compatible runtime: pinned signer and integrity primitives', async () => {
  const storage = createStorage({ AwsClient, account: 'a'.repeat(32), bucket: 'synthetic-private', accessKeyId: 'synthetic', secretAccessKey: 'synthetic' });
  const ticket = await storage.ticket({ objectKey: 'drafts/00000000-0000-0000-0000-000000000000/00000000-0000-0000-0000-000000000001', mime: 'image/png', bytes: 12 });
  if (new URL(ticket.putUrl).searchParams.get('X-Amz-SignedHeaders') !== 'content-length;content-type;host;if-none-match') throw new Error('Header mismatch');
  if ((await sha256(new Uint8Array())).length !== 64) throw new Error('Hash mismatch');
  if (controlJSON('{"action":"status","payload":{"draftId":"synthetic"}}').action !== 'status') throw new Error('Parser mismatch');
});
