const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.MORA_PLAYWRIGHT_MODULE ??
  path.join(process.env.USERPROFILE, '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright-core'));
const out = '.local-reports/v2-react-help';
const origin = 'http://127.0.0.1:4262';
fs.mkdirSync(out, { recursive: true });

async function review(browser, width, height) {
  const phone = width < 500;
  const context = await browser.newContext({
    viewport: { width, height }, deviceScaleFactor: 1, isMobile: phone, hasTouch: phone,
    reducedMotion: width === 360 ? 'reduce' : 'no-preference'
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => route.request().url().startsWith(origin) ? route.continue() : route.abort());
  const button = (name) => page.getByRole('button', { name, exact: true }).filter({ visible: true });
  const shot = (name) => page.screenshot({ path: `${out}/${name}-${width}x${height}.png`, animations: 'disabled' });
  const center = (locator) => locator.evaluate(async el => {
    const disclosure = el.closest('.help-wrap');
    await new Promise(requestAnimationFrame);
    await Promise.allSettled(disclosure.getAnimations().map(animation => animation.finished));
    el.scrollIntoView({ block: 'center', behavior: 'instant' });
  });
  const host = page.locator('#v2-question-host');
  const help = host.locator('.v2-react-help');
  const assistance = () => page.evaluate(() => state.v2Attempt.assisted());
  const answer = (name) => host.getByRole('radio', { name: new RegExp(name) });
  const ready = async (mode) => {
    await page.evaluate((value) => start(value), mode);
    await help.getByRole('button', { name: 'Get help', exact: true }).waitFor();
    await page.evaluate(() => document.fonts.ready);
    const dimensions = await page.evaluate(() => ({
      font: [...document.fonts].some(face => face.family === 'Mora Inter' && face.status === 'loaded'),
      overflow: document.documentElement.scrollWidth > innerWidth
    }));
    assert.equal(dimensions.font, true);
    assert.equal(dimensions.overflow, false);
  };

  try {
    await page.goto(origin);
    await ready('practice');
    await shot('ready');
    const toggle = help.getByRole('button', { name: 'Get help', exact: true });
    if (phone) await toggle.tap();
    else {
      await toggle.focus();
      await page.keyboard.press('Enter');
    }
    await help.getByRole('heading', { name: 'Januda Ayya' }).waitFor();
    assert.equal(await assistance(), false);
    assert.equal(await help.getByRole('button', { name: 'Hint 2', exact: true }).count(), 0);
    assert.equal(await help.getByRole('heading').evaluate(el => document.activeElement === el), true);
    await help.getByRole('button', { name: 'Hint 1', exact: true }).click();
    assert.equal(await assistance(), true);
    await help.getByRole('button', { name: 'Hint 2', exact: true }).click();
    assert.equal(await page.evaluate(() => state.v2Attempt.hintLevel(questions[0].id)), 2);
    await center(help.locator('[data-hint-level="2"]'));
    await shot('hints');
    await help.getByRole('button', { name: 'Close help' }).click();
    assert.equal(await toggle.evaluate(el => document.activeElement === el), true);

    await answer('Second option').check();
    assert.equal(await page.evaluate(() => state.v2Attempt.getAnswer(questions[0].id)), 'b');
    await shot('pending');
    await page.locator('#btnCheck').click();
    assert.match(await host.locator('.mq-result').textContent(), /Correct/);
    assert.equal(await help.locator('.help-inner').evaluate(el => el.inert), true);
    await help.getByRole('button', { name: 'Explanation' }).click();
    await help.getByText('Synthetic explanation.', { exact: false }).waitFor();
    await page.waitForFunction(() => {
      const text = document.querySelector('.v2-react-help .mq-explanation-body');
      const nav = document.querySelector('.v2-question-nav');
      const bottom = getComputedStyle(nav).position === 'fixed' ? nav.getBoundingClientRect().top : innerHeight;
      return text && text.getBoundingClientRect().bottom < bottom;
    });
    await shot('correct');
    await page.evaluate(() => nextQuestion());
    await host.getByText('Synthetic interface question 2.', { exact: false }).waitFor();
    await answer('First option').check();
    await page.locator('#btnCheck').click();
    assert.match(await host.locator('.mq-result').textContent(), /Not quite/);
    await shot('incorrect');
    await button('Finish Attempt').click();
    await page.waitForFunction(() => state.v2SaveStatus === 'queued');
    assert.deepEqual(await page.evaluate(() => receipts.slice()), ['answer', 'answer', 'session']);
    assert.match(await page.locator('#app').textContent(), /Assisted/);

    await ready('exam');
    await answer('First option').check();
    await toggle.click();
    await help.getByRole('button', { name: 'Hint 1', exact: true }).click();
    assert.equal(await host.locator('.mq-explanation').isVisible(), false);
    assert.equal(await host.locator('.mq-result').count(), 0);
    await shot('exam');
    await page.evaluate(() => togglePauseTimer());
    await page.waitForFunction(() => state.timerPaused);
    await toggle.waitFor();
    assert.equal(await toggle.isDisabled(), true);
    assert.equal(await answer('First option').isDisabled(), true);
    assert.equal(await button('Finish Attempt').isEnabled(), true);
    await shot('paused-finish');
    await page.evaluate(() => togglePauseTimer());
    await page.waitForFunction(() => !state.timerPaused);
    await toggle.click();
    assert.equal(await help.locator('[data-hint-level="1"]').isVisible(), true);
    assert.equal(await answer('First option').isChecked(), true);
    if (width === 1440) {
      await page.getByRole('button', { name: 'Exit session' }).click();
      await page.getByRole('dialog').getByText('Are you sure?').waitFor();
      await shot('quit');
      await button('Keep learning').click();

      await page.evaluate(() => {
        questions[0].body = [
          { type: 'text', value: 'Synthetic code and math display checks.' },
          { type: 'code', language: 'Python', value: 'def total(values):\n    return sum(values)\n\nprint(total([2, 3]))' },
          { type: 'math', value: 'x^2+3' },
          { type: 'table', header: true, rows: [['Input', 'Output'], ['1', '4'], ['2', '7']] },
          { type: 'image', assetId: 'missing', alt: 'Synthetic missing diagram' },
          ...Array.from({ length: 10 }, () => ({ type: 'text', value: 'Long synthetic question content for verifying the scroll region.' }))
        ];
      });
      await ready('practice');
      await host.locator('.mq-code-pre code').waitFor();
      assert.equal(await host.locator('.mq-code-pre code').locator('span').count(), 0);
      const codeBackground = await host.locator('.mq-code-block').evaluate(el => getComputedStyle(el).backgroundColor);
      assert.equal(codeBackground, 'rgb(251, 251, 251)');
      await shot('code-plain');
      await host.locator('.mq-math-display .katex').waitFor();
      await host.locator('.mq-table').scrollIntoViewIfNeeded();
      await shot('math-table');
      await host.locator('.mq-image-unavailable').scrollIntoViewIfNeeded();
      await shot('image-missing');
      await answer('First option').scrollIntoViewIfNeeded();
      assert.equal(await page.locator('#btnCheck').isVisible(), true);
      await shot('long-content');
      await page.evaluate(() => start('legacy'));
      await page.locator('.q-card .opt-btn').first().waitFor();
      await shot('legacy-v2');
    }
    assert.deepEqual(errors, []);
    console.log(`PASS live V2 help ${width}×${height}`);
  } finally {
    await context.close();
  }
}

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.MORA_BRAVE_PATH ?? 'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe',
    headless: true
  });
  try {
    for (const viewport of [[1440, 900], [1024, 768], [390, 844], [360, 800]]) await review(browser, ...viewport);
    const page = await browser.newPage();
    await page.route('**/vendor/react-question/**', route => route.abort());
    await page.goto(origin);
    await page.evaluate(() => start('practice'));
    const hints = page.locator('.v2-hint-panel');
    await hints.getByRole('button', { name: 'Hint 1', exact: true }).click();
    assert.equal(await page.evaluate(() => state.v2Attempt.assisted()), true);
    await page.locator('#v2-question-host input[type=radio]').nth(1).check();
    await page.locator('#btnCheck').click();
    assert.equal(await page.locator('.mq-explanation').isVisible(), true);
    assert.equal(await page.locator('.v2-react-help').count(), 0);
    console.log('PASS V2 inline fallback when React cannot load');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
