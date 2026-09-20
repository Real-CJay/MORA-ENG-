
(function () {
  "use strict";
  let active = null;
  const allowed = () => typeof isAdmin === "function" && isAdmin() && !!getUserId();
  const generation = () => typeof authGeneration === "number" ? authGeneration : 0;
  const current = s => active === s && s.host.isConnected && allowed() && s.owner === getUserId() && s.generation === generation();
  const node = (tag, text) => { const el = document.createElement(tag); if(text !== undefined) el.textContent = text; return el; };
  function button(text, fn) { const b = node("button", text); b.type = "button"; b.addEventListener("click", fn); return b; }

  async function hashFile(file) {
    const buffer = await file.arrayBuffer();
    const hash = await crypto.subtle.digest("SHA-256", buffer);
    return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, "0")).join("");
  }

  async function getAuthToken() {
    if (typeof window._sb !== 'undefined' && window._sb?.auth?.getSession) {
      try {
        const { data } = await window._sb.auth.getSession();
        return data?.session?.access_token || null;
      } catch { return null; }
    }
    // Fallback for curriculum global if _sb isn't global
    if (typeof window.MoraAppGlobals?.session?.access_token === 'string') {
      return window.MoraAppGlobals.session.access_token;
    }
    return null;
  }

  async function edgeRpc(action, payload, s) {
    const token = await getAuthToken();
    if (!token) throw new Error("Not authenticated");
    const res = await fetch("https://zjjvtqcuaqyccxdklvbs.supabase.co/functions/v1/content-upload", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ action, payload }),
      signal: s?.abortController?.signal
    });
    if (!res.ok) {
      let msg = res.statusText;
      try { const errObj = await res.json(); msg = errObj.error || msg; } catch(_) {}
      throw new Error(msg);
    }
    return res.json();
  }

  async function uploadFile(s, draftId, opId, file, kind) {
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
    }, s);

    const putRes = await fetch(slot.putUrl, {
      method: "PUT",
      headers: slot.putHeaders || {
        "Content-Type": file.type,
        "If-None-Match": "*"
      },
      body: file,
      signal: s?.abortController?.signal
    });
    if (!putRes.ok) throw new Error(`R2 PUT Failed: ${putRes.status}`);

    const complete = await edgeRpc("complete", { uploadId: slot.uploadId }, s);
    return complete;
  }

  async function performUpload(s, packFile, imageFiles) {
    s.state = "uploading";
    s.abortController = new AbortController();
    s.log = ["Starting upload process..."];
    draw(s);

    const log = (msg) => {
      s.log.push(msg);
      if (current(s)) draw(s);
    };

    try {
      const packText = await packFile.text();
      s.packData = JSON.parse(packText);
      const packJson = s.packData;
      if (!packJson.moduleKey) throw new Error("Pack JSON missing moduleKey");

      const opId = crypto.randomUUID();
      log(`Begin draft for module: ${packJson.moduleKey}`);
      const draft = await edgeRpc("begin", { operationId: opId, moduleKey: packJson.moduleKey }, s);
      s.draftId = draft.draftId;
      
      log(`Uploading pack: ${packFile.name} (${packFile.size} bytes)`);
      await uploadFile(s, draft.draftId, crypto.randomUUID(), packFile, "pack");

      for (const img of imageFiles) {
        log(`Uploading image: ${img.name} (${img.size} bytes)`);
        await uploadFile(s, draft.draftId, crypto.randomUUID(), img, "image");
      }

      log("Validating draft on the Edge...");
      const valRes = await edgeRpc("validate", { draftId: draft.draftId }, s);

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

    // Wrap in mora-curriculum-admin to inherit the layout styles seamlessly
    const section = node("section");
    section.id = "mora-curriculum-admin";
    section.append(node("h2", "Upload Content"));
    section.append(node("p", "Upload Version 1 envelope packages alongside associated image assets. Content remains draft until published in Stage 12.4."));

    const layout = node("div");
    layout.className = "ca-layout";

    // Left Panel: Guide/Tree equivalent
    const tree = node("nav");
    tree.className = "ca-tree";
    tree.append(node("h3", "Upload Guide"));
    
    const guideP = node("p");
    guideP.innerHTML = `
      <strong>1. Export Content</strong><br>
      Use the local <code>quiz_manager.py</code> tool to export a module.<br><br>
      <strong>2. Select Envelope</strong><br>
      Provide the <code>upload_{subject}.json</code> generated file.<br><br>
      <strong>3. Select Images</strong><br>
      If your questions contain images, select all required PNG/JPEG/WEBP assets.<br><br>
      <strong>4. Validate</strong><br>
      The Edge Function validates dimensions and schemas securely.
    `;
    tree.append(guideP);

    // Right Panel: Form/Editor
    const editor = node("form");
    editor.className = "ca-editor";
    editor.addEventListener("submit", (e) => {
      e.preventDefault();
      const packFile = packInput.files[0];
      const imageFiles = Array.from(imgInput.files);
      if (!packFile) return;
      performUpload(s, packFile, imageFiles);
    });

    const formTitle = node("h3", s.state === "idle" ? "New Draft Upload" : "Upload Status");
    editor.append(formTitle);

    let packInput, imgInput;

    if (s.state === "idle") {
      const fieldset = node("fieldset");
      fieldset.style.border = "none"; fieldset.style.padding = "0"; fieldset.style.margin = "0";

      const packLabel = node("label", "Pack JSON File (Required)");
      packLabel.style.display = "block"; packLabel.style.marginBottom = "16px";
      packInput = node("input"); packInput.type = "file"; packInput.accept = "application/json"; packInput.required = true;
      packInput.style.display = "block"; packInput.style.marginTop = "8px";
      packLabel.append(packInput);

      const imgLabel = node("label", "Image Files (Optional)");
      imgLabel.style.display = "block"; imgLabel.style.marginBottom = "24px";
      imgInput = node("input"); imgInput.type = "file"; imgInput.accept = "image/png, image/jpeg, image/webp"; imgInput.multiple = true;
      imgInput.style.display = "block"; imgInput.style.marginTop = "8px";
      imgLabel.append(imgInput);

      fieldset.append(packLabel, imgLabel);

      const submitBtn = button("Upload & Validate", null);
      submitBtn.type = "submit";
      submitBtn.style.background = "#818cf8"; submitBtn.style.color = "#fff";
      
      fieldset.append(submitBtn);
      editor.append(fieldset);
    } else {
      const logBox = node("pre");
      logBox.style.background = "#000"; logBox.style.color = "#0f0"; logBox.style.padding = "12px"; 
      logBox.style.borderRadius = "8px"; logBox.style.whiteSpace = "pre-wrap"; logBox.style.fontSize = "0.9rem";
      logBox.textContent = (s.log || []).join("\n");
      editor.append(logBox);

      if (s.state === "error") {
        const errP = node("p", `Error: ${s.errorMsg}`);
        errP.style.color = "#f87171"; errP.style.fontWeight = "bold";
        editor.append(errP);
      } else if (s.state === "invalid") {
        const errP = node("p", "Validation Failed!");
        errP.style.color = "#f87171"; errP.style.fontWeight = "bold";
        editor.append(errP);
        const ul = node("ul");
        (s.diagnostics?.errors || []).forEach(e => ul.append(node("li", e)));
        editor.append(ul);
      } else if (s.state === "validated") {
        const succ = node("p", "Validation Passed! Draft is secured.");
        succ.style.color = "#4ade80"; succ.style.fontWeight = "bold";
        editor.append(succ);

        if (s.diagnostics?.warnings?.length) {
          const wul = node("ul");
          s.diagnostics.warnings.forEach(w => wul.append(node("li", `Warning: ${w}`)));
          editor.append(wul);
        }

        const previewBtn = button("Preview Candidate Bytes", () => {
          const previewDiv = node("div");
          previewDiv.style.marginTop = "16px"; previewDiv.style.padding = "16px"; previewDiv.style.border = "1px solid #4ade80";
          previewDiv.style.borderRadius = "8px";
          (s.packData?.questions || []).forEach(q => {
            const qdiv = node("div");
            qdiv.style.marginBottom = "24px";
            qdiv.style.background = "#0f172a";
            qdiv.style.padding = "16px";
            qdiv.style.borderRadius = "8px";
            
            const p = node("p", q.text || "[No Text]");
            p.style.fontWeight = "bold";
            p.style.marginBottom = "8px";
            qdiv.append(p);

            if (q.opts) {
              const ol = node("ol");
              q.opts.forEach((opt, i) => {
                const li = node("li", typeof opt === "string" ? opt : opt.text || "[Image Option]");
                if (q.ans === i) li.style.color = "#4ade80";
                ol.append(li);
              });
              qdiv.append(ol);
            }
            
            previewDiv.append(qdiv);
          });
          editor.append(previewDiv);
          previewBtn.disabled = true;

          if (typeof window.renderMathInElement === 'function') {
            setTimeout(() => {
              window.renderMathInElement(previewDiv, {
                throwOnError: false, delimiters: [
                  {left: '$$', right: '$$', display: true}, {left: '\\[', right: '\\]', display: true},
                  {left: '\\(', right: '\\)', display: false}, {left: '$', right: '$', display: false}
                ]
              });
            }, 40);
          }
        });
        previewBtn.style.background = "#4ade80"; previewBtn.style.color = "#000";
        editor.append(previewBtn);
      }

        const resetBtn = button("Start Over", async () => {
          if (s.draftId) {
            try { await edgeRpc("abandon", { draftId: s.draftId }); } catch (_) {}
          }
          s.state = "idle"; s.log = []; s.diagnostics = null; s.packData = null; s.draftId = null;
          draw(s);
        });
      resetBtn.style.marginTop = "16px";
      editor.append(resetBtn);
    }

    layout.append(tree, editor);
    section.append(layout);
    s.host.append(section);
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
      if (active) {
        if (active.abortController) active.abortController.abort();
        active.host.replaceChildren(); active = null;
      }
    }
  };
})();

