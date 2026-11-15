const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const crypto = require('node:crypto');

function fixture() {
  const context = { window: {}, structuredClone };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'module-path-preview/mascot-controller.js'), 'utf8'), context);
  let now = 0;
  const runs = [];
  const controller = context.window.MoraMascotController.create({
    play: (segment, done) => runs.push({ segment, done }), notify() {}, clock: () => now, random: () => .1
  });
  return { controller, runs, last: () => runs.at(-1).segment,
    done: () => runs.at(-1).done(), tap: (gap = 100) => { now += gap; controller.tap(); } };
}

test('idle finishes before a reaction, then returns without replaying its introduction', () => {
  const f = fixture(); f.controller.start(); f.controller.request('wrong-answer');
  assert.equal(f.last(), 'idle'); f.done(); assert.equal(f.last(), 'wrong-answer');
  f.done(); assert.equal(f.last(), 'idle');
});

test('answer ready waits for the current thinking loop and resolves once', () => {
  const f = fixture(); f.controller.start(); const id = f.controller.request('thinking', '120');
  f.done(); assert.equal(f.last(), 'thinking-120-entry'); f.done();
  assert.equal(f.last(), 'thinking-120-loop');
  assert.equal(f.controller.answerReady(id), true); assert.equal(f.controller.answerReady(id), false);
  assert.equal(f.last(), 'thinking-120-loop'); f.done(); assert.equal(f.last(), 'thinking-120-resolve');
  f.done(); assert.equal(f.last(), 'idle');
});

test('an answer already received during idle enters the authored light-bulb ending', () => {
  const f = fixture(); f.controller.start(); const id = f.controller.request('thinking', '150');
  f.controller.answerReady(id); f.done(); assert.equal(f.last(), 'thinking-150-found');
  f.done(); assert.equal(f.last(), 'idle');
});

test('answer during thinking entry finishes entry and a short cycle', () => {
  const f = fixture(); f.controller.start(); const id = f.controller.request('thinking'); f.done();
  f.controller.answerReady(id); assert.equal(f.last(), 'thinking-120-entry');
  f.done(); assert.equal(f.last(), 'thinking-120-loop'); f.done(); assert.equal(f.last(), 'thinking-120-resolve');
});

test('cancel and stale answers never produce a light bulb', () => {
  const f = fixture(); f.controller.start(); const id = f.controller.request('thinking'); f.done(); f.done();
  assert.equal(f.controller.cancelThinking(id), true); assert.equal(f.controller.answerReady(id), false);
  f.done(); assert.equal(f.last(), 'thinking-120-cancel'); f.done(); assert.equal(f.last(), 'idle');
});

test('a superseding request keeps only its own answer and chosen variant', () => {
  const f = fixture(); f.controller.start(); const first = f.controller.request('thinking'); f.done(); f.done();
  const second = f.controller.request('thinking', '150'); assert.equal(f.controller.answerReady(first), false);
  f.done(); assert.equal(f.last(), 'thinking-120-cancel'); f.done(); assert.equal(f.last(), 'thinking-150-entry');
  f.done(); f.controller.answerReady(second); f.done(); assert.equal(f.last(), 'thinking-150-resolve');
});

test('sleep loops until wake, which waits for the current sleeping cycle', () => {
  const f = fixture(); f.controller.start(); f.controller.request('sleep'); f.done(); f.done();
  assert.equal(f.last(), 'sleep-loop'); f.done(); assert.equal(f.last(), 'sleep-loop');
  f.controller.request('idle'); assert.equal(f.last(), 'sleep-loop'); f.done(); assert.equal(f.last(), 'wake');
  f.done(); assert.equal(f.last(), 'idle');
});

test('answer received during wake skips another thinking loop', () => {
  const f = fixture(); f.controller.start(); f.controller.request('sleep'); f.done(); f.done();
  const id = f.controller.request('thinking'); f.done(); assert.equal(f.last(), 'wake');
  f.controller.answerReady(id); f.done(); assert.equal(f.last(), 'thinking-120-found');
});

test('mascot activation wakes without queuing a greeting or a fall', () => {
  const f = fixture(); f.controller.start(); f.controller.request('sleep'); f.done(); f.done();
  f.tap(); assert.equal(f.last(), 'sleep-loop'); f.done(); assert.equal(f.last(), 'wake');
  for (let i = 0; i < 8; i++) f.tap();
  f.done(); assert.equal(f.last(), 'idle'); assert.equal(f.controller.snapshot().pending, null);
});

test('two taps stay One Tap; three to five cause one Almost Fall', () => {
  const f = fixture(); f.controller.start(); f.tap(); f.tap(); f.done();
  assert.equal(f.last(), 'one-tap-entry'); f.tap(); assert.equal(f.controller.snapshot().pending, 'almost');
  f.done(); assert.equal(f.last(), 'almost-entry'); f.tap(); f.tap();
  assert.equal(f.controller.snapshot().pending, null); f.done(); assert.equal(f.last(), 'almost-recover');
  f.done(); assert.equal(f.last(), 'idle');
});

test('six taps queue full Fall and further taps do not restart it', () => {
  const f = fixture(); f.controller.start(); for (let i = 0; i < 6; i++) f.tap();
  f.done(); assert.equal(f.last(), 'fall-entry'); const count = f.runs.length;
  for (let i = 0; i < 20; i++) f.tap(); assert.equal(f.runs.length, count);
  f.done(); assert.equal(f.last(), 'fall-recover'); f.done(); assert.equal(f.last(), 'idle');
  assert.equal(f.controller.snapshot().taps, 0);
});

test('sixth tap during Almost Fall continues at the shared fall frame', () => {
  const f = fixture(); f.controller.start(); for (let i = 0; i < 3; i++) f.tap();
  f.done(); assert.equal(f.last(), 'almost-entry'); for (let i = 0; i < 3; i++) f.tap();
  assert.equal(f.last(), 'almost-entry'); f.done(); assert.equal(f.last(), 'fall-recover');
});

test('separate tap bursts shuffle variants and respect the 700ms gap', () => {
  const f = fixture(); f.controller.start(); f.tap(); assert.equal(f.controller.snapshot().tapVariant, 'original');
  f.tap(701); assert.equal(f.controller.snapshot().taps, 1); assert.equal(f.controller.snapshot().tapVariant, 'cute');
  f.done(); assert.equal(f.last(), 'cute-entry'); f.done(); f.done();
  f.tap(); assert.equal(f.controller.snapshot().tapVariant, 'original');
});

test('Stop invalidates the old completion and a new behavior remains usable', () => {
  const f = fixture(); f.controller.start(); const old = f.runs.at(-1).done;
  f.controller.stop(); f.controller.request('sleep'); assert.equal(f.last(), 'sleep-entry');
  old(); assert.equal(f.last(), 'sleep-entry');
});

test('reduced-motion controls select meaningful still states without waiting for loops', () => {
  const f = fixture(); f.controller.setReduced(true); f.controller.start();
  f.tap(); f.tap(); assert.equal(f.controller.snapshot().taps, 2);
  f.tap(); assert.equal(f.last(), 'almost-entry'); f.tap(); f.tap(); f.tap(); assert.equal(f.last(), 'fall-entry');
  const id = f.controller.request('thinking'); assert.equal(f.last(), 'thinking-120-entry');
  f.controller.answerReady(id); assert.equal(f.last(), 'thinking-120-resolve');
});

test('derived loops retain original data and close animated tracks at their start pose', () => {
  const context = { window: {}, structuredClone };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'module-path-preview/mascot-loop-data.js'), 'utf8'), context);
  const data = { layers: [], property: { a: 1, k: [{ t: 0, s: [0, 2] }, { t: 10, s: [10, 4] }, { t: 20, s: [0, 2] }] } };
  const before = JSON.stringify(data);
  const derived = context.window.MoraMascotLoopData.derive(data, { range: [0, 20], closeLoop: 6 });
  assert.equal(JSON.stringify(data), before);
  const last = derived.property.k.find(key => key.t === 19);
  assert.deepEqual(Array.from(last.s), [0, 2]); assert.equal(last.h, 1);
  assert.deepEqual(Array.from(derived.property.k[0].s), [0, 2]);
});

test('all manifest segments are inside owner-exported frame ranges', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'module-path-preview/assets/segments.json')));
  for (const segment of Object.values(manifest.segments)) {
    assert.ok(segment.range[0] >= 0 && segment.range[0] < segment.range[1]);
    assert.ok(segment.range[1] <= manifest.clips[segment.clip].frames);
  }
});

test('owner archives, animation payloads and player keep their recorded hashes', () => {
  const root = path.join(__dirname, 'module-path-preview');
  const provenance = JSON.parse(fs.readFileSync(path.join(root, 'assets/provenance.json')));
  const digest = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
  for (const asset of provenance.assets) {
    if (!asset.frames) continue;
    assert.equal(digest(path.join(root, 'assets/originals', asset.id + '.lottie')), asset.archiveSha256);
    assert.equal(digest(path.join(root, 'assets', asset.id + '.json')), asset.animationSha256);
  }
  assert.equal(digest(path.join(root, 'lottie-light.min.js')), provenance.player.sha256);
});

test('framed fall sources contain no artwork masks that composition-crop removal could expose', () => {
  for (const name of ['fall', 'almost-fall']) {
    const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'module-path-preview/assets', name + '.json')));
    function visit(value) {
      if (!value || typeof value !== 'object') return;
      if (value.masksProperties) assert.equal(value.masksProperties.length, 0);
      for (const child of Object.values(value)) visit(child);
    }
    visit(data);
  }
});
