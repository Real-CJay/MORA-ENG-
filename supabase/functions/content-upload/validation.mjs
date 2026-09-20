
import { UploadError } from "./core.mjs";
import { validateImageBytes } from "./decoder.mjs";

export async function validateDraft(draft, storage) {
  const diagnostics = {
    errors: [],
    warnings: [],
    questionIds: [],
    imageBounds: {}
  };

  // 1. Fetch all pack data and image bytes
  const packs = [];
  const imageNames = new Set();
  const imageFiles = new Map();

  for (const upload of draft.uploads || []) {
    if (upload.state !== "stored_unvalidated") {
      diagnostics.errors.push(`Upload ${upload.filename} is not stored.`);
      continue;
    }
    
    // storage.read requires an objectKey, but status response does not include it.
    // However, status returns uploadId. The object key is drafts/draft.id/upload.id.
    const key = `drafts/${draft.draftId}/${upload.uploadId}`;
    const bytes = await storage.read({ objectKey: key, mime: upload.mime, bytes: upload.bytes });

    if (upload.kind === "pack") {
      try {
        const text = new TextDecoder().decode(bytes);
        packs.push({ filename: upload.filename, data: JSON.parse(text) });
      } catch (e) {
        diagnostics.errors.push(`Pack ${upload.filename} contains invalid JSON.`);
      }
    } else if (upload.kind === "image") {
      try {
        const bounds = await validateImageBytes(bytes, upload.mime);
        diagnostics.imageBounds[upload.filename] = bounds;
        imageNames.add(upload.filename);
        imageFiles.set(upload.filename, upload);
      } catch (e) {
        diagnostics.errors.push(`Image ${upload.filename} invalid: ${e.message}`);
      }
    }
  }

  // 2. Validate packs (Schema V1 Envelope & V2 MCQs)
  for (const pack of packs) {
    const { filename, data } = pack;
    if (data.contentVersion !== 1) diagnostics.errors.push(`${filename}: Invalid contentVersion.`);
    if (data.moduleKey !== draft.moduleKey) diagnostics.errors.push(`${filename}: moduleKey mismatch.`);
    
    // Check questions
    const qs = data.questions || [];
    if (!Array.isArray(qs)) {
      diagnostics.errors.push(`${filename}: questions must be an array.`);
      continue;
    }
    const units = data.units || {};
    const papers = data.papers || {};
    
    for (const q of qs) {
      if (!q.id || typeof q.id !== "string") {
        diagnostics.errors.push(`${filename}: question missing valid id.`);
        continue;
      }
      if (diagnostics.questionIds.includes(q.id)) {
        diagnostics.errors.push(`Duplicate question ID: ${q.id}`);
      } else {
        diagnostics.questionIds.push(q.id);
      }
      
      // Manifest checks
      if (q.unit && !units[q.unit]) {
        diagnostics.errors.push(`Question ${q.id} references undefined unit: ${q.unit}`);
      }
      if (q.paper && !papers[q.paper]) {
        diagnostics.errors.push(`Question ${q.id} references undefined paper: ${q.paper}`);
      }

      // Check required fields for schema-v2 flat MCQs
      if (!q.text || !Array.isArray(q.opts) || q.ans === undefined) {
        diagnostics.errors.push(`Question ${q.id} is missing schema-v2 required fields (text, opts, ans).`);
      }
      
      // Image checks
      if (q.img && !imageNames.has(q.img)) {
        diagnostics.errors.push(`Question ${q.id} references missing image: ${q.img}`);
      }
      if (q.opts) {
        for (const opt of q.opts) {
          if (opt && typeof opt === 'object' && opt.img && !imageNames.has(opt.img)) {
            diagnostics.errors.push(`Option in ${q.id} references missing image: ${opt.img}`);
          }
        }
      }
    }
  }

  // Set final state
  const state = diagnostics.errors.length > 0 ? "invalid" : "validated";
  return { state, diagnostics };
}

