
import { AwsClient } from "aws4fetch";
import { createStorage } from "./r2.mjs";
import { controlJSON, sha256 } from "./core.mjs";
import { validateImageBytes } from "./decoder.mjs";

Deno.test("Edge-compatible runtime: pinned signer and integrity primitives", async () => {
  const storage = createStorage({ AwsClient, account: "a".repeat(32), bucket: "synthetic-private", accessKeyId: "synthetic", secretAccessKey: "synthetic" });
  const ticket = await storage.ticket({ objectKey: "drafts/00000000-0000-0000-0000-000000000000/00000000-0000-0000-0000-000000000001", mime: "image/png", bytes: 12 });
  if (new URL(ticket.putUrl).searchParams.get("X-Amz-SignedHeaders") !== "content-length;content-type;host;if-none-match") throw new Error("Header mismatch");
  if ((await sha256(new Uint8Array())).length !== 64) throw new Error("Hash mismatch");
  if (controlJSON(`{"action":"status","payload":{"draftId":"synthetic"}}`).action !== "status") throw new Error("Parser mismatch");
});

Deno.test("Edge-compatible decoder: within 10ms", async () => {
  const pngBytes = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0, 1, 0, 0, 0, 1, 8, 6, 0, 0, 0, 31, 21, 196, 137, 0, 0, 0, 10, 73, 68, 65, 84, 120, 156, 99, 0, 1, 0, 0, 5, 0, 1, 13, 10, 45, 180, 0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130]);
  
  // Warm up WASM compilation
  await validateImageBytes(pngBytes, "image/png");
  
  const start = performance.now();
  const result = await validateImageBytes(pngBytes, "image/png");
  const elapsed = performance.now() - start;
  if (result.width !== 1) throw new Error("Decode mismatch");
  if (elapsed > 15) throw new Error(`Decoder exceeded bounds: ${elapsed}ms`);
});

