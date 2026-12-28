(function() {
  const INSTALL_DISMISSED_KEY = 'mora_quiz_install_dismissed_at';
  const INSTALL_REMIND_KEY = 'mora_quiz_install_remind_at';
  const COMPLETED_COUNT_KEY = 'mora_quiz_completed_count';

  let deferredInstallPrompt = null;
  let waitingWorker = null;
  let refreshingForUpdate = false;
  let updateBannerDelayTimer = null;

  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }

  function isIosLike() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function isActiveQuiz() {
    try {
      return typeof state !== 'undefined' && (state.screen === 'quiz' || state.screen === 'examQuiz' || state.screen === 'quizLoading');
    } catch(e) {
      return false;
    }
  }

  function updateBlocked() {
    return isActiveQuiz() || (typeof state !== 'undefined' &&
      ['pending','failed'].includes(state.v2SaveStatus));
  }

  function show(el, display = 'flex') {
    if (el) el.style.display = display;
  }

  function hide(el) {
    if (el) el.style.display = 'none';
  }

  function setInstallButtonVisible(visible) {
    const btn = document.getElementById('pwaInstallNavBtn');
    if (!btn) return;
    if ((visible || isIosLike()) && !isStandalone()) show(btn, 'inline-flex');
    else hide(btn);
  }

  function updateOfflineBanner() {
    const banner = document.getElementById('offlineBanner');
    if (!banner) return;
    if (navigator.onLine) hide(banner);
    else show(banner);
  }

  let syncRetryTimer = null;
  let syncRetryDelay = 5000;
  let pendingNoticeShown = false;
  let syncFlight;
  function syncPending() {
    if (!syncFlight) syncFlight = runPendingSync().finally(() => { syncFlight = null; });
    return syncFlight;
  }
  async function runPendingSync() {
    if (!window.MoraProgressOutbox) return;
    clearTimeout(syncRetryTimer);
    try {
      await MoraProgressOutbox.preserveLegacy();
      const done = await MoraProgressOutbox.flush();
      if (done) { syncRetryDelay = 5000; pendingNoticeShown = false; }
    } catch (error) {
      console.warn('Offline progress retained for retry:', error.message);
      if (!pendingNoticeShown && typeof showAuthToast === 'function') {
        showAuthToast('Cloud sync is pending. Do not clear browser data; retry when storage and connection are available.', 'warning');
        pendingNoticeShown = true;
      }
    } finally {
      const owner = typeof getUserId === 'function' && getUserId();
      if (owner && navigator.onLine) {
        const pending = await MoraProgressOutbox.pending(owner).catch(() => []);
        const localRegradeBlocked = window.location?.protocol === 'http:' &&
          (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') &&
          typeof SUPABASE_URL === 'string' && /^https:\/\//.test(SUPABASE_URL) &&
          !/[?&]remoteContent=1(?:&|$)/.test(window.location.search || '');
        const retryable = localRegradeBlocked ? pending.filter(op => op.type !== 'regrade_attempt') : pending;
        if (retryable.length) {
          syncRetryTimer = setTimeout(syncPending, syncRetryDelay);
          syncRetryDelay = Math.min(syncRetryDelay * 2, 60000);
        }
      }
    }
  }

  function wrapSupabaseSaves() {
    window.MoraProgressOutbox?.configure(dbSendProgressOperation, getUserId);
  }
  window.addEventListener('mora-auth-ready', syncPending);
  window.addEventListener('mora-progress-queued', syncPending);
  window.addEventListener('mora-quiz-completed', noteCompletedQuizForInstallPrompt);

  function noteCompletedQuizForInstallPrompt() {
    const count = (parseInt(localStorage.getItem(COMPLETED_COUNT_KEY) || '0', 10) || 0) + 1;
    localStorage.setItem(COMPLETED_COUNT_KEY, String(count));
    if (isStandalone() || !deferredInstallPrompt || isActiveQuiz()) return;

    const remindAt = parseInt(localStorage.getItem(INSTALL_REMIND_KEY) || '0', 10) || 0;
    const dismissedAt = parseInt(localStorage.getItem(INSTALL_DISMISSED_KEY) || '0', 10) || 0;
    if (count === 1 || count >= remindAt || count >= dismissedAt + 15) {
      setTimeout(showInstallPromptCard, 600);
    }
  }

  function showInstallPromptCard() {
    if (!deferredInstallPrompt || isStandalone() || isActiveQuiz() || document.getElementById('pwaInstallPrompt')) return;
    const count = parseInt(localStorage.getItem(COMPLETED_COUNT_KEY) || '0', 10) || 0;
    document.getElementById('moraStatusDock')?.insertAdjacentHTML('beforeend', `
      <div id="pwaInstallPrompt" class="mora-pill" data-tone="install">
        <span class="mora-status-icon" aria-hidden="true"></span>
        <strong role="status">Install Mora for faster offline study</strong>
        <div class="mora-pill-actions">
          <button type="button" data-primary onclick="pwaPromptInstall()">Install</button>
          <button type="button" onclick="pwaRemindInstallLater(${count})">Later</button>
          <button type="button" aria-label="Dismiss install message" onclick="pwaDismissInstallPrompt(15)">×</button>
        </div>
      </div>
    `);
  }

  window.pwaPromptInstall = async function() {
    const prompt = deferredInstallPrompt;
    document.getElementById('pwaInstallPrompt')?.remove();
    if (!prompt) {
      if (typeof showAuthToast === 'function') showAuthToast(isIosLike() ? 'Use Share, then Add to Home Screen' : 'Use your browser menu to install Mora Quiz', 'info');
      return;
    }
    prompt.prompt();
    await prompt.userChoice.catch(() => null);
    deferredInstallPrompt = null;
    setInstallButtonVisible(false);
  };

  window.pwaRemindInstallLater = function(currentCount) {
    localStorage.setItem(INSTALL_REMIND_KEY, String((currentCount || 0) + 5));
    document.getElementById('pwaInstallPrompt')?.remove();
  };

  window.pwaDismissInstallPrompt = function(offset = 15) {
    const count = parseInt(localStorage.getItem(COMPLETED_COUNT_KEY) || '0', 10) || 0;
    localStorage.setItem(INSTALL_DISMISSED_KEY, String(count + offset));
    document.getElementById('pwaInstallPrompt')?.remove();
    if (typeof showAuthToast === 'function') showAuthToast('You can install later from the nav button', 'info');
  };

  function syncUpdateBannerVisibility() {
    const banner = document.getElementById('updateBanner');
    if (!banner) return;
    if (!waitingWorker || updateBlocked()) {
      hide(banner);
      return;
    }
    show(banner);
  }
  window.pwaSyncUpdateBanner = syncUpdateBannerVisibility;

  function showUpdateBanner(worker) {
    waitingWorker = worker;
    if (updateBlocked()) {
      hide(document.getElementById('updateBanner'));
      if (updateBannerDelayTimer) return;
      updateBannerDelayTimer = setInterval(() => {
        if (!updateBlocked()) {
          clearInterval(updateBannerDelayTimer);
          updateBannerDelayTimer = null;
          showUpdateBanner(waitingWorker || worker);
        }
      }, 4000);
      return;
    }
    if (updateBannerDelayTimer) {
      clearInterval(updateBannerDelayTimer);
      updateBannerDelayTimer = null;
    }
    show(document.getElementById('updateBanner'));
  }

  function finishUpdate() {
    if (!refreshingForUpdate) return;
    refreshingForUpdate = false;
    if (!updateBlocked()) { window.location.reload(); return; }
    const banner = document.getElementById('updateBanner');
    if (banner) {
      delete banner.dataset.tone;
      const label = banner.querySelector('strong');
      if (label) label.textContent = 'Update available';
      const button = banner.querySelector('button');
      if (button) button.disabled = false;
    }
    syncUpdateBannerVisibility();
  }

  window.pwaApplyUpdate = async function() {
    if (updateBlocked() || refreshingForUpdate) return;
    let target = waitingWorker;
    if (!target && 'serviceWorker' in navigator && typeof navigator.serviceWorker.getRegistration === 'function') {
      try {
        const reg = await navigator.serviceWorker.getRegistration();
        target = reg?.waiting || null;
        if (target) waitingWorker = target;
      } catch (_) {}
    }
    if (updateBlocked() || refreshingForUpdate) return;
    refreshingForUpdate = true;
    const banner = document.getElementById('updateBanner');
    if (banner) {
      banner.dataset.tone = 'loading';
      const strong = banner.querySelector('strong');
      if (strong) strong.textContent = 'Updating Mora…';
      const btn = banner.querySelector('button');
      if (btn) btn.disabled = true;
    }
    if (target) {
      try {
        target.postMessage({ type: 'SKIP_WAITING' });
      } catch (_) {
        window.location.reload();
        return;
      }
      setTimeout(() => {
        finishUpdate();
      }, 2500);
    } else {
      window.location.reload();
    }
  };

  async function registerServiceWorker() {
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return;
    if (!('serviceWorker' in navigator)) return;
    const registration = await navigator.serviceWorker.register('/service-worker.js');
    if (registration.waiting && navigator.serviceWorker.controller) {
      showUpdateBanner(registration.waiting);
    }
    registration.addEventListener('updatefound', () => {
      const worker = registration.installing;
      if (!worker) return;
      worker.addEventListener('statechange', () => {
        if (worker.state === 'installed' && navigator.serviceWorker.controller) {
          showUpdateBanner(worker);
        }
      });
    });
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      finishUpdate();
    });
  }

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    setInstallButtonVisible(true);
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    setInstallButtonVisible(false);
    document.getElementById('pwaInstallPrompt')?.remove();
  });

  window.addEventListener('online', () => {
    const recovering = document.getElementById('offlineBanner')?.style.display === 'flex';
    updateOfflineBanner();
    syncPending();
    if (recovering && typeof showAuthToast === 'function') showAuthToast('Back online', 'info');
  });
  window.addEventListener('offline', updateOfflineBanner);

  function bootPwaRuntime() {
    updateOfflineBanner();
    setInstallButtonVisible(Boolean(deferredInstallPrompt));
    wrapSupabaseSaves();
    syncPending();
    installKeyboardShortcuts();
    registerServiceWorker().catch(console.warn);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootPwaRuntime, { once: true });
  } else {
    bootPwaRuntime();
  }

  function isTypingTarget(target) {
    if (!target) return false;
    const tag = target.tagName ? target.tagName.toLowerCase() : '';
    return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable;
  }

  function handleBackShortcut(event) {
    const btn = document.querySelector('#nav-back .btn-home');
    if (!btn) return;
    event.preventDefault();
    btn.click();
  }

  function showShortcutHelp() {
    document.getElementById('shortcutHelp')?.remove();
    document.body.insertAdjacentHTML('beforeend', `
      <div id="shortcutHelp" class="shortcut-help-overlay" onclick="if(event.target===this)this.remove()">
        <div class="shortcut-help-card" role="dialog" aria-modal="true" aria-labelledby="shortcutHelpTitle">
          <button class="shortcut-help-close" onclick="document.getElementById('shortcutHelp')?.remove()">×</button>
          <h2 id="shortcutHelpTitle">Keyboard shortcuts</h2>
          <div class="shortcut-help-grid">
            <span>1-5</span><p>Choose an answer</p>
            <span>Enter</span><p>Confirm answer or go next</p>
            <span>P</span><p>Pause or resume timer</p>
            <span>Backspace</span><p>Back</p>
            <span>Alt + J</span><p>Open Januda Ayya</p>
            <span>Alt + M</span><p>Focus Januda’s help menu</p>
            <span>Alt + H</span><p>Home</p>
            <span>Alt + L</span><p>Leaderboards</p>
            <span>Alt + I</span><p>Install app</p>
          </div>
        </div>
      </div>
    `);
  }

  function installKeyboardShortcuts() {
    if (window.__moraQuizShortcutsInstalled) return;
    window.__moraQuizShortcutsInstalled = true;

    document.addEventListener('keydown', event => {
      if (isTypingTarget(event.target)) return;
      if (event.defaultPrevented || document.getElementById('imgViewer')?.classList?.contains('is-open')) return;
      if (['profileTutorialOverlay','examSubmitDlg','practiceSubmitSkippedPrompt','routeLeaveQuizPrompt','appTutorialOverlay','janudaIntroModal']
        .some(id=>document.getElementById(id))) return;

      const key = event.key;
      const screen = (typeof state !== 'undefined') ? state.screen : '';

      if (key === '?' && !event.altKey && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        showShortcutHelp();
        return;
      }

      if (key === 'Backspace') {
        handleBackShortcut(event);
        return;
      }

      if (event.altKey && !event.ctrlKey && !event.metaKey) {
        const k = key.toLowerCase();
        if (k === 'j' && typeof openJanudaChat === 'function') {
          event.preventDefault();
          openJanudaChat();
        } else if (k === 'm' && document.getElementById('chatWindow')?.classList.contains('open')) {
          const helpMenu = document.querySelector('#chatIntent:not(:disabled)');
          if (helpMenu) {
            event.preventDefault();
            helpMenu.focus();
          }
        } else if (k === 'h' && typeof goHome === 'function') {
          event.preventDefault();
          goHome();
        } else if (k === 'l' && typeof renderApp === 'function' && typeof state !== 'undefined') {
          event.preventDefault();
          if (screen === 'quizLoading') return;
          if (typeof navigateDesktopPage === 'function') navigateDesktopPage('leaderboards');
          else if (!isActiveQuiz()) { state.screen = 'leaderboards'; renderApp(); }
        } else if (k === 'i') {
          event.preventDefault();
          window.pwaPromptInstall();
        }
        return;
      }

      if (screen !== 'quiz' || typeof state === 'undefined') return;

      if (key.toLowerCase() === 'p' && typeof togglePauseTimer === 'function') {
        event.preventDefault();
        togglePauseTimer();
        return;
      }

    });
  }
})();
