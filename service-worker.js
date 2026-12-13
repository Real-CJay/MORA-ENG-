const CACHE_PREFIX = 'mora-quiz';
const CACHE_VERSION = 'mora-quiz-v274';
const APP_SHELL_CACHE = `${CACHE_VERSION}-shell`;
const RUNTIME_CACHE   = `${CACHE_VERSION}-runtime`;
// Subject data cache is not versioned; it survives app updates so downloaded
// modules remain available offline even after the user gets a new app version.
const SUBJECTS_CACHE  = `${CACHE_PREFIX}-subjects`;
// This mirrors the cache-busting query currently used by index.html.
const PRECACHE_ASSET_VERSION = '266';
// Integrity applies during installation as well as document script loading.
const VENDOR_INTEGRITY = {
  '/vendor/supabase-js@2.115.0/dist/umd/supabase.js':'sha384-CLZeq1dk8+Uzrs7TVvBUdlFoV5F0DMqgRoeHa8g5wJcuPe5SkVfEvdxB0ZuzlnBQ',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js':'sha384-/1qUCSGwTur9vjf/z9lmu/eCUYbpOTgSjmpbMQZ1/CtX2v/WcAIKqRv+U1DUCG6e',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js':'sha384-SnzOobpRMLXZ52iJvZm/C0fYw0OQemTXzTjIsdsfMcrCtCEe9qgzxTd3RSklO5x2'
};
function verifiedVendorRequest(item){
  const url=typeof item==='string'?item:item.url;
  const path = url.startsWith('/') ? url : new URL(url).pathname;
  const integrity = VENDOR_INTEGRITY[url] || VENDOR_INTEGRITY[path];
  return integrity?new Request(item,{integrity,mode:'cors',credentials:'omit'}):item;
}

const versionedAppAsset = path => `${path}?v=${PRECACHE_ASSET_VERSION}`;

const REQUIRED_APP_SHELL = [
  '/vendor/supabase-js@2.115.0/dist/umd/supabase.js',
  '/',
  '/index.html',
  versionedAppAsset('/manifest.json'),
  versionedAppAsset('/quiz_style.css'),
  versionedAppAsset('/desktop_shell.css'),
  '/vendor/inter/InterVariable.woff2',
  '/assets/mora-design/v1/mora-crest.webp',
  '/assets/mora-design/v1/avatar-januda.svg',
  '/assets/mora-design/v1/mathematics.webp',
  '/assets/mora-design/v1/computer-science.webp',
  '/assets/mora-design/v1/fluid-mechanics.webp',
  '/assets/mora-design/v1/electrical.webp',
  '/assets/mora-design/v1/material-science.webp',
  '/assets/mora-design/v1/mechanics.webp',
  '/assets/mora-design/v1/sign-in.webp',
  '/assets/mora-design/v1/install.webp',
  '/assets/mora-design/v1/activity-crest.webp',
  '/assets/mora-design/v1/semester-1.webp',
  '/assets/mora-design/v1/semester-2.webp',
  '/assets/mora-design/v1/semester-3.webp',
  '/assets/mora-design/v1/semester-4.webp',
  '/assets/mora-design/v1/semester-5.webp',
  '/assets/mora-design/v1/semester-6.webp',
  '/assets/mora-design/v1/semester-7.webp',
  '/assets/mora-design/v1/semester-8.webp',
  versionedAppAsset('/desktop_ui.css'),
  versionedAppAsset('/home_carousel.css'),
  versionedAppAsset('/chat_mascot.css'),
  '/assets/mascot/v1/mascot.svg',
  '/assets/mascot/v1/short-celebration.json',
  '/assets/mascot/v1/segments.json',
  versionedAppAsset('/vendor/lottie/lottie-light.min.js'),
  versionedAppAsset('/js/mascot_controller.js'),
  versionedAppAsset('/js/mascot_loop_data.js'),
  versionedAppAsset('/js/app_chat_mascot.js'),
  versionedAppAsset('/js/app_home_model.js'),
  versionedAppAsset('/js/app_you.js'),
  versionedAppAsset('/vendor/react-question/react-runtime.min.js'),
  versionedAppAsset('/vendor/react-question/account.min.js'),
  versionedAppAsset('/vendor/react-question/study-ui.min.js'),
  versionedAppAsset('/js/app_home_data.js'),
  versionedAppAsset('/js/mascot_player.js'),
  versionedAppAsset('/js/app_path_mascot.js'),
  versionedAppAsset('/path_mascot.css'),
  '/assets/mora-design/v1/home-bulb.svg',
  '/assets/mora-design/v1/home-target.svg',
  versionedAppAsset('/js/app_desktop_ui.js'),
  versionedAppAsset('/js/app_desktop_home.js'),
  versionedAppAsset('/js/app_desktop_shell.js'),
  versionedAppAsset('/js/app_celebrations.js'),
  versionedAppAsset('/quiz_data.js'),
  versionedAppAsset('/js/curriculum_registry.js'),
  versionedAppAsset('/js/curriculum_module_adapter.js'),
  versionedAppAsset('/js/app_enrollment_catalog.js'),
  versionedAppAsset('/js/app_enrollments.js'),
  versionedAppAsset('/js/app_semester_enrollments.js'),
  versionedAppAsset('/js/app_enrolled_dashboard.js'),
  versionedAppAsset('/auth.js'),
  versionedAppAsset('/js/app_progress_outbox.js'),
  versionedAppAsset('/vendor/dompurify/purify.min.js'),
  versionedAppAsset('/vendor/format-parser/entities.min.js'),
  versionedAppAsset('/js/math_protocol.js'),
  versionedAppAsset('/js/math_worker_client.js'),
  versionedAppAsset('/js/math_worker.js'),
  versionedAppAsset('/js/safe_formatting.js'),
  versionedAppAsset('/js/app_helpers.js'),
  versionedAppAsset('/js/app_subject_loader.js'),
  versionedAppAsset('/js/app_offline_cache.js'),
  versionedAppAsset('/js/app_published_cache.js'),
  versionedAppAsset('/js/app_directory_data.js'),
  versionedAppAsset('/js/app_quiz_utils.js'),
  versionedAppAsset('/js/app_transition_helpers.js'),
  versionedAppAsset('/js/app_subject_helpers.js'),
  versionedAppAsset('/js/app_question_render_bridge.js'),
  versionedAppAsset('/js/curriculum_content_metadata.js'),
  versionedAppAsset('/js/app_curriculum_admin.js'),
  versionedAppAsset('/js/app_content_studio.js'),
  versionedAppAsset('/js/app_studio_workspace.js'),
  versionedAppAsset('/js/content_schema.js'),
  versionedAppAsset('/js/math_catalogue.js'),
  versionedAppAsset('/js/app_math_authoring.js'),
  versionedAppAsset('/js/question_runtime.js'),
  versionedAppAsset('/js/app_v2_responses.js'),
  versionedAppAsset('/js/app_v2_attempt.js'),
  versionedAppAsset('/js/app_published_content.js'),
  versionedAppAsset('/js/app_smart.js'),
  versionedAppAsset('/js/app_regrading.js'),
  versionedAppAsset('/js/app_published_menu.js'),
  versionedAppAsset('/js/app_v2_history_review.js'),
  versionedAppAsset('/js/app_content_upload.js'),
  versionedAppAsset('/js/app_admin_security.js'),
  versionedAppAsset('/js/app_admin_tabs.js'),
  versionedAppAsset('/js/app_januda_admin.js'),
  versionedAppAsset('/js/app_chat_controls.js'),
  '/js/question_renderer.js',
  versionedAppAsset('/js/question_renderer.js'),
  versionedAppAsset('/quiz_app.js'),
  versionedAppAsset('/pwa.js'),
  versionedAppAsset('/vendor/katex/katex.min.css'),
  versionedAppAsset('/vendor/katex/katex.min.js'),
  versionedAppAsset('/vendor/katex/contrib/auto-render.min.js'),
];

const OPTIONAL_APP_SHELL = [
  versionedAppAsset('/vendor/react-question/modules.min.js'),
  versionedAppAsset('/vendor/react-question/modules-pages.min.js'),
  versionedAppAsset('/vendor/react-question/question-help.min.js'),
  versionedAppAsset('/vendor/react-question/landing.min.js'),
  versionedAppAsset('/vendor/react-question/celebrations.min.js'),
  versionedAppAsset('/vendor/react-question/results.min.js'),
  versionedAppAsset('/vendor/react-question/settings.min.js'),
  versionedAppAsset('/vendor/react-question/onboarding-tour.min.js'),
  versionedAppAsset('/vendor/react-question/onboarding-quiz.min.js'),
  versionedAppAsset('/vendor/react-question/playgrounds.min.js'),
  versionedAppAsset('/vendor/react-question/playgrounds/mechanics.min.js'),
  versionedAppAsset('/vendor/react-question/playgrounds/math.min.js'),
  versionedAppAsset('/vendor/react-question/playgrounds/materials.min.js'),
  versionedAppAsset('/vendor/react-question/playgrounds/fluids.min.js'),
  versionedAppAsset('/vendor/react-question/playgrounds/electrical.min.js'),
  versionedAppAsset('/vendor/react-question/playgrounds/cs.min.js'),
  '/manifest.json',
  '/assets/icons/icon-192.png',
  '/assets/icons/icon-512.png',
  '/assets/icons/icon-maskable-192.png',
  '/assets/icons/icon-maskable-512.png',
  '/vendor/katex/fonts/KaTeX_AMS-Regular.ttf',
  '/vendor/katex/fonts/KaTeX_AMS-Regular.woff',
  '/vendor/katex/fonts/KaTeX_AMS-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Caligraphic-Bold.ttf',
  '/vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff',
  '/vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2',
  '/vendor/katex/fonts/KaTeX_Caligraphic-Regular.ttf',
  '/vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff',
  '/vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Fraktur-Bold.ttf',
  '/vendor/katex/fonts/KaTeX_Fraktur-Bold.woff',
  '/vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2',
  '/vendor/katex/fonts/KaTeX_Fraktur-Regular.ttf',
  '/vendor/katex/fonts/KaTeX_Fraktur-Regular.woff',
  '/vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Main-Bold.ttf',
  '/vendor/katex/fonts/KaTeX_Main-Bold.woff',
  '/vendor/katex/fonts/KaTeX_Main-Bold.woff2',
  '/vendor/katex/fonts/KaTeX_Main-BoldItalic.ttf',
  '/vendor/katex/fonts/KaTeX_Main-BoldItalic.woff',
  '/vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2',
  '/vendor/katex/fonts/KaTeX_Main-Italic.ttf',
  '/vendor/katex/fonts/KaTeX_Main-Italic.woff',
  '/vendor/katex/fonts/KaTeX_Main-Italic.woff2',
  '/vendor/katex/fonts/KaTeX_Main-Regular.ttf',
  '/vendor/katex/fonts/KaTeX_Main-Regular.woff',
  '/vendor/katex/fonts/KaTeX_Main-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Math-BoldItalic.ttf',
  '/vendor/katex/fonts/KaTeX_Math-BoldItalic.woff',
  '/vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2',
  '/vendor/katex/fonts/KaTeX_Math-Italic.ttf',
  '/vendor/katex/fonts/KaTeX_Math-Italic.woff',
  '/vendor/katex/fonts/KaTeX_Math-Italic.woff2',
  '/vendor/katex/fonts/KaTeX_SansSerif-Bold.ttf',
  '/vendor/katex/fonts/KaTeX_SansSerif-Bold.woff',
  '/vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2',
  '/vendor/katex/fonts/KaTeX_SansSerif-Italic.ttf',
  '/vendor/katex/fonts/KaTeX_SansSerif-Italic.woff',
  '/vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2',
  '/vendor/katex/fonts/KaTeX_SansSerif-Regular.ttf',
  '/vendor/katex/fonts/KaTeX_SansSerif-Regular.woff',
  '/vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Script-Regular.ttf',
  '/vendor/katex/fonts/KaTeX_Script-Regular.woff',
  '/vendor/katex/fonts/KaTeX_Script-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Size1-Regular.ttf',
  '/vendor/katex/fonts/KaTeX_Size1-Regular.woff',
  '/vendor/katex/fonts/KaTeX_Size1-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Size2-Regular.ttf',
  '/vendor/katex/fonts/KaTeX_Size2-Regular.woff',
  '/vendor/katex/fonts/KaTeX_Size2-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Size3-Regular.ttf',
  '/vendor/katex/fonts/KaTeX_Size3-Regular.woff',
  '/vendor/katex/fonts/KaTeX_Size3-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Size4-Regular.ttf',
  '/vendor/katex/fonts/KaTeX_Size4-Regular.woff',
  '/vendor/katex/fonts/KaTeX_Size4-Regular.woff2',
  '/vendor/katex/fonts/KaTeX_Typewriter-Regular.ttf',
  '/vendor/katex/fonts/KaTeX_Typewriter-Regular.woff',
  '/vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2'
];

const CURRENT_CACHES = new Set([APP_SHELL_CACHE, RUNTIME_CACHE, SUBJECTS_CACHE]);

function cacheOptionalAssets(cache) {
  // Fonts and icons improve offline polish, but one missing optional file should
  // not block a newer service worker from installing.
  return Promise.allSettled(OPTIONAL_APP_SHELL.map(item => cache.add(item)));
}

function isApiRequest(url) {
  return [
    'supabase.co',
    'openrouter.ai',
    'api.groq.com',
    'generativelanguage.googleapis.com'
  ].some(host => url.hostname.includes(host));
}

function rootAssetRequest(request, url) {
  const badVersionMatch = url.pathname.match(/^\/([^/]+\.(?:html|json|css|js|png|jpg|jpeg|webp|svg))-v=\d+$/i);
  if (badVersionMatch) {
    return new Request(url.origin + '/' + badVersionMatch[1], request);
  }

  const markers = ['/IMAGES/', '/assets/', '/subject_data/'];
  for (const marker of markers) {
    const index = url.pathname.indexOf(marker);
    if (index > 0) {
      return new Request(url.origin + url.pathname.slice(index) + url.search, request);
    }
  }
  const rootFiles = [
    'index.html',
    'manifest.json',
    'quiz_style.css',
    'quiz_data.js',
    'auth.js',
    'quiz_app.js',
    'pwa.js',
    'service-worker.js'
  ];
  const fileName = url.pathname.split('/').pop();
  if (rootFiles.includes(fileName) && url.pathname !== '/' + fileName) {
    return new Request(url.origin + '/' + fileName + url.search, request);
  }
  return null;
}

function offlineHtmlResponse() {
  return new Response(
    '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mora Quiz Offline</title></head><body style="margin:0;background:#fff;color:#191919;font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;text-align:center;padding:24px;"><main><h1>Mora Quiz is offline</h1><p>The app shell is not cached yet. Reconnect once, then try again.</p></main></body></html>',
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}

function offlineAssetResponse() {
  return new Response('', { status: 504, statusText: 'Offline cache miss' });
}

function matchOrFallback(request, fallback) {
  return caches.match(request).then(cached => cached || fallback());
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(APP_SHELL_CACHE)
      .then(cache => cache.addAll(REQUIRED_APP_SHELL.map(verifiedVendorRequest)).then(() => cacheOptionalAssets(cache)))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          // Keep current Mora Quiz caches plus the persistent subjects cache.
          .filter(key => key.startsWith(`${CACHE_PREFIX}-`) && !CURRENT_CACHES.has(key))
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

// Handle explicit download request from the app
self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') { self.skipWaiting(); return; }
  if (event.data?.type === 'CHECK_APP_SHELL') {
    event.waitUntil(
      caches.open(APP_SHELL_CACHE)
        .then(async cache => {
          const matches=await Promise.all(REQUIRED_APP_SHELL.map(item=>cache.match(item)));
          (event.ports?.[0] || event.source)?.postMessage({type:'APP_SHELL_STATUS',
            ok:matches.every(response=>response?.ok)});
        })
        .catch(()=>(event.ports?.[0] || event.source)?.postMessage({type:'APP_SHELL_STATUS',ok:false}))
    );
    return;
  }
  if (event.data?.type === 'CACHE_SUBJECT') {
    const { url, subjectKey } = event.data;
    event.waitUntil(
      fetch(url)
        .then(resp => {
          if (!resp || resp.status !== 200) throw new Error('fetch failed');
          return caches.open(SUBJECTS_CACHE).then(cache => cache.put(url, resp));
        })
        .then(() => {
          (event.ports?.[0] || event.source)?.postMessage({ type: 'SUBJECT_CACHED', subjectKey, ok: true });
        })
        .catch(() => {
          (event.ports?.[0] || event.source)?.postMessage({ type: 'SUBJECT_CACHED', subjectKey, ok: false });
        })
    );
  }
  if (event.data?.type === 'REMOVE_SUBJECT') {
    const { url, subjectKey } = event.data;
    event.waitUntil(
      caches.open(SUBJECTS_CACHE)
        .then(cache => cache.delete(url))
        .then(() => {
          event.source?.postMessage({ type: 'SUBJECT_REMOVED', subjectKey });
        })
    );
  }
  if (event.data?.type === 'CACHE_IMAGES') {
    const { urls } = event.data;
    if (!Array.isArray(urls)) return;
    event.waitUntil(
      caches.open(SUBJECTS_CACHE).then(cache =>
        Promise.allSettled(urls.map(async url => {
          const resp = await fetch(url);
          if (!resp || resp.status !== 200) throw new Error('Image download failed');
          await cache.put(url, resp);
        })).then(results => {
          (event.ports?.[0] || event.source)?.postMessage({ type: 'IMAGES_CACHED', ok: results.every(r => r.status === 'fulfilled') });
        })
      ).catch(() => {
        (event.ports?.[0] || event.source)?.postMessage({ type: 'IMAGES_CACHED', ok: false });
      })
    );
  }
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (isApiRequest(url)) return;

  // Subject data: serve from persistent SUBJECTS_CACHE when offline,
  // refresh to SUBJECTS_CACHE when online so the download stays current.
  if (url.origin === location.origin && url.pathname.startsWith('/subject_data/')) {
    event.respondWith(
      caches.open(SUBJECTS_CACHE).then(cache =>
        fetch(request)
          .then(resp => {
            if (resp && resp.status === 200) cache.put(request, resp.clone());
            return resp;
          })
          .catch(() => cache.match(request).then(cached => cached || offlineAssetResponse()))
      )
    );
    return;
  }

  const remappedAssetRequest = url.origin === location.origin ? rootAssetRequest(request, url) : null;
  if (remappedAssetRequest) {
    event.respondWith(
      fetch(remappedAssetRequest)
        .then(response => {
          if (!response || response.status !== 200) return response;
          const copy = response.clone();
          caches.open(RUNTIME_CACHE).then(cache => cache.put(remappedAssetRequest, copy));
          return response;
        })
        .catch(() => matchOrFallback(remappedAssetRequest, offlineAssetResponse))
    );
    return;
  }

  if (request.mode === 'navigate') {
    const isAppRoute = url.origin === location.origin && (
      url.pathname === '/' || url.pathname === '/index.html' ||
      /^\/(subjects|semester|quiz)(\/|$)/.test(url.pathname) ||
      /^\/(catalog|history|stats|dashboard|profile|analytics|weak-areas|achievements|leaderboards|past-papers|target-quiz|questions|admin|signin|signup|login)\/?$/.test(url.pathname)
    );
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok && (response.headers.get('Content-Type') || '').includes('text/html')) {
            const copy = response.clone();
            event.waitUntil(caches.open(isAppRoute ? APP_SHELL_CACHE : RUNTIME_CACHE)
              .then(cache => cache.put(isAppRoute ? '/index.html' : request, copy)));
          }
          return response;
        })
        .catch(() => caches.match(isAppRoute ? '/index.html' : request).then(cached => cached || offlineHtmlResponse()))
    );
    return;
  }

  if (url.origin === location.origin) {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (!response || response.status !== 200) return response;
          const copy = response.clone();
          caches.open(RUNTIME_CACHE).then(cache => cache.put(request, copy));
          return response;
        })
        .catch(() => matchOrFallback(request, offlineAssetResponse))
    );
    return;
  }

  if (url.hostname === 'cdnjs.cloudflare.com' || url.hostname === 'cdn.jsdelivr.net') {
    event.respondWith(
      caches.match(request).then(cached => {
        if (cached) return cached;
        return fetch(verifiedVendorRequest(request)).then(response => {
          if (!response || response.status !== 200) return response;
          const copy = response.clone();
          caches.open(RUNTIME_CACHE).then(cache => cache.put(request, copy));
          return response;
        }).catch(() => offlineAssetResponse());
      })
    );
  }
});
