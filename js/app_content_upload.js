
(function () {
  "use strict";
  let active = null;
  const allowed = () => typeof isAdmin === "function" && isAdmin() && !!getUserId();
  const generation = () => typeof authGeneration === "number" ? authGeneration : 0;
  const current = s => active === s && s.host.isConnected && allowed() && s.owner === getUserId() && s.generation === generation();
  const node = (tag, text) => { const el = document.createElement(tag); if(text !== undefined) el.textContent = text; return el; };

  async function hashFile(file) {
    const buffer = await file.arrayBuffer();
    const hash = await crypto.subtle.digest("SHA-256", buffer);
    return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, "0")).join("");
  }

  async function edgeRpc(action, payload) {
    const token = typeof getAuthToken === "function" ? getAuthToken() : null;
    if (!token) throw new Error("Not authenticated");
    const res = await fetch("https://zjjvtqcuaqyccxdklvbs.supabase.co/functions/v1/content-upload", {
      method: "POST",
      headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ action, payload })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Edge RPC failed");
    return data;
  }

  async function uploadFile(draftId, opId, file, kind) {
    const sha256Hex = await hashFile(file);
    const bytes = file.size;
    const slot = await edgeRpc("reserve", {
      operationId: opId,
      draftId,
      kind,
      filename: file.name,
      mime: file.type,
      bytes,
      sha256: sha256Hex
    });

    const putRes = await fetch(slot.putUrl, {
      method: "PUT",
      headers: {
        "Content-Type": file.type,
        "If-None-Match": "*"
      },
      body: file
    });
    if (!putRes.ok) throw new Error(`R2 PUT Failed: ${putRes.status}`);

    const complete = await edgeRpc("complete", { uploadId: slot.uploadId });
    return complete;
  }

  async function performUpload(s, packFile, imageFiles) {
    s.state = "uploading";
    s.log = ["Starting upload process..."];
    draw(s);

    const log = (msg) => {
      s.log.push(msg);
      if (current(s)) draw(s);
    };

    try {
      // Parse pack to get moduleKey
      const packText = await packFile.text();
      const packJson = JSON.parse(packText);
      if (!packJson.moduleKey) throw new Error("Pack JSON missing moduleKey");

      const opId = crypto.randomUUID();
      log(`Begin draft for module: ${packJson.moduleKey}`);
      const draft = await edgeRpc("begin", { operationId: opId, moduleKey: packJson.moduleKey });
      
      log(`Uploading pack: ${packFile.name} (${packFile.size} bytes)`);
      await uploadFile(draft.draftId, crypto.randomUUID(), packFile, "pack");

      for (const img of imageFiles) {
        log(`Uploading image: ${img.name} (${img.size} bytes)`);
        await uploadFile(draft.draftId, crypto.randomUUID(), img, "image");
      }

      log("Validating draft on the Edge...");
      const valRes = await edgeRpc("validate", { draftId: draft.draftId });

      if (valRes.state === "invalid") {
        s.state = "invalid";
        s.diagnostics = valRes.diagnostics;
        log("Validation failed.");
      } else {
        s.state = "validated";
        s.diagnostics = valRes.diagnostics;
        s.packData = packJson;
        log("Validation succeeded! Ready for preview.");
      }
    } catch (err) {
      s.state = "error";
      s.errorMsg = err.message;
      log(`Error: ${err.message}`);
    }
    if (current(s)) draw(s);
  }

  function draw(s) {
    if (!current(s)) return;
    s.host.replaceChildren();

    const sec = node("section");
    sec.className = "ca-upload-section";
    sec.style.padding = "16px";
    sec.style.background = "var(--surface,#1a1d27)";
    sec.style.borderRadius = "8px";

    sec.append(node("h2", "Upload Content"));
    
    if (s.state === "idle") {
      sec.append(node("p", "Select a Version 1 envelope JSON file (exported via quiz_manager.py) and any associated images."));
      
      const form = node("form");
      form.style.display = "flex"; form.style.flexDirection = "column"; form.style.gap = "12px";
      form.style.marginTop = "16px";

      const packLabel = node("label", "Pack JSON File:");
      const packInput = node("input"); packInput.type = "file"; packInput.accept = "application/json"; packInput.required = true;
      packLabel.append(node("br"), packInput);

      const imgLabel = node("label", "Image Files (Optional):");
      const imgInput = node("input"); imgInput.type = "file"; imgInput.accept = "image/png, image/jpeg, image/webp"; imgInput.multiple = true;
      imgLabel.append(node("br"), imgInput);

      const submitBtn = node("button", "Upload & Validate");
      submitBtn.type = "submit";
      submitBtn.style.padding = "8px 16px"; submitBtn.style.background = "#818cf8"; submitBtn.style.color = "#fff"; submitBtn.style.border = "none"; submitBtn.style.borderRadius = "4px"; submitBtn.style.cursor = "pointer";
      
      form.append(packLabel, imgLabel, submitBtn);
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const packFile = packInput.files[0];
        const imageFiles = Array.from(imgInput.files);
        if (!packFile) return;
        performUpload(s, packFile, imageFiles);
      });
      sec.append(form);
    } else {
      const logBox = node("pre");
      logBox.style.background = "#000"; logBox.style.color = "#0f0"; logBox.style.padding = "12px"; logBox.style.borderRadius = "4px";
      logBox.textContent = (s.log || []).join("\n");
      sec.append(logBox);

      if (s.state === "error") {
        const errP = node("p", `Error: ${s.errorMsg}`);
        errP.style.color = "#f87171";
        sec.append(errP);
      } else if (s.state === "invalid") {
        const errP = node("h3", "Validation Failed!");
        errP.style.color = "#f87171";
        sec.append(errP);
        const ul = node("ul");
        (s.diagnostics?.errors || []).forEach(e => ul.append(node("li", e)));
        sec.append(ul);
      } else if (s.state === "validated") {
        const succ = node("h3", "Validation Passed! (Preview Mode)");
        succ.style.color = "#4ade80";
        sec.append(succ);

        if (s.diagnostics?.warnings?.length) {
          const wul = node("ul");
          s.diagnostics.warnings.forEach(w => wul.append(node("li", `Warning: ${w}`)));
          sec.append(wul);
        }

        const previewBtn = node("button", "Preview Questions");
        previewBtn.style.padding = "8px 16px"; previewBtn.style.background = "#4ade80"; previewBtn.style.color = "#000"; previewBtn.style.border = "none"; previewBtn.style.borderRadius = "4px"; previewBtn.style.cursor = "pointer";
        previewBtn.addEventListener("click", () => {
          const previewDiv = node("div");
          previewDiv.style.marginTop = "16px"; previewDiv.style.padding = "16px"; previewDiv.style.border = "1px solid #4ade80";
          
          (s.packData?.questions || []).forEach(q => {
            const qdiv = node("div");
            qdiv.style.marginBottom = "24px";
            // We can rely on app_question_render_bridge if it exposes a renderer, or just show text
            if (window.MoraQuestionRenderBridge && window.MoraQuestionRenderBridge.renderHTML) {
               qdiv.innerHTML = window.MoraQuestionRenderBridge.renderHTML(q);
            } else {
               qdiv.textContent = JSON.stringify(q, null, 2);
            }
            previewDiv.append(qdiv);
          });
          sec.append(previewDiv);
          previewBtn.disabled = true;
        });
        sec.append(previewBtn);
      }

      const resetBtn = node("button", "Start Over");
      resetBtn.style.marginTop = "16px"; resetBtn.style.display = "block";
      resetBtn.addEventListener("click", () => {
        s.state = "idle";
        s.log = [];
        s.diagnostics = null;
        s.packData = null;
        draw(s);
      });
      sec.append(resetBtn);
    }
    s.host.append(sec);
  }

  window.MoraContentUploadAdmin = {
    open(options) {
      if (!allowed()) return;
      active = {
        host: options.host,
        owner: getUserId(),
        generation: generation(),
        state: "idle"
      };
      draw(active);
    },
    close() {
      if (active) { active.host.replaceChildren(); active = null; }
    }
  };
})();

