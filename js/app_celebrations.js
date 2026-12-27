// Celebration & quiz workflow animation controller (lazy-loads celebrations.min.js)
(function () {
  'use strict';

  const BUNDLE_URL = '/vendor/react-question/celebrations.min.js?v=312';
  let loadPromise = null;
  let overlayEl = null;
  let overlayEpoch = 0;
  let autoHideTimer = null;

  function reducedMotion() {
    return typeof window !== 'undefined'
      && typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function interactiveBrowser() {
    return typeof window !== 'undefined'
      && typeof document !== 'undefined'
      && typeof requestAnimationFrame === 'function';
  }

  function preload() {
    if (window.MoraCelebrations?.mountPostQuizFlow) {
      return Promise.resolve(window.MoraCelebrations);
    }
    if (loadPromise) return loadPromise;
    loadPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = BUNDLE_URL;
      script.async = true;
      script.onload = () => {
        if (window.MoraCelebrations?.mountPostQuizFlow) resolve(window.MoraCelebrations);
        else {
          loadPromise = null;
          reject(new Error('MoraCelebrations bundle did not initialize.'));
        }
      };
      script.onerror = () => {
        loadPromise = null;
        reject(new Error('Failed to load MoraCelebrations bundle.'));
      };
      document.head.appendChild(script);
    });
    return loadPromise;
  }

  function clearAutoHide() {
    if (autoHideTimer) {
      clearTimeout(autoHideTimer);
      autoHideTimer = null;
    }
  }

  function ensureOverlay() {
    if (overlayEl && overlayEl.isConnected) {
      overlayEl.classList.remove('is-exiting');
      return overlayEl;
    }
    const el = document.createElement('div');
    el.id = 'moraCelebrationOverlay';
    el.className = 'mora-celebration-overlay';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Mora study celebration');
    document.body.appendChild(el);
    overlayEl = el;
    document.body.dataset.celebrationOpen = 'true';
    return el;
  }

  function hideAll(opts = {}) {
    ++overlayEpoch;
    clearAutoHide();
    const el = overlayEl;
    overlayEl = null;
    delete document.body.dataset.celebrationOpen;
    if (!el) {
      if (typeof state !== 'undefined') state.clockReady?.();
      return;
    }
    const smoothFade = Boolean(opts && opts.fade && interactiveBrowser() && !reducedMotion());
    if (smoothFade && el.isConnected) {
      el.classList.add('is-exiting');
      if (typeof state !== 'undefined') state.clockReady?.();
      let cleaned = false;
      const cleanup = () => {
        if (cleaned) return;
        cleaned = true;
        try { window.MoraCelebrations?.unmount?.(el); } catch (_) {}
        el.remove();
        if (typeof state !== 'undefined') state.clockReady?.();
      };
      el.addEventListener('transitionend', cleanup, { once: true });
      setTimeout(cleanup, 260);
      return;
    }
    try { window.MoraCelebrations?.unmount?.(el); } catch (_) {}
    el.remove();
    if (typeof state !== 'undefined') state.clockReady?.();
  }

  function showLoadingOverlay(options = {}) {
    if (!interactiveBrowser() || reducedMotion()) return null;
    const epoch = ++overlayEpoch;
    clearAutoHide();
    const host = ensureOverlay();
    let mounted = false;
    let loadedApi = null;
    let finished = false;
    const minDurationMs = Number(options.minDurationMs) > 0 ? Number(options.minDurationMs) : 1750;

    const safeDone = () => {
      if (finished || epoch !== overlayEpoch) return;
      finished = true;
      clearAutoHide();
      if (epoch === overlayEpoch) hideAll({ fade: true });
      if (typeof options.onComplete === 'function') options.onComplete();
    };

    const armReadySafetyTimer = () => {
      if (finished || epoch !== overlayEpoch || !currentProps.ready) return;
      clearAutoHide();
      autoHideTimer = setTimeout(() => {
        if (epoch === overlayEpoch) safeDone();
      }, minDurationMs + 2500);
    };

    const currentProps = {
      moduleBadge: options.moduleBadge || 'Mora Quiz',
      title: options.title || 'Preparing your questions…',
      subtitle: options.subtitle || 'Shuffling unit drills & Smart Practice priorities',
      ready: options.ready !== false,
      minDurationMs,
      onComplete: safeDone,
      onSkip: options.ready !== false ? safeDone : undefined
    };

    const renderCurrent = () => {
      if (!loadedApi || epoch !== overlayEpoch || !host.isConnected || finished) return;
      loadedApi.mountLoading(host, { ...currentProps });
    };

    if (currentProps.ready) armReadySafetyTimer();
    preload().then(api => {
      if (epoch !== overlayEpoch || !host.isConnected || finished) return;
      loadedApi = api;
      mounted = true;
      renderCurrent();
    }).catch(() => {
      if (epoch === overlayEpoch) safeDone();
    });

    return {
      update(patch = {}) {
        if (finished || epoch !== overlayEpoch) return;
        if (typeof patch.moduleBadge === 'string') currentProps.moduleBadge = patch.moduleBadge;
        if (typeof patch.title === 'string') currentProps.title = patch.title;
        if (typeof patch.subtitle === 'string') currentProps.subtitle = patch.subtitle;
        if (mounted) renderCurrent();
      },
      setReady(patch = {}) {
        if (finished || epoch !== overlayEpoch) return;
        if (typeof patch.moduleBadge === 'string') currentProps.moduleBadge = patch.moduleBadge;
        if (typeof patch.title === 'string') currentProps.title = patch.title;
        if (typeof patch.subtitle === 'string') currentProps.subtitle = patch.subtitle;
        currentProps.ready = true;
        currentProps.onSkip = safeDone;
        if (mounted) renderCurrent();
        armReadySafetyTimer();
      },
      cancel() {
        if (finished || epoch !== overlayEpoch) return;
        finished = true;
        clearAutoHide();
        if (epoch === overlayEpoch) hideAll();
      }
    };
  }

  function mountLoadingInto(container, options = {}) {
    if (!container) return false;
    const props = {
      moduleBadge: options.moduleBadge || 'Mora Quiz',
      title: options.title || 'Preparing your questions…',
      subtitle: options.subtitle || 'Shuffling unit drills & Smart Practice priorities',
      ready: false,
      minDurationMs: 1750
    };
    if (window.MoraCelebrations?.mountLoading) {
      try { window.MoraStudyUI?.unmount?.(container); } catch (_) {}
      let host = container.querySelector('.mora-quiz-loading-host');
      if (!host) {
        host = document.createElement('div');
        host.className = 'mora-quiz-loading-host';
        container.replaceChildren(host);
      }
      window.MoraCelebrations.mountLoading(host, props);
      return true;
    }
    preload().then(api => {
      if (!container.isConnected) return;
      if (typeof state !== 'undefined' && state.screen !== 'quizLoading') return;
      try { window.MoraStudyUI?.unmount?.(container); } catch (_) {}
      const host = document.createElement('div');
      host.className = 'mora-quiz-loading-host';
      container.replaceChildren(host);
      api.mountLoading(host, props);
    }).catch(() => {});
    return false;
  }

  function showPostQuizCelebration(props) {
    if (!interactiveBrowser() || !props) return false;
    const epoch = ++overlayEpoch;
    clearAutoHide();
    const host = ensureOverlay();
    const wrapped = {
      ...props,
      onFinishToReview: () => {
        hideAll({ fade: true });
        if (typeof props.onFinishToReview === 'function') props.onFinishToReview();
      },
      onBackToModule: props.onBackToModule
        ? () => {
            hideAll({ fade: true });
            props.onBackToModule();
          }
        : undefined,
      onReplayQuiz: props.onReplayQuiz
        ? () => {
            hideAll({ fade: true });
            props.onReplayQuiz();
          }
        : undefined
    };
    preload().then(api => {
      if (epoch !== overlayEpoch || !host.isConnected) return;
      api.mountPostQuizFlow(host, wrapped);
    }).catch(() => {
      if (epoch === overlayEpoch) hideAll();
    });
    return true;
  }

  function showBadgeReveal(props) {
    if (!interactiveBrowser() || !props?.badge) return false;
    const epoch = ++overlayEpoch;
    clearAutoHide();
    const host = ensureOverlay();
    preload().then(api => {
      if (epoch !== overlayEpoch || !host.isConnected) return;
      api.mountBadgeReveal(host, {
        ...props,
        onClose: () => {
          hideAll({ fade: true });
          if (typeof props.onClose === 'function') props.onClose();
        }
      });
    }).catch(() => {
      if (epoch === overlayEpoch) hideAll();
    });
    return true;
  }

  function popXpBurst(xp = 15) {
    if (!interactiveBrowser() || reducedMotion()) return;
    const anchor =
      document.querySelector('#desktopSessionNav') ||
      document.querySelector('.mora-player-topbar') ||
      document.querySelector('#app');
    if (!anchor) return;
    const pill = document.createElement('span');
    pill.className = 'mora-xp-pop';
    pill.setAttribute('aria-hidden', 'true');
    pill.textContent = `+${xp} XP ✓`;
    document.body.appendChild(pill);
    setTimeout(() => pill.remove(), 1100);
  }

  let paperLaunchRunId = 0;

  function showPaperLaunchTransition(options = {}) {
    let latestOnSwap = typeof options.onSwap === 'function' ? options.onSwap : null;
    let latestOnDone = typeof options.onDone === 'function' ? options.onDone : null;
    if (!interactiveBrowser() || reducedMotion()) {
      latestOnSwap?.();
      latestOnDone?.();
      return null;
    }
    const epoch = ++overlayEpoch;
    const runId = ++paperLaunchRunId;
    clearAutoHide();
    const host = ensureOverlay();
    let midpointPassed = false;
    let swapped = false;
    let finished = false;
    let mounted = false;
    let loadedApi = null;

    const safeSwap = () => {
      if (epoch !== overlayEpoch) return;
      midpointPassed = true;
      if (swapped || !latestOnSwap) return;
      swapped = true;
      latestOnSwap();
    };
    const safeDone = () => {
      if (finished || epoch !== overlayEpoch) return;
      finished = true;
      clearAutoHide();
      safeSwap();
      if (epoch === overlayEpoch) hideAll();
      latestOnDone?.();
    };

    const armReadySafetyTimer = () => {
      if (finished || epoch !== overlayEpoch) return;
      clearAutoHide();
      autoHideTimer = setTimeout(() => {
        if (epoch === overlayEpoch) safeDone();
      }, currentProps.mode === 'practice' ? 4500 : 7500);
    };

    const currentProps = {
      mode: options.mode === 'practice' ? 'practice' : 'exam',
      runId,
      moduleName: options.moduleName || 'Mora Quiz',
      moduleCode: options.moduleCode || '',
      paperLabel: options.paperLabel || '',
      questionCount: typeof options.questionCount === 'number' ? options.questionCount : undefined,
      accentColor: options.accentColor || '#3B5BFF',
      surfaceColor: options.surfaceColor || '#EEF2FF',
      isReady: options.isReady !== undefined ? Boolean(options.isReady) : true,
      progress: typeof options.progress === 'number' ? options.progress : undefined,
      statusText: typeof options.statusText === 'string' ? options.statusText : undefined,
      allowSkip: options.allowSkip !== undefined ? Boolean(options.allowSkip) : (options.isReady !== false),
      onMidpointSwap: safeSwap,
      onComplete: safeDone
    };

    const renderCurrent = () => {
      if (!loadedApi || epoch !== overlayEpoch || !host.isConnected || finished) return;
      loadedApi.mountPaperLaunch(host, { ...currentProps });
    };

    if (currentProps.isReady) armReadySafetyTimer();
    preload().then(api => {
      if (epoch !== overlayEpoch || !host.isConnected || finished) return;
      if (typeof api.mountPaperLaunch !== 'function') {
        safeDone();
        return;
      }
      loadedApi = api;
      mounted = true;
      renderCurrent();
    }).catch(() => {
      if (epoch === overlayEpoch) safeDone();
    });

    return {
      get finished() { return finished; },
      update(patch = {}) {
        if (finished || epoch !== overlayEpoch) return;
        if (typeof patch.paperLabel === 'string') currentProps.paperLabel = patch.paperLabel;
        if (typeof patch.questionCount === 'number') currentProps.questionCount = patch.questionCount;
        if (typeof patch.statusText === 'string') currentProps.statusText = patch.statusText;
        if (typeof patch.progress === 'number') currentProps.progress = patch.progress;
        if (typeof patch.allowSkip === 'boolean') currentProps.allowSkip = patch.allowSkip;
        if (mounted) renderCurrent();
      },
      setReady(patch = {}) {
        if (finished || epoch !== overlayEpoch) return;
        if (typeof patch.onSwap === 'function') {
          latestOnSwap = patch.onSwap;
          if (midpointPassed && !swapped) {
            swapped = true;
            latestOnSwap();
          }
        }
        if (typeof patch.onDone === 'function') latestOnDone = patch.onDone;
        if (typeof patch.paperLabel === 'string') currentProps.paperLabel = patch.paperLabel;
        if (typeof patch.questionCount === 'number') currentProps.questionCount = patch.questionCount;
        if (typeof patch.statusText === 'string') currentProps.statusText = patch.statusText;
        currentProps.isReady = true;
        currentProps.allowSkip = patch.allowSkip !== undefined ? Boolean(patch.allowSkip) : true;
        if (mounted) renderCurrent();
        armReadySafetyTimer();
      },
      cancel() {
        if (finished || epoch !== overlayEpoch) return;
        finished = true;
        clearAutoHide();
        if (epoch === overlayEpoch) hideAll();
      }
    };
  }

  window.MoraCelebrationController = Object.freeze({
    preload,
    showLoadingOverlay,
    mountLoadingInto,
    showPostQuizCelebration,
    showBadgeReveal,
    showPaperLaunchTransition,
    popXpBurst,
    hideAll
  });
})();
