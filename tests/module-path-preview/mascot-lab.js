/* global lottie */
'use strict';

(() => {
  const definitions = {
    idle: { label: 'Idle', clip: 'short-celebration', segment: [0, 120], loop: true, poster: 0,
      description: 'The first two seconds of Short Celebration, looping calmly.' },
    'one-tap': { label: 'One Tap', clip: 'one-tap', segment: [0, 330], poster: 165,
      description: 'A quick hello. Tap the character again within 700 ms to branch into a wobble.' },
    'almost-falling': { label: 'Almost Falling', clip: 'almost-falling', segment: [42, 480], poster: 240,
      description: 'Lose balance, recover, settle, then return to idle.' },
    'short-celebration': { label: 'Short Celebration', clip: 'short-celebration', segment: [120, 240], poster: 170,
      description: 'A small celebration, followed by the shared idle loop.' },
    'big-celebration': { label: 'Big Celebration', clip: 'big-celebration', segment: [120, 300], poster: 210,
      description: 'A bigger celebration, followed by the shared idle loop.' },
    'wrong-answer': { label: 'Wrong Answer', clip: 'wrong-answer', segment: [120, 240], poster: 170,
      description: 'The supplied wrong-answer reaction, then a calm return.' },
    thinking: { label: 'Thinking', clip: 'thinking', segment: [110, 330], loop: true, poster: 165,
      description: 'A thinking loop. Select another state when the wait is over.' },
    'sleep-wake': { label: 'Sleep / Wake', clip: 'sleep-wake', segment: [0, 480], poster: 260,
      description: 'The full sleep-and-wake sequence, then idle.' }
  };
  const character = document.getElementById('lab-character');
  const players = document.getElementById('lab-players');
  const fallback = document.getElementById('lab-fallback');
  const status = document.getElementById('lab-engine');
  const currentLabel = document.getElementById('lab-current');
  const description = document.getElementById('lab-description');
  const reducedInput = document.getElementById('lab-reduced');
  const frameInput = document.getElementById('lab-frame');
  const frameNumber = document.getElementById('lab-frame-number');
  const clipInfo = document.getElementById('lab-clip-info');
  const retry = document.getElementById('lab-retry');
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const clips = new Map();
  const buttons = new Map();
  let selected = 'idle';
  let state = 'idle';
  let active = null;
  let ready = false;
  let disposed = false;
  let visible = true;
  let stopped = false;
  let explicitReplay = false;
  let tapStarted = -Infinity;
  let branchRequested = false;
  let loading = false;
  let transition = null;
  let loadAbort;
  let initialization = 0;
  // Branch timing is verified against native rendered poses in the lab.
  const handoffFrame = 110;

  reducedInput.checked = media.matches;
  const absoluteFrame = () => active ? active.player.firstFrame + active.player.currentFrame : 0;
  const shouldPause = () => stopped || document.hidden || !visible || (reducedInput.checked && !explicitReplay);

  function updateStatus() {
    if (!ready) return;
    status.textContent = stopped ? 'Stopped' : document.hidden || !visible ? 'Paused offscreen' :
      reducedInput.checked && !explicitReplay ? 'Reduced motion' : 'Lottie active';
  }

  function syncPlayback() {
    if (!active || !ready) return;
    if (shouldPause()) active.player.pause();
    else active.player.play();
    updateStatus();
  }

  function show(id, forceMotion = false) {
    if (!ready || disposed) return;
    transition?.cancel();
    transition = null;
    const outgoing = active;
    const blendBranch = state === 'one-tap' && id === 'almost-falling' && !reducedInput.checked;
    for (const clip of clips.values()) {
      clip.player.pause();
      clip.element.hidden = true;
    }
    state = id;
    const definition = definitions[id];
    active = clips.get(definition.clip);
    active.element.hidden = false;
    if (blendBranch && outgoing !== active) {
      outgoing.element.hidden = false;
      const incoming = active;
      transition = incoming.element.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 100, easing: 'ease-out' });
      const thisTransition = transition;
      thisTransition.finished.then(() => {
        if (transition !== thisTransition) return;
        outgoing.element.hidden = true;
        transition = null;
      }).catch(() => {});
    }
    fallback.hidden = true;
    stopped = false;
    explicitReplay = forceMotion;
    currentLabel.textContent = definition.label;
    description.textContent = definition.description;
    active.player.loop = Boolean(definition.loop && !forceMotion);
    active.player.resetSegments(true);
    if (reducedInput.checked && !forceMotion) {
      active.player.goToAndStop(definition.poster, true);
    } else {
      active.player.playSegments(definition.segment, true);
    }
    frameInput.max = String(active.data.op - 1);
    frameInput.value = String(Math.floor(absoluteFrame()));
    frameNumber.textContent = frameInput.value;
    clipInfo.textContent = definition.clip.replaceAll('-', ' ') + ' · 60 fps';
    syncPlayback();
  }

  function select(id, forceMotion = false) {
    selected = id;
    branchRequested = false;
    tapStarted = -Infinity;
    for (const [name, button] of buttons) button.setAttribute('aria-pressed', String(name === id));
    show(id, forceMotion);
  }

  function tap() {
    if (!ready || state === 'almost-falling') return;
    const now = performance.now();
    if (state === 'one-tap' && !stopped && now - tapStarted <= 700) {
      tapStarted = -Infinity;
      if (reducedInput.checked) return select('almost-falling');
      branchRequested = true;
      if (absoluteFrame() >= handoffFrame) show('almost-falling');
      return;
    }
    select('one-tap');
    tapStarted = now;
  }

  function onComplete(clip) {
    if (clip !== active || stopped || disposed) return;
    if (branchRequested && state === 'one-tap') {
      branchRequested = false;
      show('almost-falling');
    } else if (!definitions[state].loop || explicitReplay) {
      branchRequested = false;
      tapStarted = -Infinity;
      show('idle');
    }
  }

  function stop() {
    stopped = true;
    explicitReplay = false;
    branchRequested = false;
    tapStarted = -Infinity;
    active?.player.pause();
    updateStatus();
  }

  for (const [id, definition] of Object.entries(definitions)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.state = id;
    button.textContent = definition.label;
    button.setAttribute('aria-pressed', String(id === selected));
    button.disabled = true;
    button.addEventListener('click', () => select(id));
    buttons.set(id, button);
    document.getElementById('lab-states').append(button);
  }
  character.addEventListener('click', tap);
  document.getElementById('lab-replay').addEventListener('click', () => select(selected, reducedInput.checked));
  document.getElementById('lab-stop').addEventListener('click', stop);
  reducedInput.addEventListener('change', () => select(selected));
  function onPreferenceChange(event) {
    reducedInput.checked = event.matches;
    select(selected);
  }
  media.addEventListener('change', onPreferenceChange);
  document.addEventListener('visibilitychange', syncPlayback);
  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    syncPlayback();
  });
  observer.observe(character);

  frameInput.addEventListener('input', () => {
    if (!ready) return;
    stop();
    const definition = definitions[selected];
    if (active !== clips.get(definition.clip)) show(selected);
    stop();
    active.player.resetSegments(true);
    active.player.goToAndStop(Number(frameInput.value), true);
    frameNumber.textContent = frameInput.value;
    clipInfo.textContent = definition.clip.replaceAll('-', ' ') + ' · 60 fps · inspected still';
  });

  async function loadClip(id, signal) {
    const response = await fetch('/module-path-preview/assets/' + id + '.json', { signal });
    if (!response.ok) throw new Error('Could not load ' + id);
    const data = await response.json();
    if (disposed || signal.aborted) throw new Error('Loading cancelled');
    const element = document.createElement('span');
    element.className = 'supplied-player';
    element.hidden = true;
    players.append(element);
    const player = lottie.loadAnimation({ container: element, renderer: 'svg', autoplay: false, loop: false,
      animationData: data, rendererSettings: { preserveAspectRatio: 'xMidYMid meet', progressiveLoad: false } });
    const clip = { player, data, element };
    clips.set(id, clip);
    player.addEventListener('complete', () => onComplete(clip));
    player.addEventListener('enterFrame', () => {
      if (clip === active && state === 'one-tap' && branchRequested && absoluteFrame() >= handoffFrame) {
        branchRequested = false;
        show('almost-falling');
      }
    });
    await new Promise((resolve, reject) => {
      player.addEventListener('DOMLoaded', resolve);
      player.addEventListener('data_failed', () => reject(new Error('Invalid animation')));
      signal.addEventListener('abort', () => reject(new Error('Loading cancelled')), { once: true });
      if (player.isLoaded) resolve();
    });
  }

  async function initialize() {
    if (loading || disposed) return;
    loading = true;
    ready = false;
    const run = ++initialization;
    status.textContent = 'Loading animations';
    retry.hidden = true;
    loadAbort = new AbortController();
    const deadline = setTimeout(() => loadAbort.abort(), 15000);
    try {
      if (!window.lottie) throw new Error('Animation player unavailable');
      await Promise.all([...new Set(Object.values(definitions).map(d => d.clip))].map(id => loadClip(id, loadAbort.signal)));
      if (disposed || run !== initialization) return;
      ready = true;
      for (const button of buttons.values()) button.disabled = false;
      select(selected);
    } catch (error) {
      loadAbort.abort();
      for (const clip of clips.values()) clip.player.destroy();
      clips.clear();
      players.replaceChildren();
      active = null;
      fallback.hidden = false;
      status.textContent = 'Static artwork fallback';
      description.textContent = 'Animations could not load. Your original mascot is shown. Retry when ready.';
      retry.textContent = window.lottie ? 'Retry loading animations' : 'Reload preview';
      retry.hidden = false;
    } finally {
      clearTimeout(deadline);
      loading = false;
    }
  }
  retry.addEventListener('click', () => {
    if (!window.lottie) location.reload();
    else initialize();
  });
  // Read-only diagnostics for this isolated review surface.
  window.MoraMascotLab = Object.freeze({ snapshot: () => ({ ready, state, selected, stopped, branchRequested,
    clip: active ? definitions[state].clip : null, frame: Math.round(absoluteFrame()), visible,
    hidden: document.hidden, paused: active?.player.isPaused ?? true, reducedMotion: reducedInput.checked }) });
  window.addEventListener('pagehide', event => {
    if (event.persisted) { active?.player.pause(); return; }
    disposed = true;
    transition?.cancel();
    loadAbort?.abort();
    observer.disconnect();
    media.removeEventListener('change', onPreferenceChange);
    document.removeEventListener('visibilitychange', syncPlayback);
    for (const clip of clips.values()) clip.player.destroy();
    clips.clear();
  });
  window.addEventListener('pageshow', syncPlayback);
  initialize();
})();
