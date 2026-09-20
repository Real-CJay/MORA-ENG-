export function parseStrictJSON(text) {
  let i = 0;
  const fail = () => { throw new Error('INVALID_JSON'); };
  const space = () => { while (i < text.length && /[\t\r\n ]/.test(text[i])) i++; };
  function string() {
    const start = i++;
    while (i < text.length) { const c = text[i++]; if (c === '\\') { i++; continue; } if (c === '"') return JSON.parse(text.slice(start, i)); }
    fail();
  }
  function value(depth) {
    if (depth > 32) fail(); space();
    if (text[i] === '"') return string();
    if (text[i] === '{') {
      i++; space(); const out = Object.create(null);
      if (text[i] === '}') { i++; return out; }
      while (i < text.length) {
        space(); if (text[i] !== '"') fail(); const key = string();
        if (Object.hasOwn(out, key)) fail(); space(); if (text[i++] !== ':') fail();
        out[key] = value(depth + 1); space();
        if (text[i] === '}') { i++; return out; } if (text[i++] !== ',') fail();
      } fail();
    }
    if (text[i] === '[') {
      i++; space(); const out = []; if (text[i] === ']') { i++; return out; }
      while (i < text.length) { out.push(value(depth + 1)); space(); if (text[i] === ']') { i++; return out; } if (text[i++] !== ',') fail(); } fail();
    }
    const match = /^(?:true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)/.exec(text.slice(i));
    if (!match) fail(); i += match[0].length; const out = JSON.parse(match[0]);
    if (typeof out === 'number' && !Number.isFinite(out)) fail(); return out;
  }
  const out = value(0); space(); if (i !== text.length) fail(); return out;
}
