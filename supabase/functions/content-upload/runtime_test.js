
import { AwsClient } from "aws4fetch";
import { createStorage } from "./r2.mjs";
import { controlJSON, sha256 } from "./core.mjs";
import { validateImageBytes } from "./decoder.mjs";
import { png, jpeg, webp, chunk } from '../../../tests/image-fixtures.mjs';

Deno.test("Edge-compatible runtime: pinned signer and integrity primitives", async () => {
  const storage = createStorage({ AwsClient, account: "a".repeat(32), bucket: "synthetic-private", accessKeyId: "synthetic", secretAccessKey: "synthetic" });
  const ticket = await storage.ticket({ objectKey: "drafts/00000000-0000-0000-0000-000000000000/00000000-0000-0000-0000-000000000001", mime: "image/png", bytes: 12 });
  if (new URL(ticket.putUrl).searchParams.get("X-Amz-SignedHeaders") !== "content-length;content-type;host;if-none-match") throw new Error("Header mismatch");
  if ((await sha256(new Uint8Array())).length !== 64) throw new Error("Hash mismatch");
  if (controlJSON(`{"action":"status","payload":{"draftId":"synthetic"}}`).action !== "status") throw new Error("Parser mismatch");
});

Deno.test("Edge-compatible decoder: synthetic PNG integrity", async () => {
  const pngBytes = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0, 1, 0, 0, 0, 1, 8, 6, 0, 0, 0, 31, 21, 196, 137, 0, 0, 0, 10, 73, 68, 65, 84, 120, 156, 99, 0, 1, 0, 0, 5, 0, 1, 13, 10, 45, 180, 0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130]);
  
  // Warm up WASM compilation
  await validateImageBytes(pngBytes, "image/png");
  
  const start = performance.now();
  const result = await validateImageBytes(pngBytes, "image/png");
  const elapsed = performance.now() - start;
  if (result.width !== 1) throw new Error("Decode mismatch");
  console.log(`Tiny PNG local wall time: ${elapsed.toFixed(2)} ms (not hosted CPU evidence)`);
});

Deno.test('PNG/JPEG/WebP decode and full-container/dimension refusal',async()=>{
  for(const [bytes,mime] of [[png(),'image/png'],[jpeg,'image/jpeg'],[webp,'image/webp']]){
    const decoded=await validateImageBytes(bytes,mime);if(decoded.width!==2||decoded.height!==2)throw Error('DIMENSION_MISMATCH');
    for(const bad of [bytes.slice(0,-1),new Uint8Array([...bytes,...new TextEncoder().encode('<html>payload</html>')])]){
      let refused=false;try{await validateImageBytes(bad,mime);}catch{refused=true;}if(!refused)throw Error('INVALID_CONTAINER_ACCEPTED');
    }
  }
  for(const bytes of [png(4097,1),png(4001,4000),png(2,2,[chunk('acTL',new Uint8Array(8))]),png(2,2,[chunk('tEXt',new Uint8Array(1200)),chunk('acTL',new Uint8Array(8))])]){
    let refused=false;try{await validateImageBytes(bytes,'image/png');}catch{refused=true;}if(!refused)throw Error('UNSAFE_IMAGE_ACCEPTED');
  }
});
Deno.test('large allowed synthetic PNG fully decodes; report local timing only',async()=>{
  const bytes=png(4000,4000),start=performance.now();const result=await validateImageBytes(bytes,'image/png');
  if(result.width!==4000||result.height!==4000)throw Error('DECODE_MISMATCH');
  console.log(`16 MP synthetic PNG local wall time: ${(performance.now()-start).toFixed(2)} ms; hosted CPU/memory and aggregate-version benchmark still required.`);
});

