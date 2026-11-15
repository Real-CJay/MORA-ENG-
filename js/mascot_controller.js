/* Preview-only playback coordinator. Classic script; no timers or app state. */
'use strict';

window.MoraMascotController = {
  create({ play, notify, clock = () => performance.now(), random = Math.random }) {
    let serial = 0;
    let phase = 'idle';
    let pending = null;
    let thought = null;
    let requestId = 0;
    let answered = false;
    let taps = 0;
    let lastTap = -Infinity;
    let tapVariant = null;
    let previousTap = null;
    let stopped = false;
    let reduced = false;
    let currentRun = null;

    function snapshot() {
      return { phase, pending: pending?.kind || null, taps, tapVariant,
        requestId, activeRequestId: thought?.id ?? null, answered, stopped, reduced };
    }

    function run(name, segment, complete) {
      phase = name;
      currentRun = { name, segment, complete };
      const generation = ++serial;
      stopped = false;
      notify(snapshot(), segment);
      play(segment, () => {
        if (serial === generation && !stopped) complete();
      });
    }

    function idle() {
      thought = null;
      taps = 0;
      lastTap = -Infinity;
      run('idle', 'idle', () => pending ? consume() : idle());
    }

    function finish() {
      if (pending) consume();
      else idle();
    }

    function thoughtExit(success) {
      const prefix = 'thinking-' + thought.variant;
      run(success ? 'answer-found' : 'thinking-exit', prefix + (success ? '-resolve' : '-cancel'), finish);
    }

    function thinkingLoop() {
      const prefix = 'thinking-' + thought.variant;
      run('thinking-loop', prefix + '-loop', () => {
        if (pending || thought.id !== requestId) thoughtExit(false);
        else if (answered) thoughtExit(true);
        else thinkingLoop();
      });
    }

    function wake() {
      run('waking', 'wake', finish);
    }

    function sleepLoop() {
      run('sleep-loop', 'sleep-loop', () => pending ? wake() : sleepLoop());
    }

    function fall() {
      run('falling', 'fall-entry', () => run('falling', 'fall-recover', finish));
    }

    function almost() {
      run('almost-falling', 'almost-entry', () => {
        if (pending?.kind === 'fall') {
          pending = null;
          run('falling', 'fall-recover', finish);
        } else {
          run('recovering', 'almost-recover', finish);
        }
      });
    }

    function tapReaction(variant) {
      const prefix = variant === 'cute' ? 'cute' : 'one-tap';
      run('one-tap', prefix + '-entry', () => {
        if (pending) consume();
        else run('one-tap', prefix + '-tail', finish);
      });
    }

    function consume() {
      const intent = pending;
      pending = null;
      if (!intent || intent.kind === 'idle') return idle();
      if (intent.kind === 'tap') return tapReaction(intent.variant);
      if (intent.kind === 'almost') return almost();
      if (intent.kind === 'fall') return fall();
      if (intent.kind === 'sleep') {
        return run('falling-asleep', 'sleep-entry', () => pending ? wake() : sleepLoop());
      }
      if (intent.kind === 'thinking') {
        thought = intent;
        const prefix = 'thinking-' + intent.variant;
        if (answered && intent.id === requestId) return run('answer-found', prefix + '-found', finish);
        return run('thinking-entry', prefix + '-entry', thinkingLoop);
      }
      run(intent.kind, intent.kind, finish);
    }

    function request(kind, variant) {
      ++requestId;
      answered = false;
      taps = 0;
      lastTap = -Infinity;
      pending = kind === 'thinking' ? { kind, variant: variant || '120', id: requestId } : { kind };
      if (pending && (phase === 'inspection' || stopped || reduced)) consume();
      else notify(snapshot());
      return requestId;
    }

    function tap() {
      if (phase === 'falling-asleep' || phase === 'sleep-loop') {
        if (pending?.kind !== 'idle') request('idle');
        return;
      }
      if (phase === 'waking') return;
      if (phase === 'falling' || pending?.kind === 'fall' || phase.startsWith('thinking') || phase === 'answer-found') return;
      const now = clock();
      const fresh = now - lastTap > 700;
      if (fresh) {
        taps = 0;
        tapVariant = previousTap ? (previousTap === 'cute' ? 'original' : 'cute') : (random() < .5 ? 'original' : 'cute');
        previousTap = tapVariant;
      }
      lastTap = now;
      ++taps;
      if (taps >= 6) pending = { kind: 'fall' };
      else if (taps >= 3 && phase !== 'almost-falling' && phase !== 'recovering') pending = { kind: 'almost' };
      else if (fresh) pending = { kind: 'tap', variant: tapVariant };
      if (pending && (phase === 'inspection' || stopped || reduced)) consume();
      else notify(snapshot());
    }

    function answerReady(id = requestId) {
      const awaiting = pending?.kind === 'thinking' || (thought?.id === id && phase.startsWith('thinking'));
      if (id !== requestId || !awaiting || answered) return false;
      answered = true;
      if (reduced && thought?.id === id) thoughtExit(true);
      notify(snapshot());
      return true;
    }

    function cancelThinking(id = requestId) {
      if (id !== requestId || !(pending?.kind === 'thinking' || phase.startsWith('thinking'))) return false;
      request('idle');
      return true;
    }

    function stop() {
      ++serial;
      stopped = true;
      pending = null;
      answered = false;
      ++requestId;
      taps = 0;
      lastTap = -Infinity;
      notify(snapshot());
    }

    function inspect() {
      stop();
      phase = 'inspection';
      notify(snapshot());
    }

    function setReduced(value) {
      reduced = value;
      if (reduced && pending) consume();
    }

    function replay() {
      if (currentRun) run(currentRun.name, currentRun.segment, currentRun.complete);
    }

    return { snapshot, start: idle, request, tap, answerReady, cancelThinking, stop, inspect, setReduced, replay };
  }
};
