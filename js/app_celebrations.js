// Celebration & quiz workflow animation controller (lazy-loads celebrations.min.js)
(function () {
  'use strict';

  const BUNDLE_URL = '/vendor/react-question/celebrations.min.js?v=270';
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
    if (overlayEl && overlayEl.isConnected) return overlayEl;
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

  function hideAll() {
    ++overlayEpoch;
    clearAutoHide();
    if (overlayEl) {
      try { window.MoraCelebrations?.unmount?.(overlayEl); } catch (_) {}
      overlayEl.remove();
      overlayEl = null;
    }
    delete document.body.dataset.celebrationOpen;
  }

  function showLoadingOverlay(options = {}) {
    if (!interactiveBrowser() || reducedMotion()) return false;
    const epoch = ++overlayEpoch;
    clearAutoHide();
    const host = ensureOverlay();
    const onSkip = () => {
      if (epoch === overlayEpoch) hideAll();
    };
    const minDurationMs = Number(options.minDurationMs) > 0 ? Number(options.minDurationMs) : 1750;
    const props = {
      moduleBadge: options.moduleBadge || 'Mora Quiz',
      title: options.title || 'Preparing your questions…',
      subtitle: options.subtitle || 'Shuffling unit drills & Smart Practice priorities',
      ready: options.ready !== false,
      minDurationMs,
      onComplete: onSkip,
      onSkip
    };
    preload().then(api => {
      if (epoch !== overlayEpoch || !host.isConnected) return;
      api.mountLoading(host, props);
      autoHideTimer = setTimeout(() => {
        if (epoch === overlayEpoch) hideAll();
      }, minDurationMs + 1500);
    }).catch(() => {
      if (epoch === overlayEpoch) hideAll();
    });
    return true;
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
        hideAll();
        if (typeof props.onFinishToReview === 'function') props.onFinishToReview();
      },
      onBackToModule: props.onBackToModule
        ? () => {
            hideAll();
            props.onBackToModule();
          }
        : undefined,
      onReplayQuiz: props.onReplayQuiz
        ? () => {
            hideAll();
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
          hideAll();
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
    const onSwap = typeof options.onSwap === 'function' ? options.onSwap : null;
    const onDone = typeof options.onDone === 'function' ? options.onDone : null;
    if (!interactiveBrowser() || reducedMotion()) {
      onSwap?.();
      onDone?.();
      return false;
    }
    const epoch = ++overlayEpoch;
    const runId = ++paperLaunchRunId;
    clearAutoHide();
    const host = ensureOverlay();
    let swapped = false;
    let finished = false;
    let mounted = false;

    const safeSwap = () => {
      if (swapped) return;
      swapped = true;
      onSwap?.();
    };
    const safeDone = () => {
      if (finished) return;
      finished = true;
      safeSwap();
      if (epoch === overlayEpoch) hideAll();
      onDone?.();
    };

    const loadGuard = setTimeout(() => {
      if (!mounted && epoch === overlayEpoch) {
        safeDone();
      }
    }, 950);

    preload().then(api => {
      clearTimeout(loadGuard);
      if (epoch !== overlayEpoch || !host.isConnected || finished) return;
      if (typeof api.mountPaperLaunch !== 'function') {
        safeDone();
        return;
      }
      mounted = true;
      api.mountPaperLaunch(host, {
        mode: options.mode === 'practice' ? 'practice' : 'exam',
        runId,
        moduleName: options.moduleName || 'Mora Quiz',
        moduleCode: options.moduleCode || '',
        paperLabel: options.paperLabel || '',
        questionCount: typeof options.questionCount === 'number' ? options.questionCount : undefined,
        accentColor: options.accentColor || '#3B5BFF',
        surfaceColor: options.surfaceColor || '#EEF2FF',
        onMidpointSwap: safeSwap,
        onComplete: safeDone
      });
      autoHideTimer = setTimeout(() => {
        if (epoch === overlayEpoch) safeDone();
      }, options.mode === 'practice' ? 3200 : 6200);
    }).catch(() => {
      clearTimeout(loadGuard);
      if (epoch === overlayEpoch) safeDone();
    });
    return true;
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
