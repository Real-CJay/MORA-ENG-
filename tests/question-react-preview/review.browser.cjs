const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');

const { chromium } = require(process.env.MORA_PLAYWRIGHT_MODULE ??
  path.join(process.env.USERPROFILE, '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright-core'));
const origin = process.env.MORA_REACT_PREVIEW_ORIGIN ?? 'http://127.0.0.1:4276';
const output = path.resolve('.local-reports/question-react-preview');
const sizes = [[1440, 900], [1024, 768], [390, 844], [360, 800]];
fs.mkdirSync(output, { recursive: true });

async function review(browser, width, height) {
  const mobile = width < 500;
  const context = await browser.newContext({
    viewport: { width, height }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile,
    colorScheme: 'dark', reducedMotion: width === 360 ? 'reduce' : 'no-preference'
  });
  const errors = [];
  const page = await context.newPage();
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(response.url());
  });
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== origin) errors.push(request.url());
  });
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => { throw new Error('Unexpected browser storage write'); };
    indexedDB.open = () => { throw new Error('Unexpected IndexedDB access'); };
  });
  const capture = (name) => page.screenshot({ path: path.join(output, `${name}-${width}x${height}.png`) });
  const button = (name) => page.getByRole('button', { name, exact: true });
  const fit = () => page.evaluate(() => {
    const deck = document.querySelector('.question-card');
    const footer = document.querySelector('.session-actions');
    return document.documentElement.scrollWidth === innerWidth &&
      deck.scrollWidth === deck.clientWidth && footer.getBoundingClientRect().bottom <= innerHeight;
  });

  try {
    await page.goto(origin);
    await page.locator('.katex').waitFor();
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.evaluate(() => [...document.fonts].some(
      (face) => face.family === 'Mora Inter' && face.status === 'loaded'
    )), true);
    assert.equal(await page.locator('html').evaluate((html) => getComputedStyle(html).backgroundColor), 'rgb(255, 255, 255)');
    assert.equal(await button('Check').isDisabled(), true);
    assert.equal(await button('Previous question').isDisabled(), true);
    assert.equal(await fit(), true);
    await capture('equation');

    if (mobile) {
      await page.getByRole('radio', { name: '4', exact: true }).tap();
    } else {
      await page.getByRole('radio', { name: '4', exact: true }).focus();
      await page.keyboard.press('Space');
    }
    assert.equal(await page.getByRole('radio', { name: '4', exact: true }).isChecked(), true);
    assert.equal(await page.getByRole('status').textContent(), '');
    await button('Get help').click();
    await page.getByText('Hint 1', { exact: true }).waitFor();
    await button('Show Hint 2').click();
    await page.getByText('Hint 2', { exact: true }).waitFor();
    await button('Close help').click();
    assert.equal(await button('Get help').evaluate((el) => el === document.activeElement), true);
    await button('Check').click();
    assert.equal(await page.getByRole('status').textContent(), 'Not quite');
    assert.equal(await page.locator('.preview-navigation progress').getAttribute('value'), '1');
    await button('Explanation').click();
    await page.getByText('The derivative is 6x', { exact: false }).waitFor();
    await page.locator('.help-panel').scrollIntoViewIfNeeded();
    await capture('answer-explanation');

    await button('Continue →').click();
    await page.getByRole('heading', { name: 'Trace a running total' }).waitFor();
    assert.equal(await page.locator('.answer.correct, .answer.incorrect').count(), 0);
    assert.equal(await page.locator('pre').evaluate((code) => getComputedStyle(code).backgroundColor), 'rgb(245, 247, 250)');
    assert.equal(await fit(), true);
    await capture('long-code');
    await page.getByRole('radio', { name: /every qualifying reading/ }).click();
    assert.equal(await fit(), true);
    await capture('long-options');

    await button('Next question').click();
    await page.getByRole('heading', { name: 'Count atoms in a unit cell' }).waitFor();
    assert.equal(await button('Next question').isDisabled(), true);
    assert.equal(await button('Check').isDisabled(), true);
    await button('Get help').click();
    const rotation = page.getByRole('slider', { name: 'Rotation' });
    await rotation.focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await rotation.inputValue(), '33');
    const visual = page.locator('.lattice-view');
    await visual.scrollIntoViewIfNeeded();
    const bounds = await visual.boundingBox();
    const x = bounds.x + bounds.width / 3;
    const y = bounds.y + bounds.height / 2;
    if (mobile) {
      const cdp = await context.newCDPSession(page);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + 50, y }] });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await cdp.detach();
    } else {
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x + 50, y);
      await page.mouse.up();
    }
    assert.notEqual(await rotation.inputValue(), '33');
    await page.getByRole('checkbox', { name: 'Center atom' }).uncheck();
    assert.equal(await page.locator('circle').count(), 8);
    await button('Reset view').click();
    assert.equal(await rotation.inputValue(), '32');
    assert.equal(await page.locator('circle').count(), 9);
    assert.equal(await fit(), true);
    await capture('lattice-help');
    await page.getByRole('radio', { name: '2 atoms', exact: true }).click();
    await button('Check').click();
    assert.equal(await page.getByRole('status').textContent(), 'Correct');
    await button('Restart preview').click();
    await page.getByRole('heading', { name: 'Slope at a point' }).waitFor();
    assert.equal(await page.locator('.preview-navigation progress').getAttribute('value'), '0');
    assert.equal(await button('Check').isDisabled(), true);
    assert.deepEqual(errors, []);
    console.log(`PASS ${width}×${height}${mobile ? ' touch' : ''}`);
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
    for (const [width, height] of sizes) await review(browser, width, height);
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
