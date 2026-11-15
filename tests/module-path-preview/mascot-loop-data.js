/* Derive only playback copies. Owner exports remain byte-identical. */
'use strict';
window.MoraMascotLoopData = (() => {
  function mix(a, b, amount) {
    if (typeof a === 'number' && typeof b === 'number') return a + (b - a) * amount;
    if (Array.isArray(a) && Array.isArray(b)) return a.map((value, i) => mix(value, b[i], amount));
    if (a && b && typeof a === 'object' && typeof b === 'object') {
      return Object.fromEntries(Object.entries(a).map(([key, value]) => [key, key in b ? mix(value, b[key], amount) : value]));
    }
    return amount === 1 ? structuredClone(b) : structuredClone(a);
  }

  function sample(keys, frame) {
    let index = keys.findIndex(key => key.t > frame) - 1;
    if (index === -2) index = keys.length - 1;
    if (index < 0) index = 0;
    const left = keys[index];
    const start = left.s ?? keys[index - 1]?.e ?? keys[index - 1]?.s;
    const right = keys[index + 1];
    if (!right || left.h === 1 || right.t === left.t) return structuredClone(start);
    const end = left.e ?? right.s ?? start;
    const progress = Math.max(0, Math.min(1, (frame - left.t) / (right.t - left.t)));
    // The supplied motion tracks are densely sampled. Preserve all keys outside
    // the six-frame correction; interpolate neighboring samples inside it.
    return mix(start, end, progress);
  }

  function derive(original, segment) {
    const copy = structuredClone(original);
    if (segment.normalize) {
      const root = copy.layers.find(layer => layer.nm === 'MORA_Cube_Mascot_Corrected_Cap');
      root.ks.p.k = [585, 1139];
      root.ks.s.k = [100, 100];
      if (Array.isArray(segment.camera)) {
        const keys = field => segment.camera.map(row => ({ t: row.frame, s: field(row), i: { x: 1, y: 1 }, o: { x: 0, y: 0 } }));
        root.ks.p = { a: 1, k: keys(row => row.position) };
        root.ks.s = { a: 1, k: keys(row => [row.scale, row.scale]) };
      }
    }
    const [start, end] = segment.range;
    const from = segment.closeLoop ? end - segment.closeLoop : start;
    const to = segment.closeLoop ? end - 1 : start + segment.entryBlend - 1;
    const reference = segment.closeLoop ? start : segment.entryFrom;
    if (!segment.closeLoop && !segment.entryBlend) return copy;

    function visit(value) {
      if (!value || typeof value !== 'object') return;
      if (value.a === 1 && Array.isArray(value.k) && value.k.length && value.k.every(key => typeof key.t === 'number')) {
        const keys = value.k;
        const target = sample(keys, reference);
        const corrected = [];
        for (let frame = from; frame <= to; frame++) {
          let weight = (frame - from) / Math.max(1, to - from);
          weight = weight * weight * (3 - 2 * weight);
          const source = sample(keys, frame);
          const pose = segment.closeLoop ? mix(source, target, weight) : mix(target, source, weight);
          corrected.push({ t: frame, s: pose, i: { x: 1, y: 1 }, o: { x: 0, y: 0 } });
        }
        if (segment.closeLoop) corrected[corrected.length - 1].h = 1;
        value.k = [...keys.filter(key => key.t < from), ...corrected, ...keys.filter(key => key.t > to)];
        return;
      }
      for (const child of Object.values(value)) visit(child);
    }
    visit(copy);
    return copy;
  }
  return Object.freeze({ derive });
})();
