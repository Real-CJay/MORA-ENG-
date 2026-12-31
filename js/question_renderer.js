const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

function createEl(tagName, className, text) {
  const node = document.createElement(tagName);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function appendText(parent, text) {
  parent.appendChild(document.createTextNode(String(text ?? '')));
}

function getBlockText(block) {
  if (typeof block === 'string' || typeof block === 'number') return String(block);
  return String(block?.value ?? block?.text ?? '');
}

function getLatex(block) {
  return String(block?.latex ?? block?.value ?? block?.text ?? '');
}

function getAnswerMode(question) {
  const mode = question?.answer?.mode;
  if (mode) return mode;
  if (question?.type === 'multi_select') return 'multiple';
  if (question?.type === 'mcq' || question?.type === 'image_based') return 'single';
  return null;
}

function canCheckResponse(question, value) {
  if (question?.answer?.mode === 'self_mark') return true;
  if (globalThis.MoraV2Responses?.status) return globalThis.MoraV2Responses.status(question, value) === 'complete';
  const { mode, matchMode, value: expected } = question.answer;
  if (mode === 'matching') return Array.isArray(value) && value.length === question.matching?.left?.length;
  if (mode === 'multiple') return Array.isArray(value) && value.length > 0;
  if (mode === 'numeric' || mode === 'text') {
    const required = matchMode === 'all' && Array.isArray(expected) ? expected.length : 1;
    return Array.isArray(value) && value.length >= required && value.slice(0, required).every(answer =>
      typeof answer === 'string' && !!answer.trim() && (mode !== 'numeric' || Number.isFinite(Number(answer))));
  }
  return typeof value === 'string' && !!value.trim();
}

function hasTextMathRenderer() {
  return typeof window !== 'undefined' && typeof window.MoraFormatting?.renderMath === 'function';
}
function renderTextMathIfAvailable(node) {
  if (hasTextMathRenderer()) window.MoraFormatting.renderMath(node);
  // If the required worker client is unavailable, retain safe source.
}

function resolveImage(block, context) {
  const registries = [
    context?.images,
    context?.imageRegistry,
    context?.pack?.images,
    context?.question?.imageRegistry,
    context?.question?.imagesRegistry
  ].filter(Boolean);

  if (block?.assetId) {
    for (const registry of registries) {
      if (registry && registry[block.assetId]) {
        return { assetId: block.assetId, ...registry[block.assetId] };
      }
    }
    return { assetId: block.assetId, missing: true };
  }

  if (block?.src) return { src: block.src, alt: block.alt, caption: block.caption, sourcePage: block.sourcePage };
  return { missing: true };
}

function renderSourceCaption(parent, imageDef, options = {}) {
  const bits = [];
  if (imageDef.caption) bits.push(String(imageDef.caption));
  if (!options.studyPlayer && imageDef.sourcePage !== undefined && imageDef.sourcePage !== null) {
    bits.push(`Source page ${imageDef.sourcePage}`);
  }
  if (!bits.length) return;

  const caption = createEl('figcaption', 'mq-image-caption');
  caption.textContent = bits.join(' - ');
  parent.appendChild(caption);
}

function renderImageBlock(block, parent, context, options = {}) {
  const imageDef = resolveImage(block, context);
  const figure = createEl('figure', 'mq-image-block');
  if (block?.assetId) figure.dataset.assetId = String(block.assetId);
  const unavailable = () => {
    const message = createEl('div', 'mq-image-unavailable');
    message.setAttribute('role', 'status');
    const alt = String(imageDef.alt ?? block?.alt ?? '').trim();
    message.textContent = alt ? `Figure unavailable: ${alt}` : 'Figure unavailable. You can continue with the question.';
    const img = figure.querySelector('img.mq-image');
    if (img) img.replaceWith(message);
    else figure.prepend(message);
    figure.querySelector('[data-demo-enlarge]')?.remove();
  };

  if (imageDef.missing || !imageDef.src) {
    unavailable();
    parent.appendChild(figure);
    return;
  }

  const img = createEl('img', 'mq-image');
  img.alt = String(imageDef.alt ?? block?.alt ?? '');
  img.loading = 'lazy';
  img.addEventListener('error', unavailable, { once: true });
  img.src = imageDef.src;
  if (options.studyPlayer && !img.dataset.moraLightboxBound) {
    img.dataset.moraLightboxBound = '1';
    img.title = img.title || 'Click figure to enlarge';
    img.addEventListener('click', () => {
      if (typeof window !== 'undefined' && typeof window.openImgViewer === 'function') {
        window.openImgViewer(img.currentSrc || img.src, img.alt || 'Figure', '');
      }
    });
  }
  figure.appendChild(img);
  renderSourceCaption(figure, imageDef, options);
  parent.appendChild(figure);
}

function renderMathBlock(block, parent) {
  const displayMode = block?.display !== false;
  const wrapper = createEl(displayMode ? 'div' : 'span', displayMode ? 'mq-math-display' : 'mq-math-inline');
  const latex = getLatex(block);

  wrapper.textContent = latex;

  parent.appendChild(wrapper);
  if (window.MoraFormatting?.renderExpression) {
    window.MoraFormatting.renderExpression(wrapper, latex, {displayMode});
  } else {
    wrapper.appendChild(createEl('span', 'format-warning', 'Some math could not be rendered. The original text is retained.'));
  }
}

const CODE_TOKEN_RE = /("[^"]*"|'[^']*'|\b(?:def|class|return|if|elif|else|for|in|while|and|or|not|True|False|None|try|except|with|as|pass|break|continue|self|match|case|global|BEGIN|END|IF|ENDIF|RETURN|WHILE|ENDWHILE|REPEAT|UNTIL|FOR|TO|ENDFOR|INPUT|OUTPUT)\b|\b(?:len|range|print|type|int|str|list|open|input)\b|\b\d+(?:\.\d+)?\b|[<>!=]=|[+\-*/%]=?)/g;
const CODE_KW_RE = /^(def|class|return|if|elif|else|for|in|while|and|or|not|True|False|None|try|except|with|as|pass|break|continue|self|match|case|global|BEGIN|END|IF|ENDIF|RETURN|WHILE|ENDWHILE|REPEAT|UNTIL|FOR|TO|ENDFOR|INPUT|OUTPUT)$/;
const CODE_FN_RE = /^(len|range|print|type|int|str|list|open|input)$/;
const CODE_NUM_RE = /^\d+(?:\.\d+)?$/;
const CODE_OP_RE = /^([<>!=]=|[+\-*/%]=?)$/;

let liveCodeColorMode = 'mono';
const codeModeSubscribers = new Set();

function populateCodeElement(codeEl, source, colorMode) {
  codeEl.replaceChildren();
  const raw = String(source ?? '');
  if (colorMode !== 'color') {
    codeEl.textContent = raw;
    return;
  }
  const lines = raw.split('\n');
  lines.forEach((line, idx) => {
    const lineSpan = createEl('span', 'mq-code-line');
    lineSpan.dataset.line = String(idx + 1);
    const commentIdx = line.indexOf('#');
    const codeSeg = commentIdx !== -1 ? line.slice(0, commentIdx) : line;
    const commentSeg = commentIdx !== -1 ? line.slice(commentIdx) : '';
    const parts = codeSeg.split(CODE_TOKEN_RE);
    for (const tok of parts) {
      if (!tok) continue;
      if (tok[0] === '"' || tok[0] === "'") {
        lineSpan.appendChild(createEl('span', 'mq-tok-str', tok));
      } else if (CODE_KW_RE.test(tok)) {
        lineSpan.appendChild(createEl('span', 'mq-tok-kw', tok));
      } else if (CODE_FN_RE.test(tok)) {
        lineSpan.appendChild(createEl('span', 'mq-tok-fn', tok));
      } else if (CODE_NUM_RE.test(tok)) {
        lineSpan.appendChild(createEl('span', 'mq-tok-num', tok));
      } else if (CODE_OP_RE.test(tok)) {
        lineSpan.appendChild(createEl('span', 'mq-tok-op', tok));
      } else {
        lineSpan.appendChild(document.createTextNode(tok));
      }
    }
    if (commentSeg) lineSpan.appendChild(createEl('span', 'mq-tok-com', commentSeg));
    codeEl.appendChild(lineSpan);
    if (idx < lines.length - 1) {
      codeEl.appendChild(document.createTextNode('\n'));
    }
  });
}

function setLiveCodeColorMode(nextMode) {
  const normalized = nextMode === 'color' ? 'color' : 'mono';
  if (liveCodeColorMode === normalized) return;
  liveCodeColorMode = normalized;
  for (const sub of [...codeModeSubscribers]) {
    if (!sub.isAlive()) {
      codeModeSubscribers.delete(sub);
      continue;
    }
    sub.apply(normalized);
  }
}

export function renderCodeBlock(block, options = {}, context = null) {
  const language = String(block?.language ?? '').trim();
  const source = String(block?.value ?? block?.code ?? '');
  if (language.toLowerCase() === 'expression' && !source.includes('\n')) {
    const exprBox = createEl('div', 'mq-expression-box');
    const exprCode = createEl('code', 'mq-expression-code', source);
    exprBox.appendChild(exprCode);
    return exprBox;
  }

  const wrapper = createEl('div', 'mq-code-block');
  wrapper.dataset.codeColorMode = liveCodeColorMode;
  const top = createEl('div', 'mq-code-toolbar');
  const label = createEl('span', 'mq-code-language', language || 'code');

  const actions = createEl('div', 'mq-code-actions');
  const toggleGroup = createEl('div', 'mq-code-mode-toggle');
  toggleGroup.setAttribute('role', 'group');
  toggleGroup.setAttribute('aria-label', 'Code color mode');

  const monoBtn = createEl('button', 'mq-code-mode-btn', 'B&W');
  monoBtn.type = 'button';
  monoBtn.dataset.codeMode = 'mono';
  monoBtn.setAttribute('aria-pressed', String(liveCodeColorMode === 'mono'));

  const colorBtn = createEl('button', 'mq-code-mode-btn', 'Color');
  colorBtn.type = 'button';
  colorBtn.dataset.codeMode = 'color';
  colorBtn.setAttribute('aria-pressed', String(liveCodeColorMode === 'color'));

  toggleGroup.append(monoBtn, colorBtn);

  const copyButton = createEl('button', 'mq-copy-button', 'Copy');
  copyButton.type = 'button';
  actions.append(toggleGroup, copyButton);
  top.append(label, actions);

  const pre = createEl('pre', 'mq-code-pre');
  const code = createEl('code', language ? `language-${language}` : '');
  populateCodeElement(code, source, liveCodeColorMode);
  pre.appendChild(code);

  const applyMode = mode => {
    wrapper.dataset.codeColorMode = mode;
    monoBtn.setAttribute('aria-pressed', String(mode === 'mono'));
    colorBtn.setAttribute('aria-pressed', String(mode === 'color'));
    populateCodeElement(code, source, mode);
  };

  const subscriber = {
    isAlive: () => wrapper.isConnected,
    apply: applyMode
  };
  codeModeSubscribers.add(subscriber);
  if (Array.isArray(context?.cleanups)) {
    context.cleanups.push(() => codeModeSubscribers.delete(subscriber));
  }

  monoBtn.addEventListener('click', () => {
    if (liveCodeColorMode === 'mono') applyMode('mono');
    else setLiveCodeColorMode('mono');
  });
  colorBtn.addEventListener('click', () => {
    if (liveCodeColorMode === 'color') applyMode('color');
    else setLiveCodeColorMode('color');
  });

  copyButton.addEventListener('click', async () => {
    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
      copyButton.textContent = 'Unavailable';
      setTimeout(() => { copyButton.textContent = 'Copy'; }, 1200);
      return;
    }

    try {
      await navigator.clipboard.writeText(source);
      copyButton.textContent = 'Copied!';
    } catch {
      copyButton.textContent = 'Copy failed';
    }
    setTimeout(() => { copyButton.textContent = 'Copy'; }, 1200);
  });

  wrapper.append(top, pre);

  return wrapper;
}

function createExpandRefButton(label, onClick) {
  const btn = createEl('button', 'mq-expand-btn');
  btn.type = 'button';
  btn.setAttribute('aria-label', label);
  btn.title = label;
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>';
  btn.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    onClick();
  });
  return btn;
}

function renderTableBlock(block, parent, options = {}) {
  const rows = Array.isArray(block?.rows) ? block.rows : [];
  const scroll = createEl('div', 'mq-table-scroll');
  const table = createEl('table', 'mq-table mora-math-scope');
  const useHeader = Boolean(block?.header) && rows.length > 0;
  const bodyRows = useHeader ? rows.slice(1) : rows;

  if (options?.studyPlayer && options?.role !== 'stimulus') {
    const bar = createEl('div', 'mq-table-bar');
    bar.appendChild(createExpandRefButton('Expand table', () => {
      if (typeof window !== 'undefined' && typeof window.openReferenceViewer === 'function') {
        window.openReferenceViewer(scroll, 'Table');
      }
    }));
    scroll.appendChild(bar);
  }

  if (useHeader) {
    const thead = document.createElement('thead');
    const tr = document.createElement('tr');
    for (const cell of rows[0]) {
      const th = document.createElement('th');
      th.textContent = String(cell ?? '');
      tr.appendChild(th);
    }
    thead.appendChild(tr);
    table.appendChild(thead);
  }

  const tbody = document.createElement('tbody');
  for (const row of bodyRows) {
    const tr = document.createElement('tr');
    const cells = Array.isArray(row) ? row : [row];
    for (const cell of cells) {
      const td = document.createElement('td');
      td.textContent = String(cell ?? '');
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  scroll.appendChild(table);
  parent.appendChild(scroll);
  renderTextMathIfAvailable(table);
}

const PLAYGROUND_ASSET_VERSION = '327';
let playgroundsBundlePromise = null;
function loadClassicScript(src) {
  return new Promise((resolve, reject) => {
    const existing = [...document.querySelectorAll('script[src]')].find(s => s.getAttribute('src') === src);
    if (existing) {
      if (existing.dataset.loaded === '1') { resolve(); return; }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = false;
    script.addEventListener('load', () => { script.dataset.loaded = '1'; resolve(); }, { once: true });
    script.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), { once: true });
    (document.head || document.documentElement).appendChild(script);
  });
}

function loadPlaygroundsBundle() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.reject(new Error('PLAYGROUND_ENVIRONMENT_UNAVAILABLE'));
  }
  if (window.MoraPlaygrounds) return Promise.resolve(window.MoraPlaygrounds);
  if (!playgroundsBundlePromise) {
    playgroundsBundlePromise = (async () => {
      if (!window.MoraReactRuntime) {
        await loadClassicScript(`/vendor/react-question/react-runtime.min.js?v=${PLAYGROUND_ASSET_VERSION}`);
      }
      if (!window.MoraPlaygrounds) {
        await loadClassicScript(`/vendor/react-question/playgrounds.min.js?v=${PLAYGROUND_ASSET_VERSION}`);
      }
      if (!window.MoraPlaygrounds) throw new Error('MoraPlaygrounds unavailable');
      return window.MoraPlaygrounds;
    })().catch(error => {
      playgroundsBundlePromise = null;
      throw error;
    });
  }
  return playgroundsBundlePromise;
}

function renderPlaygroundBlock(block, parent, context, options = {}) {
  if (options?.disablePlaygrounds || context?.disablePlaygrounds || (typeof window !== 'undefined' && window.MORA_PLAYGROUNDS_ENABLED === false)) {
    return;
  }
  const kind = String(block?.kind || '').trim();
  const placement = options?.role || 'body';
  const figure = createEl('figure', 'mq-playground-block');
  figure.dataset.playgroundKind = kind;
  figure.dataset.playgroundRole = placement;

  const stage = createEl('div', 'mq-playground-stage');
  const status = createEl('p', 'mq-playground-status', kind ? 'Loading interactive visual…' : 'Interactive visual unavailable.');
  status.setAttribute('role', 'status');
  stage.appendChild(status);
  figure.appendChild(stage);

  if (typeof block?.caption === 'string' && block.caption.trim()) {
    const caption = createEl('figcaption', 'mq-playground-caption', block.caption.trim());
    renderTextMathIfAvailable(caption);
    figure.appendChild(caption);
  }

  parent.appendChild(figure);
  if (!kind) return;

  let disposed = false;
  let handle = null;
  let disconnectObserver = null;
  const cleanup = () => {
    disposed = true;
    disconnectObserver?.disconnect();
    disconnectObserver = null;
    try { handle?.dispose?.(); } catch {}
    handle = null;
  };
  if (Array.isArray(context?.cleanups)) context.cleanups.push(cleanup);

  loadPlaygroundsBundle()
    .then(async api => {
      if (disposed || !stage.isConnected) return;
      const available = api && (typeof api.load === 'function'
        ? await api.load(kind, { assetVersion: PLAYGROUND_ASSET_VERSION })
        : (typeof api.has === 'function' && api.has(kind)));
      if (disposed || !stage.isConnected) return;
      if (!available || typeof api.has !== 'function' || !api.has(kind)) {
        status.textContent = `Interactive visual "${kind}" is unavailable. You can continue with the question.`;
        return;
      }
      status.remove();
      figure.dataset.playgroundReveal = typeof api.resolveReveal === 'function'
        ? api.resolveReveal(kind, block.config, placement)
        : 'explore';
      handle = api.mount(stage, { kind, config: block.config, placement });
      if (typeof MutationObserver === 'function' && stage.parentNode) {
        disconnectObserver = new MutationObserver(() => {
          if (!stage.isConnected) cleanup();
        });
        disconnectObserver.observe(document.body || document.documentElement, { childList: true, subtree: true });
      }
    })
    .catch(() => {
      if (disposed) return;
      if (!status.isConnected) stage.replaceChildren(status);
      status.textContent = `Interactive visual "${kind}" is unavailable. You can continue with the question.`;
    });
}

export function renderBlock(block, parent, context = {}, options = {}) {
  if (block === null || block === undefined) return;
  if (typeof block === 'string' || typeof block === 'number') {
    const paragraph = createEl('p', 'mq-text-block mora-math-scope');
    if (options.role === 'option') paragraph.setAttribute('data-mora-displaystyle-inline', '1');
    paragraph.textContent = String(block);
    parent.appendChild(paragraph);
    renderTextMathIfAvailable(paragraph);
    return;
  }

  const type = block.type;
  if (type === 'text') {
    const text = String(getBlockText(block));
    if (!block.inline && options.role === 'explanation' && renderStructuredExplanationText(text, parent, context)) return;
    if (!block.inline && (options.role === 'stimulus' || options.studyPlayer) && renderDefinitionCards(text, parent, options)) return;
    if (!block.inline && (options.studyPlayer || options.studyLayout || options.role === 'stimulus') && renderGivenDataCard(text, parent)) return;
    if (options.studyLayout && !block.inline && renderStatementList(text, parent)) return;
    if (options.studyLayout && options.studyPlayer && options.role === 'body' && !block.inline && renderLeadAndPrompt(text, parent)) return;
    const paragraph = createEl(block.inline ? 'span' : 'p', 'mq-text-block mora-math-scope');
    if (options.role === 'option') paragraph.setAttribute('data-mora-displaystyle-inline', '1');
    paragraph.textContent = text;
    parent.appendChild(paragraph);
    renderTextMathIfAvailable(paragraph);
  } else if (type === 'math') {
    const expState = options.role === 'explanation' ? context?._expState : null;
    if (expState?.lastStepBody) {
      renderMathBlock(block, expState.lastStepBody);
      expState.attachedMathOnStep = true;
    } else {
      renderMathBlock(block, parent);
    }
  } else if (type === 'image') {
    if (options?.suppressAssetId && block?.assetId === options.suppressAssetId) return;
    if (context?.suppressAssetId && block?.assetId === context.suppressAssetId) return;
    renderImageBlock(block, parent, context, options);
  } else if (type === 'code') {
    parent.appendChild(renderCodeBlock(block, options, context));
  } else if (type === 'table') {
    renderTableBlock(block, parent, options);
  } else if (type === 'playground') {
    renderPlaygroundBlock(block, parent, context, options);
  } else {
    const warning = createEl('div', 'mq-render-warning');
    warning.textContent = `Unsupported block type: ${String(type ?? 'unknown')}`;
    parent.appendChild(warning);
  }
}

function buildMathRanges(str) {
  const ranges = [];
  let i = 0;
  while (i < str.length) {
    if (str[i] === '\\' && i + 1 < str.length) {
      if (str[i + 1] === '(') {
        const end = str.indexOf('\\)', i + 2);
        if (end !== -1) {
          ranges.push([i, end + 1]);
          i = end + 2;
          continue;
        }
      } else if (str[i + 1] === '[') {
        const end = str.indexOf('\\]', i + 2);
        if (end !== -1) {
          ranges.push([i, end + 1]);
          i = end + 2;
          continue;
        }
      }
      i += 2;
      continue;
    }
    if (str[i] === '$') {
      const isDisplay = str[i + 1] === '$';
      const delim = isDisplay ? '$$' : '$';
      let j = i + delim.length;
      while (j < str.length) {
        if (str[j] === '\\' && j + 1 < str.length) { j += 2; continue; }
        if (isDisplay ? (str[j] === '$' && str[j + 1] === '$') : (str[j] === '$')) {
          ranges.push([i, j + delim.length - 1]);
          i = j + delim.length;
          j = -1;
          break;
        }
        j++;
      }
      if (j === -1) continue;
    }
    i++;
  }
  return pos => ranges.some(([a, b]) => pos >= a && pos <= b);
}

const SOL_SECTION_HEAD_SRC = '(?:Part\\s+[0-9A-Za-z()]+(?:\\s*[—–-]\\s*[^:\\n]{1,160})?|Case\\s+[0-9A-Za-z()]+(?:\\s*[—–-]\\s*[^:\\n]{1,160})?|Method\\s+\\d+(?:\\s*[—–-]\\s*[^:\\n]{1,160})?|Step\\s+\\d+\\s*[—–-]\\s*[^:\\n]{1,160}|Conclusion|Final\\s+Answer)';
const SOL_SECTION_LEADING_RE = new RegExp(`^(${SOL_SECTION_HEAD_SRC})\\s*:\\s*([\\s\\S]*)$`, 'i');
const SOL_SECTION_INLINE_RE = new RegExp(`(?:^|(?:[.!?]|\\.\\$)\\s+)(${SOL_SECTION_HEAD_SRC})\\s*:`, 'gi');
const SOL_IDEA_LEADING_RE = /^(Basic\s+idea|Key\s+idea|Approach)\s*:\s*([\s\S]+)$/i;
const SOL_HEADING_STEP_RE = /^(\d{1,2})\.\s+([^:\n]{2,120}):(?:\s+([\s\S]*))?$/;
const SOL_BULLET_RE = /^[•\-]\s+([\s\S]+)$/;

function splitSolutionChunks(prose) {
  const rawLines = prose.split(/\r?\n+/).map(l => l.trim()).filter(Boolean);
  const chunks = [];
  for (const line of rawLines) {
    const insideMath = buildMathRanges(line);
    const splitPoints = [];
    SOL_SECTION_INLINE_RE.lastIndex = 0;
    let m;
    while ((m = SOL_SECTION_INLINE_RE.exec(line)) !== null) {
      const headStart = m.index + m[0].indexOf(m[1]);
      if (headStart > 0 && !insideMath(headStart)) {
        splitPoints.push(headStart);
      }
    }
    if (!splitPoints.length) {
      chunks.push(line);
    } else {
      let prev = 0;
      for (const pt of splitPoints) {
        const part = line.slice(prev, pt).trim();
        if (part) chunks.push(part);
        prev = pt;
      }
      const tail = line.slice(prev).trim();
      if (tail) chunks.push(tail);
    }
  }
  return chunks;
}

function renderStructuredExplanationText(rawText, parent, context) {
  const trimmed = String(rawText || '').trim();
  if (!trimmed) return false;
  const expState = context?._expState || null;
  let rendered = false;

  const segments = trimmed.split(/(\$\$[\s\S]+?\$\$)/g);
  for (const seg of segments) {
    const s = seg.trim();
    if (!s) continue;
    if (s.startsWith('$$') && s.endsWith('$$') && s.length > 4) {
      const target = expState?.lastStepBody || parent;
      renderMathBlock({ type: 'math', latex: s.slice(2, -2).trim(), display: true }, target);
      if (expState?.lastStepBody) expState.attachedMathOnStep = true;
      rendered = true;
      continue;
    }

    const chunks = splitSolutionChunks(s);
    for (let chunk of chunks) {
      if (!chunk) continue;
      const headInsideMath = buildMathRanges(chunk);

      const ideaMatch = SOL_IDEA_LEADING_RE.exec(chunk);
      if (ideaMatch && !headInsideMath(ideaMatch[1].length)) {
        const ideaBox = createEl('div', 'mora-sol-idea');
        const ideaHead = createEl('div', 'mora-sol-idea-head');
        const ideaIcon = createEl('span', 'mora-sol-idea-icon');
        ideaIcon.setAttribute('aria-hidden', 'true');
        ideaIcon.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>';
        const labelRaw = ideaMatch[1].trim().toLowerCase();
        const labelText = labelRaw === 'key idea' ? 'Key Idea' : labelRaw === 'approach' ? 'Approach' : 'Basic Idea';
        ideaHead.append(ideaIcon, createEl('span', 'mora-sol-idea-label', labelText));
        const ideaText = createEl('p', 'mora-sol-idea-text mora-math-scope', ideaMatch[2].trim());
        renderTextMathIfAvailable(ideaText);
        ideaBox.append(ideaHead, ideaText);
        parent.appendChild(ideaBox);
        if (expState) {
          expState.lastStepBody = null;
          expState.activeHeadingStepBody = null;
          expState.attachedMathOnStep = false;
        }
        rendered = true;
        continue;
      }

      const leadMatch = SOL_SECTION_LEADING_RE.exec(chunk);
      if (leadMatch) {
        const colonIdx = leadMatch[1].length;
        if (!headInsideMath(colonIdx)) {
          const headingText = leadMatch[1].trim();
          const idx = expState ? expState.sectionIndex++ : 0;
          const explicitPart = /Part\s+((?:\([0-9a-z]+\))+)/i.exec(headingText);
          const partLabel = explicitPart ? explicitPart[1].toLowerCase() : `(${String.fromCharCode(97 + (idx % 26))})`;
          const sec = createEl('div', 'mora-sol-section');
          const secLeft = createEl('div', 'mora-sol-section-left');
          const partPill = createEl('span', 'mora-sol-part-pill', partLabel);
          partPill.dataset.partIdx = String(idx);
          const badgeEl = createEl('span', 'mora-sol-section-badge mora-math-scope', headingText);
          renderTextMathIfAvailable(badgeEl);
          secLeft.append(partPill, badgeEl);
          const countEl = createEl('span', 'mora-sol-section-count');
          countEl.hidden = true;
          sec.append(secLeft, countEl);
          parent.appendChild(sec);
          if (expState) {
            expState.lastStepNum = 0;
            expState.lastStepBody = null;
            expState.activeHeadingStepBody = null;
            expState.attachedMathOnStep = false;
            expState.currentSectionCountEl = countEl;
            expState.currentSectionSteps = 0;
            expState.currentSectionLabel = headingText;
          }
          rendered = true;
          chunk = leadMatch[2].trim();
          if (!chunk) continue;
        }
      }

      const insideMath = buildMathRanges(chunk);
      const stepRe = /(?:^|(?:[.:;!?]|\.\$)\s+)(\d{1,2})\.\s+(?=\S)/g;
      const rawMarkers = [];
      let m;
      while ((m = stepRe.exec(chunk)) !== null) {
        const numStr = m[1];
        const numOffset = m[0].lastIndexOf(numStr + '.');
        const numPos = m.index + (numOffset >= 0 ? numOffset : 0);
        if (!insideMath(numPos)) {
          rawMarkers.push({
            num: Number(numStr),
            numPos,
            bodyStart: m.index + m[0].length
          });
        }
      }

      const prevNum = expState ? expState.lastStepNum : 0;
      const expectedNext = prevNum >= 1 ? prevNum + 1 : 1;

      const headingStepMatch = rawMarkers.length <= 1 ? SOL_HEADING_STEP_RE.exec(chunk) : null;
      if (headingStepMatch) {
        const hNum = Number(headingStepMatch[1]);
        const hColonPos = chunk.indexOf(':', headingStepMatch[1].length + 2);
        if ((hNum === expectedNext || hNum === 1) && hColonPos >= 0 && !insideMath(hColonPos)) {
          const reuseWrap = parent.lastElementChild?.classList?.contains?.('mora-sol-steps');
          const stepsWrap = reuseWrap ? parent.lastElementChild : createEl('div', 'mora-sol-steps');
          const stepEl = createEl('div', 'mora-sol-step');
          stepEl.appendChild(createEl('span', 'mora-sol-step-num', String(hNum)));
          const stepBody = createEl('div', 'mora-sol-step-body mora-math-scope');
          const titleEl = createEl('div', 'mora-sol-step-title mora-math-scope', headingStepMatch[2].trim());
          renderTextMathIfAvailable(titleEl);
          stepBody.appendChild(titleEl);
          const restText = String(headingStepMatch[3] || '').trim();
          if (restText) {
            const textEl = createEl('p', 'mora-sol-step-text mora-math-scope', restText);
            renderTextMathIfAvailable(textEl);
            stepBody.appendChild(textEl);
          }
          stepEl.appendChild(stepBody);
          if (typeof context?.onAskStep === 'function') {
            const askBtn = createEl('button', 'mora-sol-step-ask');
            askBtn.type = 'button';
            askBtn.setAttribute('aria-label', `Ask Januda Ayya about step ${hNum}`);
            askBtn.innerHTML = '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg><span>Ask Januda Ayya</span>';
            const sectionLabel = expState?.currentSectionLabel || '';
            const excerpt = `${headingStepMatch[2].trim()}${restText ? ': ' + restText : ''}`.slice(0, 140);
            askBtn.addEventListener('click', () => {
              context.onAskStep({ stepNum: hNum, text: excerpt, section: sectionLabel });
            });
            stepEl.appendChild(askBtn);
          }
          stepsWrap.appendChild(stepEl);
          if (!reuseWrap) parent.appendChild(stepsWrap);
          if (expState) {
            expState.lastStepNum = hNum;
            expState.lastStepBody = stepBody;
            expState.activeHeadingStepBody = stepBody;
            expState.attachedMathOnStep = false;
            expState.currentSectionSteps = (expState.currentSectionSteps || 0) + 1;
            if (expState.currentSectionCountEl) {
              expState.currentSectionCountEl.textContent = `${expState.currentSectionSteps} ${expState.currentSectionSteps === 1 ? 'step' : 'steps'}`;
              expState.currentSectionCountEl.hidden = false;
            }
          }
          rendered = true;
          continue;
        }
      }

      const validMarkers = [];
      let expected = expectedNext;
      for (const mk of rawMarkers) {
        if (validMarkers.length === 0) {
          if (mk.num === expected) {
            validMarkers.push(mk);
            expected = mk.num + 1;
          } else if (mk.num === 1) {
            validMarkers.push(mk);
            expected = 2;
          }
        } else if (mk.num === expected) {
          validMarkers.push(mk);
          expected = mk.num + 1;
        }
      }

      const acceptSteps = validMarkers.length >= 2 ||
        (validMarkers.length === 1 && prevNum >= 1 && validMarkers[0].num === prevNum + 1);

      if (acceptSteps) {
        const prefix = chunk.slice(0, validMarkers[0].numPos).trim();
        if (prefix) {
          const p = createEl('p', 'mq-text-block mora-sol-prose mora-math-scope', prefix);
          renderTextMathIfAvailable(p);
          parent.appendChild(p);
        }
        const reuseWrap = !prefix && parent.lastElementChild?.classList?.contains?.('mora-sol-steps');
        const stepsWrap = reuseWrap ? parent.lastElementChild : createEl('div', 'mora-sol-steps');
        for (let k = 0; k < validMarkers.length; k++) {
          const cur = validMarkers[k];
          const endPos = k + 1 < validMarkers.length ? validMarkers[k + 1].numPos : chunk.length;
          const bodyText = chunk.slice(cur.bodyStart, endPos).trim();
          const stepEl = createEl('div', 'mora-sol-step');
          stepEl.appendChild(createEl('span', 'mora-sol-step-num', String(cur.num)));
          const stepBody = createEl('div', 'mora-sol-step-body mora-math-scope');
          const titleMatch = /^\*\*([^*\n]{2,56})\*\*\s*(?:[—–:-]\s*)([\s\S]+)$/.exec(bodyText);
          if (titleMatch) {
            const titleEl = createEl('div', 'mora-sol-step-title mora-math-scope', titleMatch[1].trim());
            renderTextMathIfAvailable(titleEl);
            const textEl = createEl('p', 'mora-sol-step-text mora-math-scope', titleMatch[2].trim());
            renderTextMathIfAvailable(textEl);
            stepBody.append(titleEl, textEl);
          } else {
            const textEl = createEl('p', 'mora-sol-step-text mora-math-scope', bodyText);
            renderTextMathIfAvailable(textEl);
            stepBody.appendChild(textEl);
          }
          stepEl.appendChild(stepBody);
          if (typeof context?.onAskStep === 'function') {
            const askBtn = createEl('button', 'mora-sol-step-ask');
            askBtn.type = 'button';
            askBtn.setAttribute('aria-label', `Ask Januda Ayya about step ${cur.num}`);
            askBtn.innerHTML = '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg><span>Ask Januda Ayya</span>';
            const stepNum = cur.num;
            const sectionLabel = expState?.currentSectionLabel || '';
            askBtn.addEventListener('click', () => {
              context.onAskStep({ stepNum, text: bodyText.slice(0, 140), section: sectionLabel });
            });
            stepEl.appendChild(askBtn);
          }
          stepsWrap.appendChild(stepEl);
          if (expState) {
            expState.lastStepBody = stepBody;
            expState.activeHeadingStepBody = null;
            expState.attachedMathOnStep = false;
            expState.currentSectionSteps = (expState.currentSectionSteps || 0) + 1;
            if (expState.currentSectionCountEl) {
              expState.currentSectionCountEl.textContent = `${expState.currentSectionSteps} ${expState.currentSectionSteps === 1 ? 'step' : 'steps'}`;
              expState.currentSectionCountEl.hidden = false;
            }
          }
        }
        if (!reuseWrap) parent.appendChild(stepsWrap);
        if (expState) expState.lastStepNum = validMarkers[validMarkers.length - 1].num;
        rendered = true;
      } else {
        const bulletMatch = SOL_BULLET_RE.exec(chunk);
        if (bulletMatch) {
          const target = expState?.activeHeadingStepBody || parent;
          const reuseUl = target.lastElementChild?.classList?.contains?.('mora-sol-bullets');
          const ul = reuseUl ? target.lastElementChild : createEl('ul', 'mora-sol-bullets');
          const li = createEl('li', 'mora-sol-bullet mora-math-scope');
          const bulletBody = bulletMatch[1].trim();
          const bMath = buildMathRanges(bulletBody);
          const bLabelMatch = /^([^:\n]{2,52}):\s+([\s\S]+)$/.exec(bulletBody);
          if (bLabelMatch && !bMath(bLabelMatch[1].length)) {
            const strong = createEl('strong', 'mora-sol-bullet-label mora-math-scope', `${bLabelMatch[1].trim()}:`);
            const span = createEl('span', 'mora-sol-bullet-body mora-math-scope', ` ${bLabelMatch[2].trim()}`);
            li.append(strong, span);
          } else {
            li.textContent = bulletBody;
          }
          renderTextMathIfAvailable(li);
          ul.appendChild(li);
          if (!reuseUl) target.appendChild(ul);
          rendered = true;
          continue;
        }
        if (expState?.activeHeadingStepBody) {
          const isConc = /^(?:Hence|Therefore|Thus|Consequently)\b/i.test(chunk);
          const p = createEl('p', isConc ? 'mora-sol-step-conclusion mora-math-scope' : 'mora-sol-step-text mora-math-scope', chunk);
          renderTextMathIfAvailable(p);
          expState.activeHeadingStepBody.appendChild(p);
          rendered = true;
          continue;
        }
        if (expState?.lastStepBody && expState.attachedMathOnStep && /^(?:Hence|Therefore|Thus|Consequently|So)\b/i.test(chunk)) {
          const conc = createEl('p', 'mora-sol-step-conclusion mora-math-scope', chunk);
          renderTextMathIfAvailable(conc);
          expState.lastStepBody.appendChild(conc);
          expState.lastStepBody = null;
          expState.attachedMathOnStep = false;
          rendered = true;
          continue;
        }
        if (expState) {
          expState.lastStepBody = null;
          expState.attachedMathOnStep = false;
        }
        const p = createEl('p', 'mq-text-block mora-sol-prose mora-math-scope', chunk);
        renderTextMathIfAvailable(p);
        parent.appendChild(p);
        rendered = true;
      }
    }
  }
  return rendered;
}

function renderDefinitionCards(text, parent, options = {}) {
  const rawLines = text.trim().split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  if (rawLines.length < 2) return false;
  const items = [];
  const headerLines = [];
  for (const line of rawLines) {
    const m = /^(\d+)\.\s+(?:([^:\n]{2,52}?)\s*::\s*)?(.+)$/.exec(line);
    if (m) {
      items.push({ num: m[1], title: m[2] ? m[2].trim() : '', body: m[3].trim() });
    } else if (items.length === 0) {
      headerLines.push(line);
    } else {
      items[items.length - 1].body += `\n${line}`;
    }
  }
  const hasExplicitTitles = items.some(it => Boolean(it.title));
  const isMathStimulusList = options.role === 'stimulus' && /\$\$|\\\[|\\(?:frac|int|sum|lim|sqrt)\b/.test(text);
  if (items.length < 2 || (!hasExplicitTitles && !isMathStimulusList)) return false;

  const wrap = createEl('div', 'mora-ref-def-list');
  if (headerLines.length) {
    const lead = createEl('p', 'mora-ref-def-lead mora-math-scope', headerLines.join(' '));
    renderTextMathIfAvailable(lead);
    wrap.appendChild(lead);
  }
  for (const item of items) {
    const card = createEl('div', 'mora-ref-def');
    const head = createEl('div', 'mora-ref-def-head');
    head.appendChild(createEl('span', 'mora-ref-def-num', item.num));
    if (item.title) head.appendChild(createEl('span', 'mora-ref-def-title', item.title));
    card.appendChild(head);

    const bodyWrap = createEl('div', 'mora-ref-def-body');
    const segments = item.body.split(/(\$\$[\s\S]+?\$\$)/g);
    for (const seg of segments) {
      const trimmed = seg.trim();
      if (!trimmed) continue;
      if (trimmed.startsWith('$$') && trimmed.endsWith('$$') && trimmed.length > 4) {
        renderMathBlock({ type: 'math', latex: trimmed.slice(2, -2).trim(), display: true }, bodyWrap);
      } else {
        const p = createEl('p', 'mora-ref-def-text mora-math-scope', trimmed);
        renderTextMathIfAvailable(p);
        bodyWrap.appendChild(p);
      }
    }
    card.appendChild(bodyWrap);
    wrap.appendChild(card);
  }
  parent.appendChild(wrap);
  return true;
}

function splitOutsideMath(input, separatorRe) {
  const parts = [];
  let buf = '';
  let inMath = false;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === '\\' && i + 1 < input.length) {
      buf += ch + input[i + 1];
      i++;
      continue;
    }
    if (ch === '$') {
      inMath = !inMath;
      buf += ch;
      continue;
    }
    if (!inMath) {
      const slice = input.slice(i);
      const m = separatorRe.exec(slice);
      if (m && m.index === 0) {
        parts.push(buf.trim());
        buf = '';
        i += m[0].length - 1;
        continue;
      }
    }
    buf += ch;
  }
  if (buf.trim()) parts.push(buf.trim());
  return parts.filter(Boolean);
}

function renderGivenDataCard(text, parent) {
  const trimmed = String(text || '').trim();
  if (!trimmed || trimmed.length > 600 || /\r?\n\s*\r?\n/.test(trimmed)) return false;
  const m = /^Given(?:\s+data)?\s*:\s*([\s\S]+)$/i.exec(trimmed);
  if (!m) return false;
  const body = m[1].trim();
  if (!body) return false;
  const hasDotOrPipe = /[·|]/.test(body);
  const items = hasDotOrPipe
    ? splitOutsideMath(body, /^\s*(?:·|\|)\s*/)
    : splitOutsideMath(body, /^\s*\r?\n\s*/);
  if (!items.length || items.some(item => item.length > 220)) return false;
  if (items.length === 1 && (items[0].length > 120 || !/[=0-9]/.test(items[0]))) return false;

  const box = createEl('div', 'mora-given-data-box');
  box.appendChild(createEl('div', 'mora-given-data-title', 'Given Data'));
  const chips = createEl('div', 'mora-given-data-chips');
  for (const item of items) {
    const chip = createEl('span', 'mora-given-data-chip mora-math-scope', item);
    chips.appendChild(chip);
    renderTextMathIfAvailable(chip);
  }
  box.appendChild(chips);
  parent.appendChild(box);
  return true;
}

const ROMAN_ORDER = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'];
const ALPHA_ORDER = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

function splitInlineRomanStatements(line) {
  if (!line || /\$\$|\\\[/.test(line)) return null;
  const matches = [];
  const tokenRe = /(?:^|\s)((?:\((?:i{1,3}|iv|v|vi{0,3}|ix|x)\)|(?:i{1,3}|iv|v|vi{0,3}|ix|x)[.)]))\s+(?=\S)/gi;
  const insideMath = buildMathRanges(line);
  let m;
  while ((m = tokenRe.exec(line)) !== null) {
    const markerPos = m.index + (m[0].length - m[0].trimStart().length);
    if (insideMath(markerPos)) continue;
    const roman = m[1].replace(/[().]/g, '').toLowerCase();
    const paren = m[1].startsWith('(');
    const expected = ROMAN_ORDER[matches.length];
    if (roman === expected && (matches.length === 0 || matches[0].paren === paren)) {
      matches.push({ pos: markerPos, paren });
    } else if (matches.length === 0 && roman === 'i') {
      matches.push({ pos: markerPos, paren });
    }
  }
  if (matches.length < 2) return null;
  const out = [];
  const lead = line.slice(0, matches[0].pos).trim();
  if (lead) out.push(lead);
  for (let k = 0; k < matches.length; k++) {
    const segStart = matches[k].pos;
    const segEnd = k + 1 < matches.length ? matches[k + 1].pos : line.length;
    const seg = line.slice(segStart, segEnd).trim();
    if (seg) out.push(seg);
  }
  return out;
}

function splitInlineAlphaSubparts(line) {
  if (!line || /\$\$|\\\[/.test(line)) return null;
  const matches = [];
  const tokenRe = /(?:^|\s)(\([a-h]\)|[a-h]\))\s+(?=\S)/g;
  const insideMath = buildMathRanges(line);
  let m;
  while ((m = tokenRe.exec(line)) !== null) {
    const markerPos = m.index + (m[0].length - m[0].trimStart().length);
    if (insideMath(markerPos)) continue;
    const letter = m[1].replace(/[()]/g, '');
    const paren = m[1].startsWith('(');
    const expected = ALPHA_ORDER[matches.length];
    if (letter === expected && (matches.length === 0 || matches[0].paren === paren)) {
      matches.push({ pos: markerPos, paren });
    } else if (matches.length === 0 && letter === 'a') {
      matches.push({ pos: markerPos, paren });
    }
  }
  if (matches.length < 2) return null;
  const out = [];
  const lead = line.slice(0, matches[0].pos).trim();
  if (lead) out.push(lead);
  for (let k = 0; k < matches.length; k++) {
    const segStart = matches[k].pos;
    const segEnd = k + 1 < matches.length ? matches[k + 1].pos : line.length;
    const seg = line.slice(segStart, segEnd).trim();
    if (seg) out.push(seg);
  }
  return out;
}

const CLOSING_PROMPT_RE = /\s+((?:Answers?\s+to\s+the\s+above\b|Which\s+of\s+the\s+(?:above|following)\b|Select\s+the\s+(?:correct|true|false|best)\b|Choose\s+the\s+(?:correct|true|false|best)\b|The\s+correct\s+answers?\s+(?:are|is|respectively)\b|Find\s+the\s+correct\s+option\b)[\s\S]*)$/i;

function splitTrailingClosingPrompt(bodyText) {
  const str = String(bodyText || '').trim();
  if (!str) return null;
  const m = CLOSING_PROMPT_RE.exec(str);
  if (!m) return null;
  const promptStart = m.index + m[0].indexOf(m[1]);
  const insideMath = buildMathRanges(str);
  if (promptStart < 6 || insideMath(promptStart)) return null;
  const head = str.slice(0, m.index).trim();
  const tail = m[1].trim();
  if (!head || !tail) return null;
  return { head, tail };
}

const STMT_MARKER_PARSE_RE = /^(\((?:I|II|III|IV|V|VI|VII|VIII|IX|X|i|ii|iii|iv|v|vi|vii|viii|ix|x|[1-9]\d*|[a-h])\)|(?:I|II|III|IV|V|VI|VII|VIII|IX|X|i|ii|iii|iv|v|vi|vii|viii|ix|x|[1-9]\d*)[.)]|[a-h]\))\s+([\s\S]+)$/;

function parseStatementLine(line) {
  const trimmed = String(line || '').trim();
  const m = STMT_MARKER_PARSE_RE.exec(trimmed);
  if (!m) return null;
  const marker = m[1];
  const body = m[2].trim();
  const wrapped = marker.startsWith('(');
  const suffix = wrapped ? '()' : marker.slice(-1);
  const core = marker.replace(/[().]/g, '');
  if (/^\d+$/.test(core)) {
    return { marker, body, family: 'num', order: Number(core) - 1, style: `num:${suffix}` };
  }
  const lower = core.toLowerCase();
  const romanIdx = ROMAN_ORDER.indexOf(lower);
  const isUpper = core === core.toUpperCase() && core !== lower;
  if (romanIdx >= 0 && (core !== 'i' || wrapped || suffix === '.' || suffix === ')')) {
    return { marker, body, family: 'roman', order: romanIdx, style: `roman:${isUpper ? 'U' : 'L'}:${suffix}` };
  }
  const alphaIdx = ALPHA_ORDER.indexOf(core);
  if (alphaIdx >= 0 && (wrapped || suffix === ')')) {
    return { marker, body, family: 'alpha', order: alphaIdx, style: `alpha:${suffix}` };
  }
  return null;
}

function expandStatementTextLines(text) {
  const rawLines = String(text || '').trim().split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  if (!rawLines.length || /\$\$|\\\[/.test(text)) return rawLines;
  const expanded = [];
  for (const line of rawLines) {
    const romanSplit = splitInlineRomanStatements(line);
    if (romanSplit) {
      expanded.push(...romanSplit);
      continue;
    }
    const alphaSplit = splitInlineAlphaSubparts(line);
    if (alphaSplit) {
      expanded.push(...alphaSplit);
      continue;
    }
    expanded.push(line);
  }
  return expanded;
}

const PROMPT_STARTER_RE = /^(?:Which|What|Find|Calculate|Determine|Evaluate|Identify|Select|Choose|State|Prove|Show|Derive|Obtain|Write|Explain|Sketch|Draw|Compare|List|Give|Name|Express|Check|Compute|Also|Hence|Deduce|Verify|Justify|Discuss|Investigate|Estimate|Solve|Simplify|Integrate|Differentiate|Expand|Factor|Test)\b/i;

function splitSentenceLeadPrompt(text) {
  const trimmed = String(text || '').trim();
  if (!trimmed || /\$\$|\\\[/.test(trimmed)) return null;
  if (parseStatementLine(trimmed)) return null;
  const mathRanges = [];
  let inMath = false;
  let start = -1;
  for (let i = 0; i < trimmed.length; i++) {
    if (trimmed[i] === '\\' && i + 1 < trimmed.length) { i++; continue; }
    if (trimmed[i] === '$') {
      if (!inMath) { inMath = true; start = i; }
      else { inMath = false; mathRanges.push([start, i]); start = -1; }
    }
  }
  const insideMath = pos => mathRanges.some(([a, b]) => pos >= a && pos <= b);
  const boundaryRe = /(?<!\b(?:Fig|Eq|No|vs|St|Dr|i\.e|e\.g))\.\s+(?=[A-Z])/g;
  let lastBoundary = -1;
  let matchLen = 0;
  let m;
  while ((m = boundaryRe.exec(trimmed)) !== null) {
    if (!insideMath(m.index)) {
      lastBoundary = m.index;
      matchLen = m[0].length;
    }
  }
  if (lastBoundary < 0) return null;
  const prefix = trimmed.slice(0, lastBoundary + 1).trim();
  const lastSentence = trimmed.slice(lastBoundary + matchLen).trim();
  if (prefix.length < 30 || lastSentence.length < 16 || lastSentence.length > 280) return null;
  const looksLikePrompt = /\?$/.test(lastSentence) ||
    PROMPT_STARTER_RE.test(lastSentence) ||
    trimmed.length > 165;
  if (!looksLikePrompt) return null;
  return { lead: prefix, prompt: lastSentence };
}

function renderLeadAndPrompt(text, parent) {
  const trimmed = String(text || '').trim();
  if (parseStatementLine(trimmed)) return false;
  const lines = trimmed.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  if (lines.length >= 2) {
    const last = lines[lines.length - 1];
    if (last.length > 280) return false;
    const looksLikePrompt = /\?$/.test(last) || PROMPT_STARTER_RE.test(last);
    if (!looksLikePrompt) return false;
    const lead = createEl('p', 'mq-text-block mora-q-lead mora-math-scope', lines.slice(0, -1).join('\n'));
    const prompt = createEl('p', 'mq-text-block mora-q-prompt mora-math-scope', last);
    parent.append(lead, prompt);
    renderTextMathIfAvailable(lead);
    renderTextMathIfAvailable(prompt);
    return true;
  }
  if (lines.length === 1) {
    const split = splitSentenceLeadPrompt(lines[0]);
    if (split) {
      const lead = createEl('p', 'mq-text-block mora-q-lead mora-math-scope', split.lead);
      const prompt = createEl('p', 'mq-text-block mora-q-prompt mora-math-scope', split.prompt);
      parent.append(lead, prompt);
      renderTextMathIfAvailable(lead);
      renderTextMathIfAvailable(prompt);
      return true;
    }
  }
  return false;
}

function renderStatementItems(leadLines, items, trailingLines, parent, context = {}, options = {}) {
  const addText = (container, value, tag, className) => {
    const element = createEl(tag, className, value);
    container.append(element);
    renderTextMathIfAvailable(element);
  };
  if (leadLines.length) addText(parent, leadLines.join('\n'), 'p', 'mq-text-block mora-q-lead mora-math-scope');
  const list = createEl('ul', 'mora-statement-box');
  for (const item of items) {
    const li = createEl('li', 'mora-statement');
    const num = createEl('span', 'mora-stmt-num', item.marker);
    if (Array.isArray(item.extraBlocks) && item.extraBlocks.length > 0) {
      const bodyWrap = createEl('div', 'mora-stmt-text mora-stmt-rich');
      if (item.body) {
        const lineEl = createEl('p', 'mora-stmt-line mora-math-scope', item.body);
        lineEl.setAttribute('data-mora-displaystyle-inline', '1');
        bodyWrap.append(lineEl);
        renderTextMathIfAvailable(lineEl);
      }
      for (const eb of item.extraBlocks) {
        if (eb?.type === 'text') {
          const cont = createEl('p', 'mora-stmt-line mora-math-scope', String(getBlockText(eb)));
          cont.setAttribute('data-mora-displaystyle-inline', '1');
          bodyWrap.append(cont);
          renderTextMathIfAvailable(cont);
        } else {
          renderBlock(eb, bodyWrap, context, { ...options, role: 'statement-extra' });
        }
      }
      li.append(num, bodyWrap);
    } else {
      const body = createEl('span', 'mora-stmt-text mora-math-scope', item.body);
      body.setAttribute('data-mora-displaystyle-inline', '1');
      li.append(num, body);
      renderTextMathIfAvailable(body);
    }
    list.append(li);
  }
  parent.append(list);
  if (trailingLines.length) addText(parent, trailingLines.join('\n'), 'p', 'mq-text-block mora-q-prompt mora-math-scope');
}

function renderStatementList(text, parent, context = {}, options = {}) {
  const raw = String(text || '').trim();
  if (!raw) return false;
  const lines = expandStatementTextLines(raw);
  if (/\$\$|\\\[/.test(raw) && lines.length > 1) return false;
  const first = lines.findIndex(line => Boolean(parseStatementLine(line)));
  if (first < 0) return false;
  const firstParsed = parseStatementLine(lines[first]);
  const items = [];
  let end = first;
  while (end < lines.length) {
    const parsed = parseStatementLine(lines[end]);
    if (!parsed) break;
    if (items.length > 0 && parsed.family !== firstParsed.family) break;
    items.push({ marker: parsed.marker, body: parsed.body, extraBlocks: [] });
    end++;
  }
  if (items.length < 2 || lines.slice(end).some(line => Boolean(parseStatementLine(line)))) return false;

  const trailing = lines.slice(end);
  if (!trailing.length && items.length) {
    const lastSplit = splitTrailingClosingPrompt(items[items.length - 1].body);
    if (lastSplit) {
      items[items.length - 1].body = lastSplit.head;
      trailing.push(lastSplit.tail);
    }
  }
  renderStatementItems(lines.slice(0, first), items, trailing, parent, context, options);
  return true;
}

const MATH_INTRO_TAIL_RE = /(?:[,:=]|\b(?:where|then|is|are|as|by|follows|following|that|satisfies|defined|given))\s*$/i;

function collectStatementSequence(blocks, startIdx) {
  const firstBlock = blocks[startIdx];
  if (!firstBlock || firstBlock.type !== 'text' || firstBlock.inline) return null;
  const firstRaw = String(getBlockText(firstBlock)).trim();
  if (!firstRaw || /^Given(?:\s+data)?\s*:/i.test(firstRaw)) return null;
  const firstLines = expandStatementTextLines(firstRaw);
  const firstMarkerIdx = firstLines.findIndex(line => Boolean(parseStatementLine(line)));
  if (firstMarkerIdx < 0) return null;

  const leadLines = firstLines.slice(0, firstMarkerIdx);
  const firstParsed = parseStatementLine(firstLines[firstMarkerIdx]);
  if (firstParsed.order !== 0) return null;

  const items = [];
  let family = firstParsed.family;
  let style = firstParsed.style;
  let expectedOrder = 0;

  let idx = firstMarkerIdx;
  while (idx < firstLines.length) {
    const parsed = parseStatementLine(firstLines[idx]);
    if (parsed && parsed.family === family && parsed.order === expectedOrder) {
      items.push({ marker: parsed.marker, body: parsed.body, extraBlocks: [] });
      expectedOrder++;
      idx++;
    } else if (items.length > 0 && !parsed) {
      // Stop on trailing non-marker line unless another block continues the list
      break;
    } else {
      break;
    }
  }
  if (!items.length) return null;
  // If the first text block itself already had trailing lines after statements, don't merge further blocks
  if (idx < firstLines.length) return null;

  // Check if subsequent blocks continue the statement sequence (interleaved math + next sequential statement markers)
  let cursor = startIdx + 1;
  let hasNextMarkerAhead = false;
  const findNextMarkerFrom = from => {
    for (let j = from; j < blocks.length; j++) {
      const b = blocks[j];
      if (!b || b.type === 'math') continue;
      if (b.type === 'text' && !b.inline) {
        const ls = expandStatementTextLines(getBlockText(b));
        if (!ls.length) continue;
        const p = parseStatementLine(ls[0]);
        if (p && p.family === family && p.order === expectedOrder && p.style === style) return true;
        return false;
      }
      return false;
    }
    return false;
  };

  while (cursor < blocks.length) {
    const blk = blocks[cursor];
    if (!blk) break;
    if (blk.type === 'math') {
      const lastItem = items[items.length - 1];
      const nextFollows = findNextMarkerFrom(cursor + 1);
      const tailText = lastItem.extraBlocks.length
        ? (lastItem.extraBlocks[lastItem.extraBlocks.length - 1]?.type === 'text'
            ? String(getBlockText(lastItem.extraBlocks[lastItem.extraBlocks.length - 1]))
            : '')
        : lastItem.body;
      const introducesMath = MATH_INTRO_TAIL_RE.test(tailText);
      if (nextFollows || (hasNextMarkerAhead && introducesMath) || (items.length >= 2 && introducesMath)) {
        lastItem.extraBlocks.push(blk);
        cursor++;
        continue;
      }
      break;
    }
    if (blk.type === 'text' && !blk.inline) {
      const txt = String(getBlockText(blk)).trim();
      if (!txt || /^Given(?:\s+data)?\s*:/i.test(txt)) break;
      const lines = expandStatementTextLines(txt);
      if (!lines.length) { cursor++; continue; }
      const p0 = parseStatementLine(lines[0]);
      if (p0 && p0.family === family && p0.order === expectedOrder && p0.style === style) {
        hasNextMarkerAhead = true;
        let k = 0;
        let trailingInBlock = [];
        while (k < lines.length) {
          const pk = parseStatementLine(lines[k]);
          if (pk && pk.family === family && pk.order === expectedOrder && pk.style === style) {
            items.push({ marker: pk.marker, body: pk.body, extraBlocks: [] });
            expectedOrder++;
            k++;
          } else {
            trailingInBlock = lines.slice(k);
            break;
          }
        }
        if (trailingInBlock.length) {
          const curItem = items[items.length - 1];
          const moreAfter = findNextMarkerFrom(cursor + 1);
          const isClosing = !moreAfter && (PROMPT_STARTER_RE.test(trailingInBlock[0]) || /\?$/.test(trailingInBlock[trailingInBlock.length - 1]));
          if (isClosing) {
            return { leadLines, items, trailingLines: trailingInBlock, nextIndex: cursor + 1 };
          }
          curItem.extraBlocks.push({ type: 'text', value: trailingInBlock.join('\n') });
        }
        cursor++;
        continue;
      }
      break;
    }
    break;
  }

  if (cursor <= startIdx + 1 || items.length < 2) return null;
  const trailingLines = [];
  const lastItem = items[items.length - 1];
  if (!lastItem.extraBlocks.length) {
    const lastSplit = splitTrailingClosingPrompt(lastItem.body);
    if (lastSplit) {
      lastItem.body = lastSplit.head;
      trailingLines.push(lastSplit.tail);
    }
  }
  return { leadLines, items, trailingLines, nextIndex: cursor };
}

const CODE_COMPARE_LABEL_RE = /^(?:(?:algorithm|code|program|pseudocode|pseudo-code|method|segment|version|snippet|solution|implementation|approach|student)\s+)?([IVX]{1,4}|[A-D]|[1-4])\s*[:.)\-]?$/i;

function extractCodeCompareLabel(block) {
  if (!block || block.type !== 'text' || block.inline) return '';
  const text = String(getBlockText(block) ?? '').trim();
  if (!text || text.length > 36 || text.includes('\n')) return '';
  const m = CODE_COMPARE_LABEL_RE.exec(text);
  return m ? m[1].toUpperCase() : '';
}

function renderCodeCompareGrid(items, parent) {
  const grid = createEl('div', 'mora-code-compare');
  grid.dataset.cols = String(Math.min(3, Math.max(2, items.length)));
  for (const item of items) {
    const col = createEl('div', 'mora-code-compare-col');
    const pre = createEl('pre', 'mora-code-compare-pre');
    const language = String(item.block?.language ?? '').trim();
    const code = createEl('code', language ? `language-${language}` : '');
    code.textContent = String(item.block?.value ?? item.block?.code ?? '');
    pre.appendChild(code);
    const footer = createEl('div', 'mora-code-compare-label', item.label);
    col.append(pre, footer);
    grid.appendChild(col);
  }
  parent.appendChild(grid);
}

const SUBPART_BULLET_RE = /^( *)•\s+(\([a-z0-9ivx]+\)|[a-z0-9]+\.)(?:\s*\[([^\]]{1,24})\])?(?:\s+([\s\S]+))?$/i;
const SUBPART_ROOT_RE = /^(\([a-z]\)|\([ivx]{1,4}\)|\([1-9]\d?\)|[a-z]\.)(?:\s*\[([^\]]{1,24})\])?(?:\s+([\s\S]+))?$/i;

function parseSubPartHeader(block) {
  if (!block || block.type !== 'text' || block.inline) return null;
  const raw = String(getBlockText(block) ?? '');
  if (!raw.trim()) return null;
  const nestedMatch = SUBPART_BULLET_RE.exec(raw);
  if (nestedMatch) {
    return {
      depth: Math.max(1, Math.floor((nestedMatch[1] || '').length / 2)),
      label: nestedMatch[2].trim(),
      marks: nestedMatch[3] ? nestedMatch[3].trim() : '',
      text: (nestedMatch[4] || '').trim()
    };
  }
  const rootMatch = SUBPART_ROOT_RE.exec(raw.trim());
  if (rootMatch) {
    return {
      depth: 0,
      label: rootMatch[1].trim(),
      marks: rootMatch[2] ? rootMatch[2].trim() : '',
      text: (rootMatch[3] || '').trim()
    };
  }
  return null;
}

function collectStructuredSubParts(blocks, startIdx) {
  const first = parseSubPartHeader(blocks[startIdx]);
  if (!first || first.depth !== 0) return null;

  const roots = [];
  const stack = [];
  let cursor = startIdx;

  while (cursor < blocks.length) {
    const blk = blocks[cursor];
    const header = parseSubPartHeader(blk);
    if (header) {
      const node = {
        depth: header.depth,
        label: header.label,
        marks: header.marks,
        text: header.text,
        extraBlocks: [],
        children: []
      };
      if (header.depth === 0) {
        roots.push(node);
        stack.length = 0;
        stack.push(node);
      } else {
        while (stack.length > 0 && stack[stack.length - 1].depth >= header.depth) {
          stack.pop();
        }
        const parentNode = stack[stack.length - 1] || roots[roots.length - 1];
        if (parentNode) {
          parentNode.children.push(node);
          stack.push(node);
        } else {
          roots.push(node);
          stack.push(node);
        }
      }
      cursor += 1;
      continue;
    }

    const active = stack[stack.length - 1];
    if (active) {
      active.extraBlocks.push(blk);
      cursor += 1;
      continue;
    }
    break;
  }

  if (roots.length < 2 && !(roots.length === 1 && roots[0].children.length > 0)) {
    return null;
  }
  return { roots, nextIndex: cursor };
}

function canUseCompactSubPartGrid(children) {
  if (!Array.isArray(children) || children.length < 2) return false;
  return children.every(c => {
    const t = String(c.text || '').trim();
    if (!t || t.length > 90) return false;
    if (c.marks || c.extraBlocks.length > 0 || c.children.length > 0) return false;
    if (t.includes('$$') || t.includes('\n')) return false;
    return true;
  });
}

function renderSubPartChildren(children, parent, context, options, depth) {
  if (!Array.isArray(children) || !children.length) return;
  const rail = createEl('div', 'mora-subpart-rail');
  const useGrid = depth === 1 && canUseCompactSubPartGrid(children);
  const container = createEl('div', useGrid ? 'mora-subpart-children mora-subpart-children-grid' : 'mora-subpart-children');

  for (const child of children) {
    const hasRich = Boolean(child.extraBlocks.length > 0 || child.children.length > 0 || String(child.text || '').includes('$$'));
    if (useGrid) {
      const card = createEl('div', 'mora-subpart-child-compact');
      card.appendChild(createEl('span', 'mora-subpart-child-label', child.label));
      const textEl = createEl('div', 'mora-subpart-text mora-math-scope', child.text);
      renderTextMathIfAvailable(textEl);
      card.appendChild(textEl);
      container.appendChild(card);
      continue;
    }

    if (!hasRich) {
      const card = createEl('div', 'mora-subpart-child mora-subpart-child-inline');
      const left = createEl('div', 'mora-subpart-child-inline-main');
      left.appendChild(createEl('span', 'mora-subpart-child-label', child.label));
      if (child.text) {
        const textEl = createEl('div', 'mora-subpart-text mora-math-scope', child.text);
        renderTextMathIfAvailable(textEl);
        left.appendChild(textEl);
      }
      card.appendChild(left);
      if (child.marks) {
        card.appendChild(createEl('span', 'mora-subpart-marks', `[${child.marks}]`));
      }
      container.appendChild(card);
      continue;
    }

    const card = createEl('div', 'mora-subpart-child');
    const head = createEl('div', 'mora-subpart-head');
    head.appendChild(createEl('span', 'mora-subpart-child-label', child.label));
    if (child.marks) head.appendChild(createEl('span', 'mora-subpart-marks', `[${child.marks}]`));
    card.appendChild(head);
    if (child.text) {
      const textEl = createEl('div', 'mora-subpart-text mora-math-scope', child.text);
      renderTextMathIfAvailable(textEl);
      card.appendChild(textEl);
    }
    if (child.extraBlocks.length) {
      const blocksWrap = createEl('div', 'mora-subpart-blocks');
      for (const eb of child.extraBlocks) {
        renderBlock(eb, blocksWrap, context, { ...options, role: 'subpart' });
      }
      card.appendChild(blocksWrap);
    }
    if (child.children.length) {
      renderSubPartChildren(child.children, card, context, options, depth + 1);
    }
    container.appendChild(card);
  }

  rail.appendChild(container);
  parent.appendChild(rail);
}

function renderStructuredSubParts(roots, parent, context, options) {
  const list = createEl('div', 'mora-subparts-list');
  for (const part of roots) {
    const card = createEl('div', 'mora-subpart-card');
    const head = createEl('div', 'mora-subpart-head');
    head.appendChild(createEl('span', 'mora-subpart-label', part.label));
    if (part.marks) head.appendChild(createEl('span', 'mora-subpart-marks', `[${part.marks}]`));
    card.appendChild(head);
    if (part.text) {
      const textEl = createEl('div', 'mora-subpart-text mora-math-scope', part.text);
      renderTextMathIfAvailable(textEl);
      card.appendChild(textEl);
    }
    if (part.extraBlocks.length) {
      const blocksWrap = createEl('div', 'mora-subpart-blocks');
      for (const eb of part.extraBlocks) {
        renderBlock(eb, blocksWrap, context, { ...options, role: 'subpart' });
      }
      card.appendChild(blocksWrap);
    }
    if (part.children.length) {
      renderSubPartChildren(part.children, card, context, options, 1);
    }
    list.appendChild(card);
  }
  parent.appendChild(list);
}

export function renderBlocks(blocks, parent, context = {}, options = {}) {
  if (!Array.isArray(blocks)) return;
  if (options.studyLayout && options.role === 'body') {
    const isStructuredQ = context?.question?.type === 'structured';
    const romans = ['I', 'II', 'III', 'IV'];
    let i = 0;
    while (i < blocks.length) {
      if (isStructuredQ) {
        const subPartsParsed = collectStructuredSubParts(blocks, i);
        if (subPartsParsed) {
          renderStructuredSubParts(subPartsParsed.roots, parent, context, options);
          i = subPartsParsed.nextIndex;
          continue;
        }
      }
      const items = [];
      let cursor = i;
      while (cursor < blocks.length && items.length < 3) {
        const label = extractCodeCompareLabel(blocks[cursor]);
        if (label && cursor + 1 < blocks.length && blocks[cursor + 1]?.type === 'code') {
          items.push({ label, block: blocks[cursor + 1] });
          cursor += 2;
        } else if (blocks[cursor]?.type === 'code') {
          const fallbackLabel = String(blocks[cursor].label || blocks[cursor].title || romans[items.length] || String(items.length + 1)).trim();
          items.push({ label: fallbackLabel, block: blocks[cursor] });
          cursor += 1;
        } else {
          break;
        }
      }
      if (items.length >= 2) {
        renderCodeCompareGrid(items, parent);
        i = cursor;
        continue;
      }
      const stmtSeq = collectStatementSequence(blocks, i);
      if (stmtSeq) {
        renderStatementItems(stmtSeq.leadLines, stmtSeq.items, stmtSeq.trailingLines, parent, context, options);
        i = stmtSeq.nextIndex;
        continue;
      }
      let blockToRender = blocks[i];
      if (i === 0 && options.studyPlayer && blockToRender?.type === 'text') {
        const rawVal = String(getBlockText(blockToRender));
        const isSelfMarkOrStructured = isStructuredQ || context?.question?.answer?.mode === 'self_mark';
        const headerRe = isSelfMarkOrStructured
          ? /^(?:[A-Z]\d+[a-z]?(?:\s+\[[^\]]+\])?|\[[^\]]*marks?[^\]]*\])(?:\r?\n+|\s+)/i
          : /^(?:[A-Z]\d+[a-z]?\s+\[[^\]]*marks?[^\]]*\]|\[[^\]]*marks?[^\]]*\])(?:\r?\n+|\s+)/i;
        const stripped = rawVal.replace(headerRe, '');
        if (stripped !== rawVal && stripped.trim()) {
          blockToRender = { ...blockToRender, value: stripped };
        }
      }
      renderBlock(blockToRender, parent, context, options);
      i += 1;
    }
    if (options.studyPlayer) {
      applyBodyTextHierarchy(parent);
    }
    return;
  }
  for (const block of blocks) renderBlock(block, parent, context, options);
}

const TRAILING_NOTE_RE = /^(?:\([^)\n]{2,140}\)\.?|(?:Note|Hint)\s*:[^\n]*|Take\s+[^?\n]{2,80}\.?|Assume\s+[^?\n]{2,80}\.?)\s*$/i;

function applyBodyTextHierarchy(parent) {
  if (!parent || !parent.children) return;
  const children = [...parent.children];
  const textBlocks = children.filter(el => el.classList?.contains?.('mq-text-block'));
  if (!textBlocks.length) return;

  const hasStructuredTail = children.some(el =>
    el.classList?.contains?.('mora-statement-box') || el.classList?.contains?.('mora-subparts-list')
  );
  const lastStructIdx = hasStructuredTail
    ? children.reduce((acc, el, idx) =>
        (el.classList?.contains?.('mora-statement-box') || el.classList?.contains?.('mora-subparts-list')) ? idx : acc, -1)
    : -1;

  const trailingTextsAfterStruct = lastStructIdx >= 0
    ? children.slice(lastStructIdx + 1).filter(el => el.classList?.contains?.('mq-text-block'))
    : [];

  if (hasStructuredTail && trailingTextsAfterStruct.length === 0) {
    // All prose precedes the statement/subpart box -> keep setup prose calm grey
    for (const tb of textBlocks) {
      if (!tb.classList.contains('mora-q-prompt')) {
        tb.classList.add('mora-q-lead');
      }
    }
    return;
  }

  if (textBlocks.length < 2) return;

  // Multi-block stem: earlier setup/context lines are calm grey (.mora-q-lead);
  // only the final actual question prompt is bold black (.mora-q-prompt).
  let promptIdx = textBlocks.length - 1;
  while (promptIdx > 0 && TRAILING_NOTE_RE.test(String(textBlocks[promptIdx].textContent || '').trim())) {
    promptIdx -= 1;
  }

  for (let k = 0; k < textBlocks.length; k++) {
    const tb = textBlocks[k];
    if (k === promptIdx) {
      tb.classList.remove('mora-q-lead');
      tb.classList.add('mora-q-prompt');
    } else {
      tb.classList.remove('mora-q-prompt');
      tb.classList.add('mora-q-lead');
    }
  }
}

function optionLabel(option, index) {
  return String(option?.label ?? LETTERS[index] ?? String(index + 1)).trim();
}

function optionBlocks(option) {
  if (typeof option === 'string' || typeof option === 'number') return [{ type: 'text', value: String(option) }];
  if (Array.isArray(option?.body)) return option.body;
  if (Array.isArray(option?.blocks)) return option.blocks;
  if (option?.value !== undefined || option?.text !== undefined) return [{ type: 'text', value: getBlockText(option) }];
  return [{ type: 'text', value: '' }];
}

function normalizeSelectedSet(values) {
  return new Set((Array.isArray(values) ? values : []).map(value => String(value)));
}

function stripLatexForLength(raw) {
  return String(raw || '')
    .replace(/\\begin\{[pv]?matrix\}[\s\S]*?\\end\{[pv]?matrix\}/g, 'matrix')
    .replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2')
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/[$^{}\s]+/g, ' ')
    .trim();
}

function hasWideMathOption(rawStrings) {
  return rawStrings.some(s => {
    const str = String(s || '');
    const fracCount = (str.match(/\\(?:d|c)?frac(?![A-Za-z])/g) || []).length;
    const strippedLen = stripLatexForLength(str).length;
    if (fracCount >= 2) return true;
    if (fracCount === 1 && strippedLen > 26) return true;
    if (/\\(?:i{1,3}nt|oint|sum|prod)(?![A-Za-z])/.test(str) && strippedLen > 24) return true;
    return false;
  });
}

function renderOptions(question, parent, context, multiple, initial, notify, isSplitLayout = false) {
  const options = Array.isArray(question.options) ? question.options : [];
  const groupName = `mq-${question.id || Math.random().toString(36).slice(2)}`;
  const fieldset = createEl('fieldset', 'mq-options');
  const hasVisualOptions = options.some(option => optionBlocks(option).some(block => block?.type === 'image'));
  if (hasVisualOptions) fieldset.classList.add('mora-options-visual');
  if (!hasVisualOptions) {
    const rawStrings = options.map(o => optionBlocks(o).map(getBlockText).join(' '));
    const maxLen = Math.max(0, ...rawStrings.map(s => stripLatexForLength(s).length));
    const hasHeavyBlock = options.some(option => optionBlocks(option).some(block =>
      ['code', 'table'].includes(block?.type) || (block?.type === 'math' && block.display !== false)));
    const hasWideMath = hasWideMathOption(rawStrings);
    const hasMatrix = rawStrings.some(s => /\\begin\{[pv]?matrix\}/.test(s));
    const isEven = options.length % 2 === 0;
    const useWide = hasHeavyBlock ||
      hasWideMath ||
      (hasMatrix && !(isEven && options.length >= 6)) ||
      (isSplitLayout && maxLen > 18) ||
      (!isEven && maxLen > 28) ||
      (options.length <= 4 && maxLen > 28) ||
      maxLen > 42;
    if (useWide) fieldset.classList.add('mora-options-wide');
  }
  const legend = createEl('legend', 'mq-sr-only', multiple ? 'Select all correct options' : 'Select one option');
  fieldset.appendChild(legend);
  const inputs = [];

  options.forEach((option, index) => {
    const labelValue = optionLabel(option, index);
    const contentBlocks = optionBlocks(option);
    const isVisualOption = contentBlocks.some(block => block?.type === 'image');
    const row = createEl('label', isVisualOption ? 'mq-option mq-option-visual' : 'mq-option');
    const input = document.createElement('input');
    input.type = multiple ? 'checkbox' : 'radio';
    input.name = groupName;
    input.value = String(option?.id ?? labelValue);
    input.dataset.optionLabel = labelValue;
    input.checked = multiple ? Array.isArray(initial) && initial.map(String).includes(input.value) : initial !== null && initial !== undefined && String(initial) === input.value;
    if (notify) input.addEventListener('change',notify);
    inputs.push(input);

    const marker = createEl('span', 'mq-option-marker', labelValue.toUpperCase());
    const body = createEl('span', 'mq-option-body');
    body.setAttribute('data-mora-displaystyle-inline', '1');
    renderBlocks(contentBlocks, body, context, { role: 'option', studyPlayer: Boolean(context?.studyPlayer) });
    row.append(input, marker, body);
    if (isVisualOption) {
      const img = body.querySelector('img.mq-image');
      if (img) {
        const zoomBtn = createEl('button', 'mq-opt-zoom-btn');
        zoomBtn.type = 'button';
        zoomBtn.setAttribute('aria-label', `Inspect option ${labelValue.toUpperCase()} diagram`);
        zoomBtn.title = 'Inspect diagram';
        zoomBtn.innerHTML = '<svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>';
        zoomBtn.addEventListener('click', event => {
          event.preventDefault();
          event.stopPropagation();
          if (typeof window !== 'undefined' && typeof window.openImgViewer === 'function') {
            window.openImgViewer(img.currentSrc || img.src, img.alt || `Option ${labelValue.toUpperCase()}`, '');
          }
        });
        row.appendChild(zoomBtn);
      }
    }
    fieldset.appendChild(row);
  });

  parent.appendChild(fieldset);

  return () => {
    if (multiple) return inputs.filter(input => input.checked).map(input => input.value);
    const checked = inputs.find(input => input.checked);
    return checked ? checked.value : null;
  };
}

function renderMatching(question, parent, context, initial, notify, studyLayout) {
  const matching=question.matching;
  if(!matching || !Array.isArray(matching.left) || !Array.isArray(matching.right)) {
    parent.appendChild(createEl('div','mq-render-warning','This matching question needs pair-selector metadata before release.'));
    return () => null;
  }
  const optionText = studyLayout && matching.right.map(item => {
    if (item.body?.length !== 1 || item.body[0]?.type !== 'text') return '';
    const text = getBlockText(item.body[0]).trim();
    return text.length <= 48 && !/[<>$\\\n]/.test(text) ? text : '';
  });
  const simple = optionText && optionText.every(Boolean) && new Set(optionText).size === optionText.length;
  if (!simple) {
    const references=createEl('section','mq-matching-references');
    references.appendChild(createEl('h4',null,'Match to'));
    matching.right.forEach((item,index)=>{
      const row=createEl('div','mq-matching-reference');
      row.appendChild(createEl('span','mq-option-marker',String(index+1)));
      const body=createEl('span','mq-option-body');renderBlocks(item.body,body,context,{role:'option'});row.appendChild(body);
      references.appendChild(row);
    });
    parent.appendChild(references);
  }
  const rows=createEl('div','mq-matching-rows'),selects=[];
  matching.left.forEach((item,index)=>{
    const row=createEl('div','mq-matching-row');
    const label=createEl('div','mq-matching-left');label.id=`mq-match-${String(question.id)}-${index}`;
    label.appendChild(createEl('span','mq-option-marker',LETTERS[index]?.toUpperCase()||String(index+1)));
    const body=createEl('span','mq-option-body');renderBlocks(item.body,body,context,{role:'option'});label.appendChild(body);
    const select=createEl('select','mq-matching-select');select.setAttribute('aria-labelledby',label.id);
    const empty=createEl('option',null,'Choose a match');empty.value='';select.appendChild(empty);
    matching.right.forEach((right,rightIndex)=>{
      const option=createEl('option',null,simple ? optionText[rightIndex] : `Item ${rightIndex+1}`);option.value=right.id;select.appendChild(option);
    });
    const saved=Array.isArray(initial)?initial.find(pair=>pair.leftId===item.id):null;
    if(saved && matching.right.some(right=>right.id===saved.rightId))select.value=saved.rightId;
    if(notify)select.addEventListener('change',notify);
    selects.push({leftId:item.id,select});row.append(label,select);rows.appendChild(row);
  });
  const updateAvailability=()=>{
    const chosen=new Set(selects.map(item=>item.select.value).filter(Boolean));
    for(const item of selects)for(const option of item.select.options)option.disabled=!!option.value && option.value!==item.select.value && chosen.has(option.value);
  };
  if(!matching.allowReuse){
    for(const {select} of selects)select.addEventListener('change',updateAvailability);
    updateAvailability();
  }
  parent.appendChild(rows);
  return () => selects.filter(item=>item.select.value).map(item=>({leftId:item.leftId,rightId:item.select.value}));
}

function parseNumberInput(value) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) return null;
  const numeric = Number(trimmed);
  return Number.isFinite(numeric) ? numeric : null;
}

function numericEquals(student, expected, answer = {}) {
  if (!Number.isFinite(student) || !Number.isFinite(expected)) return false;
  const tolerance = Number(answer.tolerance ?? 0);
  if (!Number.isFinite(tolerance) || tolerance < 0) return false;
  if (globalThis.MoraQuestionRuntime?.equalNumber)
    return globalThis.MoraQuestionRuntime.equalNumber(student, expected, answer);
  const diff = Math.abs(student - expected);
  if (tolerance === 0) return diff === 0;

  const limit = answer.toleranceType === 'absolute' || expected === 0 ? tolerance : Math.abs(expected) * tolerance;
  return diff <= limit || (Number.isFinite(diff) && diff - limit <=
    Number.EPSILON * Math.max(Math.abs(student), Math.abs(expected), limit));
}

function normalizeAnswerArray(value) {
  return Array.isArray(value) ? value : [value];
}

function sequenceMatches(required, entries, comparator, extraAllowed) {
  if (!extraAllowed && entries.length !== required.length) return false;
  let entryIndex = 0;
  for (const needed of required) {
    let found = false;
    while (entryIndex < entries.length) {
      if (comparator(entries[entryIndex], needed)) {
        found = true;
        entryIndex += 1;
        break;
      }
      if (!extraAllowed) return false;
      entryIndex += 1;
    }
    if (!found) return false;
  }
  return true;
}

function unorderedDistinctMatches(required, entries, comparator, extraAllowed) {
  if (!extraAllowed && entries.length !== required.length) return false;
  if (entries.length < required.length) return false;
  const used = new Set();

  function backtrack(requiredIndex) {
    if (requiredIndex >= required.length) return true;
    for (let entryIndex = 0; entryIndex < entries.length; entryIndex += 1) {
      if (used.has(entryIndex)) continue;
      if (!comparator(entries[entryIndex], required[requiredIndex])) continue;
      used.add(entryIndex);
      if (backtrack(requiredIndex + 1)) return true;
      used.delete(entryIndex);
    }
    return false;
  }

  return backtrack(0);
}

function matchAllDistinct(required, entries, comparator, answer = {}) {
  const cleanEntries = entries.filter(entry => entry !== null && entry !== '');
  const extraAllowed = Boolean(answer.extraAllowed);
  if (answer.orderedMatch) return sequenceMatches(required, cleanEntries, comparator, extraAllowed);
  return unorderedDistinctMatches(required, cleanEntries, comparator, extraAllowed);
}

export function checkNumericAnswer(answer, studentValues) {
  const required = normalizeAnswerArray(answer?.value).map(Number).filter(Number.isFinite);
  const entries = normalizeAnswerArray(studentValues).map(value => {
    if (typeof value === 'number') return Number.isFinite(value) ? value : null;
    return parseNumberInput(value);
  });

  if ((answer?.matchMode || 'any') === 'all') {
    return matchAllDistinct(required, entries, (student, expected) => numericEquals(student, expected, answer), answer);
  }

  const first = entries.find(entry => entry !== null);
  return first !== undefined && required.some(expected => numericEquals(first, expected, answer));
}

function normalizeText(value) {
  return String(value ?? '').trim().toLowerCase();
}

export function checkTextAnswer(answer, studentValues, caseSensitive = false) {
  const normalize = caseSensitive ? value => String(value ?? '').trim() : normalizeText;
  const required = normalizeAnswerArray(answer?.value).map(normalize).filter(Boolean);
  const entries = normalizeAnswerArray(studentValues).map(normalize).filter(Boolean);
  const comparator = (student, expected) => student === expected;

  if ((answer?.matchMode || 'any') === 'all') {
    return matchAllDistinct(required, entries, comparator, answer);
  }

  const first = entries[0];
  return Boolean(first && required.some(expected => comparator(first, expected)));
}

function renderInputs(question, parent, kind, initial, options) {
  const answer = question.answer || {};
  const values = normalizeAnswerArray(answer.value);
  const matchAll = answer.matchMode === 'all';
  const count = matchAll ? Math.max(values.length, 1) : 1;
  const wrapper = createEl('div', `mq-${kind}-inputs`);
  const inputs = [];

  function addInput(index, optional = false) {
    const label = createEl('label', 'mq-input-label');
    const codeOutput = options.studyLayout && kind === 'text' && question.type === 'code_output';
    const labelText = codeOutput ? 'Program output' : matchAll
      ? `${optional ? 'Extra answer' : 'Answer'} ${index + 1}`
      : 'Answer';
    const span = createEl('span', null, labelText);
    const input = codeOutput ? createEl('textarea', 'mq-written-response mq-code-answer') : document.createElement('input');
    if (!codeOutput) input.type = kind === 'numeric' ? 'number' : 'text';
    if (kind === 'numeric') input.step = 'any';
    input.autocomplete = 'off';
    input.value=Array.isArray(initial)?String(initial[index]??''):index===0?String(initial??''):'';
    if(options.onChange)input.addEventListener('input',options.onChange);
    inputs.push(input);
    label.append(span, input);
    wrapper.appendChild(label);
  }

  for (let index = 0; index < count; index += 1) addInput(index);

  if (matchAll && answer.extraAllowed) {
    const savedCount = Array.isArray(initial) ? initial.length : 0;
    for (let index = count; index < savedCount; index += 1) addInput(index, true);
    const addButton = createEl('button', 'mq-secondary-button', 'Add another answer');
    addButton.type = 'button';
    addButton.disabled = Boolean(options.locked) || inputs.length >= 100;
    addButton.addEventListener('click', () => {
      if(inputs.length<100)addInput(inputs.length, true);
      if(inputs.length>=100)addButton.disabled=true;
    });
    wrapper.appendChild(addButton);
  }

  parent.appendChild(wrapper);
  return () => inputs.map(input => input.value);
}

function createCheckButton(parent, label = 'Check answer') {
  const actions = createEl('div', 'mq-actions');
  const button = createEl('button', 'mq-check-button', label);
  button.type = 'button';
  actions.appendChild(button);
  parent.appendChild(actions);
  return button;
}

function renderExplanation(question, parent, context, options = {}) {
  const isInline = Boolean(options.inlineModelSolution);
  const panel = createEl('section', isInline ? 'mq-explanation mora-inline-solution-card' : 'mq-explanation');
  panel.hidden = true;
  const body = createEl('div', 'mq-explanation-body');
  const expContext = {
    ...context,
    onAskStep: options.onAskStep,
    _expState: {
      lastStepNum: 0,
      lastStepBody: null,
      attachedMathOnStep: false,
      sectionIndex: 0,
      currentSectionCountEl: null,
      currentSectionSteps: 0,
      currentSectionLabel: ''
    }
  };
  renderBlocks(question.explanation || [], body, expContext, { role: 'explanation' });
  if (isInline) {
    const head = createEl('header', 'mora-inline-sol-head');
    const headLeft = createEl('div', 'mora-inline-sol-head-left');
    const icon = createEl('span', 'mora-inline-sol-check');
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
    const title = createEl('h4', 'mq-explanation-title mora-inline-sol-title', 'Marking Scheme · Model Solution');
    headLeft.append(icon, title);
    if (options.metaBar?.marks) {
      headLeft.appendChild(createEl('span', 'mora-inline-sol-marks', options.metaBar.marks));
    }
    const headActions = createEl('div', 'mora-inline-sol-head-actions');
    if (typeof options.onAskJanuda === 'function') {
      const askBtn = createEl('button', 'mora-inline-sol-ask-btn');
      askBtn.type = 'button';
      askBtn.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg><span>Ask Januda Ayya</span>';
      askBtn.addEventListener('click', () => options.onAskJanuda());
      headActions.appendChild(askBtn);
    }
    const hideBtn = createEl('button', 'mora-inline-sol-hide-btn', 'Hide');
    hideBtn.type = 'button';
    headActions.appendChild(hideBtn);
    head.append(headLeft, headActions);
    panel.append(head, body);
  } else {
    const title = createEl('h4', 'mq-explanation-title', 'Explanation');
    panel.append(title, body);
  }
  parent.appendChild(panel);
  return panel;
}

function renderResult(parent, result) {
  parent.replaceChildren();
  const message = createEl('div', result.isCorrect ? 'mq-result mq-result-correct' : 'mq-result mq-result-incorrect');
  if (result.isCorrect === null) {
    message.className = 'mq-result';
    message.textContent = result.message || 'Answer recorded.';
  } else {
    message.textContent = result.isCorrect ? 'Correct.' : 'Not quite.';
  }
  parent.appendChild(message);
}

export function renderSharedReference(container, ref = {}, context = {}, options = {}) {
  if (!container || typeof container.replaceChildren !== 'function') return { dispose() {} };
  const cleanups = Array.isArray(context.cleanups) ? context.cleanups : [];
  const localContext = {
    ...context,
    cleanups,
    disablePlaygrounds: Boolean(options.disablePlaygrounds || context.disablePlaygrounds)
  };
  const wrap = createEl('div', 'mq-shared-reference mora-math-scope');
  if (ref.stimulus) {
    renderBlocks(ref.stimulus.body || [], wrap, localContext, { role: 'stimulus', studyPlayer: Boolean(options.studyPlayer) });
    if (Array.isArray(ref.stimulus.images)) {
      for (const assetId of ref.stimulus.images) renderImageBlock({ type: 'image', assetId }, wrap, localContext, { studyPlayer: Boolean(options.studyPlayer) });
    }
  } else if (ref.assetId) {
    renderImageBlock({ type: 'image', assetId: ref.assetId }, wrap, localContext, { studyPlayer: Boolean(options.studyPlayer) });
  }
  container.replaceChildren(wrap);
  return {
    dispose() {
      while (cleanups.length) {
        try { cleanups.pop()(); } catch {}
      }
      container.replaceChildren();
    }
  };
}

function renderStimulus(question, root, context, options = {}) {
  if (!question.stimulusId) return;
  const stimulus = context?.stimuli?.[question.stimulusId] || context?.pack?.stimuli?.[question.stimulusId];
  const section = createEl('section', 'mq-stimulus');
  section.dataset.stimulusId = String(question.stimulusId);
  const stimulusCleanups = [];
  section._moraStimulusCleanups = stimulusCleanups;
  if (Array.isArray(context?.cleanups)) {
    context.cleanups.push(() => {
      if (section.dataset.moraPersisted === '1') return;
      while (stimulusCleanups.length) {
        try { stimulusCleanups.pop()?.(); } catch {}
      }
    });
  }
  const stimContext = { ...context, cleanups: stimulusCleanups };
  const titleText = stimulus?.title || `Stimulus: ${question.stimulusId}`;
  if (options.studyPlayer) {
    const header = createEl('div', 'mq-stimulus-header');
    const titleWrap = createEl('div', 'mq-stimulus-header-left');
    const iconWrap = createEl('span', 'mq-stimulus-icon');
    iconWrap.setAttribute('aria-hidden', 'true');
    iconWrap.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>';
    const title = createEl('h3', 'mq-stimulus-title', titleText);
    titleWrap.append(iconWrap, title);
    header.appendChild(titleWrap);
    const rightWrap = createEl('div', 'mq-stimulus-header-right');
    const code = options.metaBar?.subjectCode || context?.subjectCode || '';
    if (code) rightWrap.appendChild(createEl('span', 'mq-stimulus-code', code));
    rightWrap.appendChild(createExpandRefButton('Expand reference', () => {
      if (typeof window !== 'undefined' && typeof window.openReferenceViewer === 'function') {
        window.openReferenceViewer(section, titleText);
      }
    }));
    header.appendChild(rightWrap);
    section.appendChild(header);
  } else {
    const title = createEl('h3', 'mq-stimulus-title', titleText);
    section.appendChild(title);
  }

  const bodyHost = options.studyPlayer ? createEl('div', 'mq-stimulus-body') : section;
  if (!stimulus) {
    const warning = createEl('div', 'mq-render-warning', `Missing stimulus: ${question.stimulusId}`);
    bodyHost.appendChild(warning);
  } else {
    renderBlocks(stimulus.body || [], bodyHost, stimContext, { role: 'stimulus', studyPlayer: Boolean(options.studyPlayer) });
    if (Array.isArray(stimulus.images)) {
      for (const assetId of stimulus.images) renderImageBlock({ type: 'image', assetId }, bodyHost, stimContext, { studyPlayer: Boolean(options.studyPlayer) });
    }
  }
  if (bodyHost !== section) section.appendChild(bodyHost);
  root.appendChild(section);
}

function renderSelfMark(question, parent, explanationPanel, state, options) {
  const isOptionalSelfMark = Boolean(options.studyPlayer && question?.answer?.mode === 'self_mark');
  const responseLabel = createEl('label', isOptionalSelfMark ? 'mq-input-label mq-working-notes-label' : 'mq-input-label');
  if (isOptionalSelfMark) {
    responseLabel.appendChild(createEl('span', 'mq-sr-only', 'Your answer'));
    const visualHeading = createEl('span', 'mq-working-notes-heading', 'Working / Answer Notes (Optional)');
    visualHeading.setAttribute('aria-hidden', 'true');
    responseLabel.appendChild(visualHeading);
  } else {
    responseLabel.appendChild(createEl('span', null, 'Your answer'));
  }
  const response = document.createElement('textarea');
  response.className = 'mq-written-response';
  if (isOptionalSelfMark) {
    response.rows = 3;
    response.placeholder = 'Write your working steps, key formulas, or final numeric answers before revealing the marking scheme...';
  }
  response.value = String(options.response ?? '');
  if (options.onChange) response.addEventListener('input', options.onChange);
  responseLabel.appendChild(response);
  if (isOptionalSelfMark) {
    const card = createEl('div', 'mq-working-notes-card');
    card.appendChild(responseLabel);
    parent.appendChild(card);
  } else {
    parent.appendChild(responseLabel);
  }
  const revealButton = (options.mode==='exam' || options.hideControls) ? null : createCheckButton(parent, 'Show model answer');
  const resultBox = createEl('div', 'mq-result-host');
  parent.appendChild(resultBox);
  const labels = { correct: 'Correct', partial: 'Partially correct', incorrect: 'Incorrect' };
  const isInline = Boolean(options.inlineModelSolution);
  let revealed = false;
  let toggleBtn = null;

  function syncInlineToggle(visible) {
    explanationPanel.hidden = !visible;
    if (toggleBtn) {
      toggleBtn.textContent = visible ? 'Hide model answer' : 'Show model answer';
      toggleBtn.setAttribute('aria-expanded', String(visible));
    }
  }

  if (isInline) {
    explanationPanel.querySelector('.mora-inline-sol-hide-btn')?.addEventListener('click', () => {
      syncInlineToggle(false);
    });
  }

  function ensureInlineToggle(actions) {
    if (!isInline || toggleBtn) return;
    actions.classList.add('mora-self-mark-row');
    toggleBtn = createEl('button', 'mora-sol-toggle-btn', 'Hide model answer');
    toggleBtn.type = 'button';
    toggleBtn.setAttribute('aria-expanded', 'true');
    toggleBtn.addEventListener('click', () => syncInlineToggle(explanationPanel.hidden));
    actions.appendChild(toggleBtn);
  }

  function showAssessment(assessment) {
    state.answered = true;
    state.selfMark = labels[assessment];
    if (options.studyPlayer) response.disabled = true;
    renderResult(resultBox, { isCorrect: null, message: `Marked as: ${state.selfMark}` });
  }

  function reveal() {
    if (state.answered || revealed) return;
    revealed = true;
    if (options.studyPlayer && question.answer.mode === 'manual') {
      state.answered = true;
      response.disabled = true;
      renderResult(resultBox, { isCorrect: null, message: 'Response recorded for review.' });
      return;
    }
    syncInlineToggle(true);
    if (options.assessment) {
      showAssessment(options.assessment);
      if (isInline) {
        const actions = revealButton?.parentElement || createEl('div', 'mq-actions');
        if (!actions.parentElement) parent.insertBefore(actions, resultBox);
        actions.replaceChildren();
        ensureInlineToggle(actions);
      }
      return;
    }
    const actions = revealButton?.parentElement || createEl('div', 'mq-actions');
    if (!revealButton) parent.insertBefore(actions, resultBox);
    actions.replaceChildren();
    const markGroup = isInline ? createEl('div', 'mora-self-mark-group') : actions;
    if (isInline) actions.appendChild(markGroup);
    for (const [assessment, label] of Object.entries(labels)) {
      const button = createEl('button', 'mq-self-mark-button', label);
      button.type = 'button';
      button.addEventListener('click', () => {
        if (state.answered) return;
        options.onSelfMark?.(assessment);
        showAssessment(assessment);
        for (const item of actions.querySelectorAll('.mq-self-mark-button')) item.disabled = true;
      });
      markGroup.appendChild(button);
    }
    if (isInline) ensureInlineToggle(actions);
    const updateAvailability = () => {
      if (state.answered) return;
      for (const item of actions.querySelectorAll('.mq-self-mark-button')) item.disabled = !response.value.trim();
    };
    response.addEventListener('input', updateAvailability);
    updateAvailability();
  }
  revealButton?.addEventListener('click', reveal);

  return {
    getAnswer: () => response.value,
    checkAnswer: () => { reveal(); return { answered: state.answered, isCorrect: null, value: response.value, selfMark: state.selfMark }; },
    showExplanation: () => syncInlineToggle(true),
    hideExplanation: () => syncInlineToggle(false),
    isExplanationVisible: () => !explanationPanel.hidden
  };
}

function renderAutoGraded(question, parent, context, explanationPanel, state, options) {
  const answer = question.answer || {};
  const mode = getAnswerMode(question);
  let getAnswer;

  if (mode === 'single') getAnswer = renderOptions(question, parent, context, false, options.response, options.onChange, Boolean(options.isSplitLayout));
  else if (mode === 'multiple') getAnswer = renderOptions(question, parent, context, true, options.response, options.onChange, Boolean(options.isSplitLayout));
  else if (mode === 'numeric' || mode === 'text') getAnswer = renderInputs(question, parent, mode, options.response, options);
  else if (mode === 'matching') getAnswer = renderMatching(question, parent, context, options.response, options.onChange, options.studyLayout);
  else {
    const note = createEl('div', 'mq-render-warning', `Unsupported answer mode: ${String(mode ?? 'missing')}`);
    parent.appendChild(note);
    getAnswer = () => null;
  }

  const checkButton = (options.mode==='exam' || options.hideControls) ? null : createCheckButton(parent);
  const resultBox = createEl('div', 'mq-result-host');
  parent.appendChild(resultBox);

  function checkAnswer() {
    const value = getAnswer();
    let isCorrect = false;

    if (typeof window !== 'undefined' && window.MoraQuestionRuntime) {
      isCorrect = window.MoraQuestionRuntime.grade(question,value).correct;
    } else if (mode === 'single') {
      isCorrect = value !== null && String(value) === String(answer.value);
    } else if (mode === 'multiple') {
      const selected = normalizeSelectedSet(value);
      const expected = normalizeSelectedSet(answer.value);
      isCorrect = selected.size === expected.size && [...expected].every(item => selected.has(item));
    } else if (mode === 'numeric') {
      isCorrect = checkNumericAnswer(answer, value);
    } else if (mode === 'text') {
      isCorrect = checkTextAnswer(answer, value, question.type === 'code_output');
    } else if (mode === 'matching') {
      const expected=new Map(answer.value.map(pair=>[pair.leftId,pair.rightId]));
      isCorrect=Array.isArray(value)&&value.length===expected.size&&value.every(pair=>expected.get(pair.leftId)===pair.rightId);
    }

    state.answered = true;
    state.result = { answered: true, isCorrect, value };
    for(const input of parent.querySelectorAll('input,select,textarea,.mq-secondary-button')) input.disabled = true;
    if (!options.deferExplanation) explanationPanel.hidden = false;
    if (options.studyLayout && options.mode !== 'exam' && (mode === 'single' || mode === 'multiple')) {
      const correct = normalizeSelectedSet(mode === 'multiple' ? answer.value : [answer.value]);
      for (const input of parent.querySelectorAll('.mq-option input')) {
        const label = input.closest('.mq-option');
        const verdict = correct.has(input.value) ? 'Correct' : input.checked ? 'Incorrect' : '';
        if (label && verdict && !label.querySelector('.mora-option-verdict')) {
          const flag = createEl('span', 'mora-option-verdict', verdict);
          label.dataset.verdict = verdict.toLowerCase();
          label.append(flag);
        }
      }
    }
    renderResult(resultBox, state.result);
    return state.result;
  }

  checkButton?.addEventListener('click', checkAnswer);
  return { getAnswer, checkAnswer };
}

export function renderQuestion(container, question, context = {}, options = {}) {
  if (!container || typeof container.replaceChildren !== 'function') {
    throw new TypeError('renderQuestion requires a DOM container.');
  }

  const cleanups = Array.isArray(context.cleanups) ? context.cleanups : [];
  const state = { answered: false, result: null, selfMark: null };
  const root = createEl('article', 'mq-question mora-math-scope');
  const localContext = {
    ...context,
    question,
    cleanups,
    studyPlayer: Boolean(options.studyPlayer),
    disablePlaygrounds: Boolean(options.disablePlaygrounds || context.disablePlaygrounds),
    suppressAssetId: options.suppressAssetId || ''
  };

  if (options.questionNumber !== undefined) {
    const eyebrow = createEl('div', 'mq-question-number', `Question ${options.questionNumber}`);
    root.appendChild(eyebrow);
  }

  const layout = options.studyLayout ? createEl('div', 'mora-question-layout') : root;
  const main = options.studyLayout ? createEl('div', 'mora-question-main') : root;
  if (options.studyLayout) {
    layout.append(main);
    root.append(layout);
    root.classList.add('mora-structured-question');
  }
  if (!options.suppressStimulus && !options.externalStimulus) renderStimulus(question, main, localContext, options);

  const body = createEl('section', 'mq-question-body');
  renderBlocks(question.body || [], body, localContext, {
    role: 'body',
    studyLayout: options.studyLayout,
    studyPlayer: Boolean(options.studyPlayer),
    suppressAssetId: options.suppressAssetId || ''
  });
  for (const assetId of question.images || []) {
    if (options.suppressAssetId && assetId === options.suppressAssetId) continue;
    renderImageBlock({ type: 'image', assetId }, body, localContext, { studyPlayer: Boolean(options.studyPlayer) });
  }
  if (options.studyLayout && !question.stimulusId) {
    const references = [...body.children].filter(block =>
      block.classList.contains('mq-image-block') ||
      (options.studyPlayer && (block.classList.contains('mq-code-block') || block.classList.contains('mq-table-scroll'))));
    // Keep shared, interleaved, and multiple references in their authored order.
    const reference = references.length === 1 && references[0];
    if (reference && !reference.querySelector('.mq-image-unavailable') &&
        (reference === body.firstElementChild || reference === body.lastElementChild)) {
      const splitClass = reference.classList.contains('mq-code-block')
        ? 'mora-question-with-code'
        : reference.classList.contains('mq-table-scroll')
          ? 'mora-question-with-table'
          : 'mora-question-with-figure';
      layout.classList.add(splitClass);
      layout.prepend(reference);
    } else if (options.studyPlayer && references.length >= 2 && references.length <= 3 &&
        references.every(el => el.classList.contains('mq-image-block') && !el.querySelector('.mq-image-unavailable'))) {
      const allLeading = references.every((el, idx) => body.children[idx] === el);
      const trailStart = body.children.length - references.length;
      const allTrailing = trailStart >= 0 && references.every((el, idx) => body.children[trailStart + idx] === el);
      if (allLeading || allTrailing) {
        const stack = createEl('div', 'mora-figure-stack');
        for (const fig of references) stack.appendChild(fig);
        layout.classList.add('mora-question-with-figure');
        layout.prepend(stack);
      }
    }
  } else if (options.studyLayout && options.studyPlayer && !options.suppressStimulus && question.stimulusId) {
    if (options.externalStimulus) {
      layout.classList.add('mora-question-with-stimulus');
    } else {
      const stimulusEl = main.querySelector(':scope > .mq-stimulus');
      if (stimulusEl && !stimulusEl.querySelector('.mq-render-warning')) {
        layout.classList.add('mora-question-with-stimulus');
        layout.prepend(stimulusEl);
      }
    }
  }
  const isSplitLayout = Boolean(
    options.studyLayout && (
      layout.classList.contains('mora-question-with-stimulus') ||
      layout.classList.contains('mora-question-with-figure') ||
      layout.classList.contains('mora-question-with-code') ||
      layout.classList.contains('mora-question-with-table')
    )
  );
  if (options.studyPlayer && options.metaBar) {
    const mb = options.metaBar;
    const bar = createEl('div', isSplitLayout ? 'mora-practice-q-meta mora-host-meta mora-split-meta' : 'mora-practice-q-meta mora-host-meta');
    const badges = createEl('div', 'mora-practice-q-badges');
    badges.appendChild(createEl('span', 'mora-player-tag mora-player-tag-qnum', mb.numberLabel || 'Q1'));
    if (mb.isStructured) {
      badges.appendChild(createEl('span', 'mora-player-tag mora-player-tag-structured', mb.marks ? `Structured · ${mb.marks}` : 'Structured'));
    } else if (mb.marks) {
      badges.appendChild(createEl('span', 'mora-player-tag mora-player-tag-marks', mb.marks));
    }
    if (mb.unitTag) badges.appendChild(createEl('span', 'mora-player-tag mora-player-tag-unit', mb.unitTag));
    if (mb.yearTag) badges.appendChild(createEl('span', 'mora-player-tag mora-player-tag-year', mb.yearTag));
    if (mb.isHard) badges.appendChild(createEl('span', 'mora-player-tag mora-player-tag-hard', 'Hard'));
    bar.appendChild(badges);
    const flagSlot = createEl('div', 'mora-host-flag-slot');
    flagSlot.id = 'v2-host-flag-slot';
    bar.appendChild(flagSlot);
    main.prepend(bar);
  }
  main.appendChild(body);

  const answerArea = createEl('section', 'mq-answer-area');
  main.appendChild(answerArea);

  const mode = getAnswerMode(question);
  const inlineModelSolution = Boolean(options.inlineModelSolution && (mode === 'self_mark' || mode === 'manual'));
  const explanationPanel = renderExplanation(question, inlineModelSolution ? answerArea : root, localContext, {
    ...options,
    inlineModelSolution
  });
  let api;

  if (mode === 'self_mark' || mode === 'manual') {
    api = renderSelfMark(question, answerArea, explanationPanel, state, { ...options, inlineModelSolution });
    if (inlineModelSolution) answerArea.appendChild(explanationPanel);
  } else {
    api = renderAutoGraded(question, answerArea, localContext, explanationPanel, state, { ...options, isSplitLayout });
  }

  container.replaceChildren(root);
  if (options.locked) for(const input of root.querySelectorAll('input,select,textarea')) input.disabled = true;
  return {
    root,
    state,
    getAnswer: api.getAnswer,
    canCheck: () => canCheckResponse(question, api.getAnswer()),
    checkAnswer: api.checkAnswer,
    dispose() {
      while (cleanups.length) {
        const fn = cleanups.pop();
        try { fn?.(); } catch {}
      }
    },
    showExplanation() {
      if (typeof api.showExplanation === 'function') api.showExplanation();
      else explanationPanel.hidden = false;
    },
    hideExplanation() {
      if (typeof api.hideExplanation === 'function') api.hideExplanation();
      else explanationPanel.hidden = true;
    },
    isExplanationVisible() {
      return typeof api.isExplanationVisible === 'function' ? api.isExplanationVisible() : !explanationPanel.hidden;
    }
  };
}
