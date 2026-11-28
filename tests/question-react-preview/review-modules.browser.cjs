const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.MORA_PLAYWRIGHT_MODULE ??
  path.join(process.env.USERPROFILE, '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright-core'));
const origin = 'http://127.0.0.1:4278';
const output = '.local-reports/react-modules';
const cases = [];
fs.mkdirSync(output, { recursive: true });

async function review(browser, width, height, fallback = false) {
  const mobile = width < 500;
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.stack || error.message));
  let releaseBundle;
  const bundleGate = new Promise(resolve => { releaseBundle = resolve; });
  await page.route('**/*', async route => {
    const url = route.request().url();
    if (!url.startsWith(origin)) return route.abort();
    if (url.includes('/modules.min.js')) {
      if (fallback) return route.abort();
      if (width === 1440) await bundleGate;
    }
    return route.continue();
  });

  async function capture(surface, state, filename) {
    const file = `${output}/${filename ?? `${surface}-${state}`}-${width}x${height}.png`;
    await page.evaluate(() => document.fonts.ready);
    const observations = await page.evaluate(() => ({
      canvas: getComputedStyle(document.body).backgroundColor === 'rgb(255, 255, 255)' ? '#FFFFFF' : getComputedStyle(document.body).backgroundColor,
      uiFont: 'Mora Inter',
      fontLoaded: [...document.fonts].some(font => font.family === 'Mora Inter' && font.status === 'loaded'),
      noPageOverflow: document.documentElement.scrollWidth <= innerWidth
    }));
    assert.equal(observations.canvas, '#FFFFFF');
    assert.equal(observations.fontLoaded, true);
    assert.equal(observations.noPageOverflow, true);
    await page.screenshot({ path: file, animations: 'disabled' });
    if (!fallback && !mobile) cases.push({
      surface, case: state, viewport: [width, height], zoom: 1, deviceScaleFactor: 1, role: 'student',
      references: surface === 'modules' ? ['paper-modules', 'owner-modules-desktop'] : ['paper-module-entry'],
      captures: [{ path: file, sha256: crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex') }],
      observations, reviewed: ['composition', 'typography', 'palette', 'content', 'controls', 'behavior']
    });
  }

  try {
    await page.goto(origin + '/home-chat-test?reactModules=1');
    if (width === 1440 && !fallback) {
      await page.evaluate(() => homeFixture.path());
      await page.locator('[data-study-loading=topic]').waitFor();
      await capture('module-entry', 'loading');
      releaseBundle();
      await page.locator('[data-react-platform]').first().waitFor();
    }
    await page.evaluate(() => homeFixture.modules());
    const tile = page.locator(fallback ? '.modules-tile' : '[data-react-module]').first();
    const entry = tile.getByRole('button', { name: /^Materials Science/ });
    await entry.waitFor();
    assert.equal(await entry.getAttribute('data-curriculum-module'), 'materials');
    assert.equal(await tile.getByRole('button', { name: 'Unenroll Materials Science' }).count(), 1);
    await capture('modules', 'ready', fallback ? 'classic-modules' : undefined);
    if (!mobile && !fallback) {
      await entry.hover();
      await page.waitForFunction(() => document.querySelector('[data-react-module][data-module-hover]'));
      assert.ok(await tile.evaluate(el => getComputedStyle(el).transitionDuration.split(',').some(value => parseFloat(value) > 0)));
      await page.mouse.move(0, 0);
      await page.waitForFunction(() => !document.querySelector('[data-module-hover]'));
    }

    await page.evaluate(() => homeFixture.path());
    const nodes = page.locator('[data-path-pane=mastery] [data-path-node]');
    await nodes.first().waitFor();
    assert.equal(await nodes.first().getAttribute('data-react-platform') !== null, !fallback);
    await capture('module-entry', 'ready', fallback ? 'classic-path' : undefined);
    const selected = nodes.first();
    const other = nodes.nth(1);
    assert.equal(await selected.getAttribute('aria-pressed'), 'true');
    if (!mobile) {
      await other.hover();
      await page.waitForFunction(() => document.querySelector('[data-path-key="2"][data-path-hover]'));
      assert.ok(await other.locator('.mora-path-platform').evaluate(el => parseFloat(getComputedStyle(el).transitionDuration) > 0));
      assert.equal(await other.getAttribute('aria-pressed'), 'false');
      assert.equal(await page.locator('[data-module-path]').evaluate(el => el.moraMascot.snapshot().target), '1');
      await page.mouse.move(0, 0);
      await page.waitForFunction(() => !document.querySelector('[data-path-hover]'));
      await other.focus();
      await page.keyboard.press('Enter');
    } else {
      await other.tap();
    }
    assert.equal(await other.getAttribute('aria-pressed'), 'true');
    await page.getByRole('button', { name: 'Open unit practice' }).waitFor();
    await page.waitForFunction(() => document.querySelector('[data-module-path]').moraMascot.snapshot().target === '2');
    await page.getByRole('button', { name: 'Exam Archives' }).click();
    await page.getByRole('button', { name: /Synthetic 2025 paper/ }).waitFor();
    await page.getByRole('button', { name: 'Topic Mastery' }).click();
    assert.equal(await other.getAttribute('aria-pressed'), 'true');
    assert.equal(await page.getByRole('button', { name: 'Open unit practice' }).count(), 0);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const footprint = other.locator('.mora-path-platform');
    const reduced = await footprint.evaluate(el => ({
      matches: matchMedia('(prefers-reduced-motion: reduce)').matches,
      duration: getComputedStyle(el).transitionDuration,
      transform: getComputedStyle(el).transform
    }));
    assert.equal(reduced.matches, true);
    assert.equal(reduced.transform, 'none');
    assert.ok(reduced.duration.split(',').every(value => Number.parseFloat(value) <= 0.001));
    assert.deepEqual(errors, []);

    if (width === 1440 && !fallback) {
      for (const scenario of ['long-title', 'empty', 'error']) {
        await page.evaluate(value => homeFixture.path(value), scenario);
        await page.locator('[data-module-path]').waitFor();
        await capture('module-entry', scenario);
      }
      await page.evaluate(() => homeFixture.modules());
      const disclosure = page.locator('[data-dashboard-semester=sem1]');
      await disclosure.waitFor();
      const bodyId = await disclosure.getAttribute('aria-controls');
      const semesterBody = page.locator('#' + bodyId);
      await semesterBody.waitFor();
      await disclosure.click();
      await semesterBody.waitFor({ state: 'hidden' });
      await disclosure.click();
      await semesterBody.waitFor();
      await capture('modules', 'expanded');
      for (const scenario of ['many-modules', 'empty', 'loading', 'error', 'membership']) {
        await page.evaluate(value => homeFixture.modules(value), scenario);
        await page.locator('.modules-page').waitFor();
        if (scenario === 'membership') await page.getByRole('heading', { name: 'Browse Modules', exact: true }).waitFor();
        await capture('modules', scenario);
      }
    }
    assert.deepEqual(errors, []);
    console.log(`PASS ${fallback ? 'classic fallback' : 'React Modules and study path'} ${width}×${height}`);
  } finally {
    releaseBundle();
    await context.close();
  }
}

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.MORA_BRAVE_PATH ?? 'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe'
  });
  try {
    for (const [width, height] of [[1440, 900], [1024, 768], [390, 844], [360, 800]]) await review(browser, width, height);
    await review(browser, 1440, 900, true);
    fs.writeFileSync(`${output}/cases.json`, JSON.stringify(cases, null, 2));
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
