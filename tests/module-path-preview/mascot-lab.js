/* global lottie, MoraMascotController, MoraMascotLoopData */
'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const character = $('lab-character');
  const host = $('lab-players');
  const reduced = $('lab-reduced');
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const raw = new Map();
  const players = new Map();
  const controls = new Map();
  const labels = { idle: 'Idle', 'one-tap': 'One Tap', 'almost-falling': 'Almost Fall', recovering: 'Recovering', falling: 'Fall',
    'thinking-entry': 'Beginning to think', 'thinking-loop': 'Thinking', 'thinking-exit': 'Finishing thought',
    'answer-found': 'Answer found', 'falling-asleep': 'Falling asleep', 'sleep-loop': 'Sleeping', waking: 'Waking',
    'short-celebration': 'Short Celebration', 'big-celebration': 'Big Celebration', 'wrong-answer': 'Wrong Answer', inspection: 'Clip inspection' };
  let manifest;
  let controller;
  let active;
  let ready = false;
  let loading = false;
  let visible = true;
  let stopped = false;
  let disposed = false;
  let renderVersion = 0;
  let selected = 'idle';
  let explicitMotion = false;
  let transition;
  let loadAbort;
  let currentRequest = 0;
  let inspecting = false;
  let lastSegment = 'idle';
  reduced.checked = media.matches;

  const absoluteFrame = () => active ? active.player.firstFrame + active.player.currentFrame : 0;
  const paused = () => stopped || document.hidden || !visible || (reduced.checked && !explicitMotion);

  function revealCharacter() {
    const box = character.getBoundingClientRect();
    if (box.top < 64 || box.bottom > innerHeight) character.scrollIntoView({ block: 'center', behavior: 'instant' });
  }

  function finishBlend() {
    transition?.cancel();
    transition = null;
    for (const element of host.children) element.hidden = element !== active?.element;
  }

  function sync() {
    if (!ready || !active) return;
    if (paused()) active.player.pause();
    else active.player.play();
    if (transition) {
      if (document.hidden || !visible || stopped) transition.pause();
      else transition.play();
    }
    $('lab-engine').textContent = stopped ? 'Stopped' : document.hidden || !visible ? 'Paused offscreen' :
      reduced.checked && !explicitMotion ? 'Reduced motion' : 'Lottie active';
  }

  function status(snapshot, segment) {
    const setText = (id, text) => { if ($(id).textContent !== text) $(id).textContent = text; };
    setText('lab-current', labels[snapshot.phase] || snapshot.phase);
    if (segment) lastSegment = segment;
    setText('lab-description', snapshot.pending ? 'Queued: ' + snapshot.pending + '. Finishing the current motion.' :
      snapshot.phase === 'idle' ? 'Shared two-second idle. Reactions start after this cycle finishes.' :
      snapshot.phase === 'thinking-loop' ? 'Thinking continues until Answer Ready or Cancel thinking.' :
      snapshot.phase === 'sleep-loop' ? 'Sleeping continues until Wake or a tap.' :
      snapshot.phase === 'one-tap' ? 'One Tap variant: ' + snapshot.tapVariant + '. Three rapid taps wobble; six tumble.' :
      'The current reaction finishes and returns naturally.');
    setText('lab-answer-status', snapshot.phase === 'answer-found' ? 'Answer received. Playing the ending once.' :
      snapshot.answered ? 'Answer received. Finishing the loop, then the light bulb.' :
      snapshot.phase.startsWith('thinking') || snapshot.pending === 'thinking' ? 'Waiting for the simulated answer.' :
      'Start Thinking to test an answer arriving.');
    $('lab-answer').disabled = !(snapshot.pending === 'thinking' || snapshot.phase.startsWith('thinking')) || snapshot.answered;
    $('lab-cancel').disabled = !(snapshot.pending === 'thinking' || snapshot.phase.startsWith('thinking'));
  }

  async function playerFor(key, definition) {
    if (players.has(key)) return players.get(key);
    const promise = (async () => {
      const element = document.createElement('span');
      element.className = 'supplied-player';
      element.dataset.segment = key;
      element.dataset.clip = definition.clip;
      if (definition.normalize) element.dataset.normalized = 'true';
      element.hidden = true;
      host.append(element);
      const data = definition.closeLoop || definition.entryBlend || definition.normalize ?
        MoraMascotLoopData.derive(raw.get(definition.clip), { ...definition, camera: manifest.camera?.[definition.camera] }) : structuredClone(raw.get(definition.clip));
      const player = lottie.loadAnimation({ container: element, renderer: 'svg', autoplay: false, loop: false,
        animationData: data, rendererSettings: { preserveAspectRatio: 'xMidYMid meet', progressiveLoad: false } });
      const entry = { player, element, clip: definition.clip, key, done: null, version: 0 };
      player.addEventListener('complete', () => {
        if (entry !== active || entry.version !== renderVersion || paused()) return;
        const done = entry.done;
        entry.done = null;
        explicitMotion = false;
        done?.();
      });
      await new Promise((resolve, reject) => {
        const deadline = setTimeout(() => reject(new Error('Animation renderer timed out')), 15000);
        const finish = () => { clearTimeout(deadline); resolve(); };
        player.addEventListener('DOMLoaded', finish);
        player.addEventListener('data_failed', () => { clearTimeout(deadline); reject(new Error('Animation renderer failed')); });
        if (player.isLoaded) finish();
      });
      if (disposed) player.destroy();
      return entry;
    })();
    players.set(key, promise);
    return promise;
  }

  async function show(key, definition, done, poster) {
    const version = ++renderVersion;
    const runExplicit = explicitMotion;
    try {
      const entry = await playerFor(key, definition);
      if (version !== renderVersion || disposed) return;
      finishBlend();
      const old = active;
      for (const item of await Promise.all(players.values())) {
        item.player.pause();
        item.element.hidden = true;
        item.done = null;
      }
      if (version !== renderVersion || disposed) return;
      active = entry;
      entry.element.hidden = false;
      entry.done = done;
      entry.version = version;
      $('lab-fallback').hidden = true;
      stopped = poster != null;
      entry.player.resetSegments(true);
      entry.player.loop = false;
      if (poster != null || (reduced.checked && !runExplicit)) {
        const still = poster ?? posterFor(definition);
        entry.player.goToAndStop(still, true);
      } else entry.player.playSegments(definition.range, true);
      if (old && old !== entry && !reduced.checked) {
        old.element.hidden = false;
        // Incoming markup sits over the held outgoing pose for the short blend.
        host.append(entry.element);
        transition = entry.element.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 100, easing: 'ease-out' });
        const blend = transition;
        blend.finished.then(() => {
          if (transition === blend) { old.element.hidden = true; transition = null; }
        }).catch(() => {});
      }
      $('lab-frame').max = String(raw.get(definition.clip).op - 1);
      $('lab-frame').value = String(Math.floor(absoluteFrame()));
      $('lab-frame-number').textContent = $('lab-frame').value;
      $('lab-clip-info').textContent = manifest.clips[definition.clip].label + ' · 60 fps';
      sync();
    } catch (error) {
      if (version !== renderVersion || disposed) return;
      controller?.stop();
      stopped = true;
      $('lab-fallback').hidden = false;
      if (active) active.element.hidden = true;
      $('lab-engine').textContent = 'Static artwork fallback';
      $('lab-description').textContent = 'Animation could not render. Reload the preview to retry.';
      $('lab-retry').textContent = 'Reload preview';
      $('lab-retry').hidden = false;
    }
  }

  function posterFor(definition) {
    const id = definition.clip;
    if (id.startsWith('thinking-')) return lastSegment.endsWith('-resolve') || lastSegment.endsWith('-found') ? 360 : 165;
    if (id === 'sleep-wake') return lastSegment === 'wake' ? 420 : 270;
    return Math.floor((definition.range[0] + definition.range[1]) / 2);
  }

  function playSegment(segment, done) {
    inspecting = false;
    show(segment, manifest.segments[segment], done);
  }

  function behavior(id) {
    if (!ready) return;
    selected = id;
    explicitMotion = false;
    for (const [key, button] of controls) button.setAttribute('aria-pressed', String(key === id));
    if (id === 'thinking') currentRequest = controller.request('thinking', $('lab-thinking-variant').value);
    else if (id === 'wake') controller.request('idle');
    else if (id === 'tap') controller.tap();
    else controller.request(id);
    revealCharacter();
  }

  function inspectFrame(frame, playOriginal = false) {
    if (!ready) return;
    controller.inspect();
    inspecting = true;
    const clip = $('lab-clip').value;
    const definition = { clip, range: [0, manifest.clips[clip].frames] };
    explicitMotion = playOriginal && reduced.checked;
    show('raw:' + clip, definition, () => { stopped = true; sync(); }, playOriginal ? null : frame);
    if (!playOriginal) stopped = true;
    $('lab-current').textContent = manifest.clips[clip].label;
    $('lab-frame-number').textContent = String(frame);
    $('lab-description').textContent = 'Original clip inspection. Behavior controls resume the connected character.';
  }

  for (const [id, label] of [['idle','Idle'],['tap','One Tap · Shuffle'],['almost','Almost Fall'],['fall','Fall'],['thinking','Start Thinking'],['sleep','Sleep'],['wake','Wake'],['short-celebration','Short Celebration'],['big-celebration','Big Celebration'],['wrong-answer','Wrong Answer']]) {
    const button = document.createElement('button');
    button.type = 'button';button.dataset.state = id;button.textContent = label;button.disabled = true;
    button.setAttribute('aria-pressed',String(id === 'idle'));
    button.addEventListener('click', () => behavior(id));
    $('lab-states').append(button);controls.set(id,button);
  }
  character.addEventListener('click', () => { if (ready) { explicitMotion = false; controller.tap(); } });
  character.addEventListener('keydown', event => { if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault(); });
  $('lab-answer').addEventListener('click', () => { controller?.answerReady(currentRequest);revealCharacter(); });
  $('lab-cancel').addEventListener('click', () => { controller?.cancelThinking(currentRequest);revealCharacter(); });
  $('lab-stop').addEventListener('click', () => {
    ++renderVersion;controller?.stop();stopped = true;explicitMotion = false;
    active?.player.pause();finishBlend();sync();
  });
  $('lab-replay').addEventListener('click', () => {
    if (!ready) return;
    explicitMotion = reduced.checked;
    if (inspecting) inspectFrame(0, true);
    else {
      // Replay is explicit. Invalidate the current run and replay the selection,
      // even after its automatic return to idle.
      controller.inspect();
      if (selected === 'thinking') currentRequest = controller.request('thinking', $('lab-thinking-variant').value);
      else if (selected === 'tap') controller.tap();
      else controller.request(selected === 'wake' ? 'idle' : selected);
    }
    revealCharacter();
  });
  function preference() {
    if (!ready) return;
    explicitMotion = false;
    if (inspecting) { inspectFrame(Math.floor(absoluteFrame())); return; }
    controller.setReduced(reduced.checked);
    controller.replay();
  }
  reduced.addEventListener('change', preference);
  const onMedia = event => { reduced.checked = event.matches;preference(); };
  media.addEventListener('change', onMedia);
  $('lab-clip').addEventListener('change', () => inspectFrame(0));
  $('lab-frame').addEventListener('input', event => inspectFrame(Number(event.target.value)));
  $('lab-play-clip').addEventListener('click', () => inspectFrame(0,true));
  document.addEventListener('visibilitychange',sync);
  const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting;sync(); });
  observer.observe(character);

  async function initialize() {
    if (loading || disposed) return;
    loading = true;ready = false;
    loadAbort = new AbortController();
    const deadline = setTimeout(() => loadAbort.abort(),15000);
    $('lab-engine').textContent = 'Loading animations';$('lab-retry').hidden = true;
    async function get(name) {
      const response = await fetch('/module-path-preview/assets/' + name, {signal:loadAbort.signal});
      if (!response.ok) throw new Error('Could not load animation');
      return response.json();
    }
    try {
      if (!window.lottie) throw new Error('Player unavailable');
      manifest = await get('segments.json');
      await Promise.all(Object.entries(manifest.clips).map(async([id, clip]) => raw.set(id,await get(clip.file))));
      if (disposed) return;
      $('lab-clip').replaceChildren();
      for (const [id, clip] of Object.entries(manifest.clips)) {
        const option = document.createElement('option');option.value=id;option.textContent=clip.label;$('lab-clip').append(option);
      }
      $('lab-clip').value='short-celebration';
      controller = MoraMascotController.create({ play:playSegment,notify:status });
      controller.setReduced(reduced.checked);
      ready = true;
      for (const button of controls.values()) button.disabled=false;
      controller.start();
    } catch (error) {
      loadAbort.abort();raw.clear();
      $('lab-fallback').hidden=false;
      $('lab-engine').textContent='Static artwork fallback';
      $('lab-description').textContent='Animations could not load. The original mascot is shown. Retry when ready.';
      $('lab-retry').textContent=window.lottie?'Retry loading animations':'Reload preview';$('lab-retry').hidden=false;
    } finally { clearTimeout(deadline);loading=false; }
  }
  $('lab-retry').addEventListener('click', () => {
    if (!window.lottie || ready) location.reload();
    else initialize();
  });
  window.MoraMascotLab = Object.freeze({ snapshot: () => ({...controller?.snapshot(),ready,segment:lastSegment,
    clip:active?.clip,drawnSegment:active?.key,frame:Math.floor(absoluteFrame()),visible,hidden:document.hidden,
    paused:active?.player.isPaused??true,reducedMotion:reduced.checked,inspecting}),
    startThinking: variant => { $('lab-thinking-variant').value=variant||'120';behavior('thinking');return currentRequest; },
    answerReady:id=>controller.answerReady(id),cancelThinking:id=>controller.cancelThinking(id) });
  window.addEventListener('pagehide', event => {
    if(event.persisted){active?.player.pause();return;}
    disposed=true;++renderVersion;controller?.stop();loadAbort?.abort();observer.disconnect();transition?.cancel();
    media.removeEventListener('change',onMedia);document.removeEventListener('visibilitychange',sync);
    for(const promise of players.values())promise.then(item=>item.player.destroy()).catch(()=>{});
  });
  window.addEventListener('pageshow',sync);
  initialize();
})();
