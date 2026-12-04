const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.MORA_PLAYWRIGHT_MODULE ??
  path.join(process.env.USERPROFILE, '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright-core'));
const out = process.env.MORA_V2_CAPTURE_DIR ?? '.local-reports/v2-react-help';
const origin = 'http://127.0.0.1:' + (process.env.MORA_QUESTION_PORT || '4262');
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
  const help = page.locator('#v2-question-guide');
  const action = page.locator('#v2-help-action');
  const assistance = () => page.evaluate(() => state.v2Attempt.assisted());
  const answer = (name) => host.getByRole('radio', { name: new RegExp(name) });
  const ready = async (mode) => {
    await page.evaluate((value) => start(value), mode);
    await action.getByRole('button', { name: 'Get help', exact: true }).waitFor();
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
    assert.equal(await page.locator('#btnCheck').isDisabled(), true);
    assert.equal(await page.locator('#v2-question-visual').isVisible(), false);
    await shot('ready');
    const toggle = action.getByRole('button', { name: 'Get help', exact: true });
    assert.equal(await assistance(), false);
    if (phone) await toggle.tap();
    else {
      await toggle.focus();
      await page.keyboard.press('Enter');
    }
    await help.getByRole('heading', { name: 'Januda Ayya · Hints' }).waitFor();
    assert.equal(await assistance(), true);
    assert.equal(await help.getByRole('button', { name: 'Hint 1', exact: true }).isDisabled(), true);
    await help.locator('[data-hint-level="1"]').waitFor();
    assert.equal(await help.getByRole('heading').evaluate(el => document.activeElement === el), true);
    await help.getByRole('button', { name: 'Hint 2', exact: true }).click();
    assert.equal(await page.evaluate(() => state.v2Attempt.hintLevel(questions[0].id)), 2);
    await center(help.locator('[data-hint-level="2"]'));
    await shot('hints');
    await help.getByRole('button', { name: 'Close help' }).click();
    assert.equal(await toggle.evaluate(el => document.activeElement === el), true);

    await answer('Second option').check();
    assert.equal(await page.locator('#btnCheck').isEnabled(), true);
    assert.equal(await page.evaluate(() => state.v2Attempt.getAnswer(questions[0].id)), 'b');
    await shot('pending');
    await page.locator('#btnCheck').click();
    assert.match(await host.locator('.mq-result').textContent(), /Correct/);
    assert.equal(await help.locator('.help-inner').evaluate(el => el.inert), true);
    await action.getByRole('button', { name: 'Explanation' }).click();
    await help.getByText('Synthetic explanation.', { exact: false }).waitFor();
    assert.equal(await help.locator('.v2-hint-panel').isVisible(), false);
    assert.equal(await page.locator('#v2-question-visual').isVisible(), false);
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
    await help.locator('[data-hint-level="1"]').waitFor();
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
    await help.locator('[data-hint-level="1"]').waitFor();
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

async function reviewFlags(browser, width, height) {
  const phone = width < 500;
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: phone, hasTouch: phone });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => route.request().url().startsWith(origin) ? route.continue() : route.abort());
  const shot = name => page.screenshot({ path: `${out}/${name}-${width}x${height}.png`, animations: 'disabled' });
  const flag = page.getByRole('button', { name: 'Flag question for review', exact: true });
  const picker = page.locator('#v2-flag-jump');
  const host = page.locator('#v2-question-host');
  const current = index => page.waitForFunction(index =>
    state.current === index && state.v2RenderedQuestionId === questions[index].id, index);
  const answer = choice => host.getByRole('radio', { name: new RegExp(choice + ' option') });
  const activateFlag = async () => {
    if (phone) await flag.tap();
    else await flag.press('Space');
  };
  try {
    await page.goto(origin);
    await page.evaluate(() => start('practice'));
    await current(0);
    await page.evaluate(() => document.fonts.ready);
    const before = await flag.boundingBox();
    assert.ok(before.x >= 0 && before.x + before.width <= width);
    if (phone) assert.ok(before.height >= 44);
    assert.equal(await picker.isVisible(), false);
    await activateFlag();
    assert.equal(await flag.getAttribute('aria-pressed'), 'true');
    const after = await flag.boundingBox();
    assert.equal(after.width, before.width);
    assert.ok(Math.abs(after.x - before.x) <= 1);
    assert.equal(await picker.getByRole('option', { name: 'Question 1 (current)' }).isDisabled(), true);
    await shot('practice-flagged');
    await page.reload();
    await page.evaluate(() => start('practice'));
    await current(0);
    assert.equal(await flag.getAttribute('aria-pressed'), 'true');
    await answer('Second').check();
    await page.locator('#btnCheck').click();
    await page.evaluate(() => nextQuestion());
    await current(1);
    await answer('First').check();
    await activateFlag();
    await picker.selectOption({ label: 'Question 1' });
    await current(0);
    assert.equal(await answer('Second').isChecked(), true);
    assert.equal(await answer('Second').isDisabled(), true);
    await picker.selectOption({ label: 'Question 2' });
    await current(1);
    assert.equal(await answer('First').isChecked(), true);
    assert.equal(await answer('First').isEnabled(), true);
    assert.equal(await page.locator('.mq-result').count(), 0);
    assert.equal(await page.locator('#btnCheck').isEnabled(), true);
    await activateFlag();
    await picker.selectOption({ label: 'Question 1' });
    await current(0);
    await activateFlag();
    assert.equal(await flag.getAttribute('aria-pressed'), 'false');
    assert.equal(await picker.isVisible(), false);
    assert.deepEqual(await page.evaluate(() => receipts.slice()), []);

    await page.evaluate(() => start('exam'));
    await current(0);
    assert.equal(await flag.getAttribute('aria-pressed'), 'false');
    await answer('Second').check();
    await activateFlag();
    await page.evaluate(() => nextQuestion());
    await current(1);
    await answer('First').check();
    await activateFlag();
    await picker.selectOption({ label: 'Question 1' });
    await current(0);
    assert.equal(await answer('Second').isChecked(), true);
    await picker.selectOption({ label: 'Question 2' });
    await current(1);
    assert.equal(await answer('First').isChecked(), true);
    await page.evaluate(() => togglePauseTimer());
    await flag.waitFor();
    assert.equal(await flag.isDisabled(), true);
    assert.equal(await picker.isDisabled(), true);
    await page.evaluate(() => togglePauseTimer());
    await page.getByRole('button', { name: 'Finish Attempt' }).click();
    await page.waitForFunction(() => state.v2SaveStatus === 'queued');
    await picker.selectOption({ label: 'Question 2' });
    const row = page.locator('#v2-review-question-1');
    assert.equal(await row.evaluate(el => document.activeElement === el), true);
    const reviewFlag = row.getByRole('button', { name: 'Flag question 2 for review' });
    assert.equal(await reviewFlag.getAttribute('aria-pressed'), 'true');
    await shot('flagged-exam-review');
    await reviewFlag.click();
    assert.equal(await reviewFlag.getAttribute('aria-pressed'), 'false');
    assert.equal(await picker.getByRole('option', { name: 'Question 2', exact: true }).count(), 0);
    assert.deepEqual(await page.evaluate(() => receipts.slice()), ['answer', 'answer', 'session']);
    await page.evaluate(() => start('practice'));
    await current(0);
    assert.equal(await flag.getAttribute('aria-pressed'), 'true');

    await page.evaluate(() => {
      window._appSettings = { flags_enabled: false };
      start('practice');
    });
    await current(0);
    assert.equal(await flag.count(), 0);
    assert.equal(await picker.count(), 0);
    assert.deepEqual(errors, []);
    console.log(`PASS live V2 flags and review jumps ${width}×${height}`);
  } finally {
    await context.close();
  }
}

async function reviewLayout(browser, width, height) {
  const phone = width < 500;
  const context = await browser.newContext({ viewport: { width, height }, isMobile: phone, hasTouch: phone });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => route.request().url().startsWith(origin) ? route.continue() : route.abort());
  const shot = name => page.screenshot({ path: `${out}/${name}-${width}x${height}.png`, animations: 'disabled' });
  const start = async (sample, mode = 'practice') => {
    await page.evaluate(({ sample, mode }) => start(mode, sample), { sample, mode });
    await page.locator('#v2-question-host .mora-question-layout').waitFor();
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  };
  try {
    await page.goto(origin);
    const check = page.locator('#btnCheck');
    await start('flowchart');
    const figure = page.locator('.mora-question-with-figure > figure');
    const prompt = page.locator('.mora-question-with-figure .mq-question-body');
    await figure.waitFor();
    await figure.locator('img').evaluate(img => img.decode());
    const [figureRect, promptRect] = await Promise.all([figure.boundingBox(), prompt.boundingBox()]);
    if (phone) assert.ok(figureRect.y + figureRect.height <= promptRect.y);
    else assert.ok(figureRect.x + figureRect.width <= promptRect.x);
    await shot('flowchart');
    await figure.getByRole('button', { name: 'Enlarge figure ↗' }).click();
    await page.getByRole('dialog', { name: 'Enlarged figure' }).waitFor();
    await page.getByRole('button', { name: 'Close', exact: true }).click();

    await start('math');
    await page.locator('.mq-math-display .katex').waitFor();
    assert.equal(await page.locator('.mora-statement-box > li').count(), 3);
    await page.waitForFunction(() => document.querySelectorAll('.mora-statement-box .katex').length === 4);
    assert.equal(await page.locator('.mq-math-display').evaluate(el => getComputedStyle(el).overflowX), 'auto');
    assert.equal(await page.locator('.mq-math-display').evaluate(el => getComputedStyle(el).color), 'rgb(37, 38, 39)');
    await shot('maths-equation-statements');

    await start('code');
    const source = page.locator('.mq-code-pre code');
    assert.match(await source.textContent(), /\n {12}total \+= value/);
    assert.equal(await source.locator('span').count(), 0);
    assert.equal(await page.locator('.mora-question-with-code > .mq-code-block').count(), 1);
    await shot('python-code');

    await start('matching');
    const solid = page.getByRole('combobox', { name: /Solid/ });
    const liquid = page.getByRole('combobox', { name: /Liquid/ });
    await solid.selectOption({ label: 'Fixed shape' });
    assert.equal(await liquid.getByRole('option', { name: 'Fixed shape' }).isDisabled(), true);
    assert.equal(await check.isDisabled(), true);
    await liquid.selectOption({ label: 'Takes the shape of its container' });
    await check.click();
    assert.match(await page.locator('.mq-result').textContent(), /Correct/);
    await shot('matching');

    await start('output');
    const output = page.getByRole('textbox', { name: 'Program output' });
    await output.fill('2\n3');
    await check.click();
    assert.match(await page.locator('.mq-result').textContent(), /Correct/);

    await start('multiple');
    await page.locator('input[type="checkbox"][value="a"]').check();
    await page.locator('input[type="checkbox"][value="c"]').check();
    await check.click();
    assert.match(await page.locator('.mq-result').textContent(), /Correct/);
    assert.equal(await page.locator('.mora-option-verdict').count(), 2);

    await start('numeric');
    await page.getByRole('spinbutton', { name: 'Answer 1', exact: true }).fill('2');
    assert.equal(await check.isDisabled(), true);
    const addAnswer = page.getByRole('button', { name: 'Add another answer' });
    await addAnswer.click();
    await page.getByRole('spinbutton', { name: 'Answer 2', exact: true }).fill('-2');
    await check.click();
    assert.match(await page.locator('.mq-result').textContent(), /Correct/);
    assert.equal(await addAnswer.isDisabled(), true);
    await shot('numeric');

    await start('short');
    await page.getByRole('textbox', { name: 'Answer', exact: true }).fill('triangle');
    await check.click();
    assert.match(await page.locator('.mq-result').textContent(), /Correct/);

    await start('manual');
    const submit = page.getByRole('button', { name: 'Submit response' });
    assert.equal(await submit.isDisabled(), true);
    const response = page.getByRole('textbox', { name: 'Your answer' });
    await response.fill('Assume the sample is representative.');
    await submit.click();
    assert.equal(await response.isDisabled(), true);
    assert.match(await page.locator('.mq-result').textContent(), /Response recorded for review/);
    assert.equal(await page.getByRole('button', { name: 'Partially correct', exact: true }).count(), 0);
    await shot('manual-response');
    await page.getByRole('button', { name: 'Finish Attempt' }).click();
    await page.waitForFunction(() => state.v2SaveStatus === 'queued');
    assert.deepEqual(await page.evaluate(() => {
      const summary = state.v2Attempt.summary();
      return [summary.manualCompleted, summary.automaticTotal];
    }), [1, 0]);

    await start('written');
    const action = page.locator('#v2-help-action');
    await action.getByRole('button', { name: 'Get help', exact: true }).waitFor();
    await page.getByRole('textbox', { name: 'Your answer' }).fill('It divides by two.');
    await page.getByRole('button', { name: 'Show model answer', exact: true }).click();
    const guide = page.locator('#v2-question-guide');
    await guide.getByRole('heading', { name: 'Januda Ayya · Explanation' }).waitFor();
    await guide.getByText('Two is divisible by two with a remainder of zero.').waitFor();
    assert.equal(await page.locator('#v2-question-visual').isVisible(), false);
    await shot('written-explanation');
    await page.getByRole('button', { name: 'Partially correct', exact: true }).click();
    assert.match(await page.locator('.mq-result').textContent(), /Partially correct/);
    assert.equal(await page.getByRole('button', { name: 'Finish Attempt' }).isEnabled(), true);
    await start('written', 'exam');
    assert.equal(await page.locator('#v2-question-visual').isVisible(), false);
    assert.equal(await action.getByRole('button', { name: 'Explanation' }).count(), 0);
    assert.deepEqual(errors, []);
    console.log(`PASS nine live V2 question types and written explanation ${width}×${height}`);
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
    for (const viewport of [[1440, 900], [1024, 768], [390, 844], [360, 800]]) {
      await review(browser, ...viewport);
      await reviewLayout(browser, ...viewport);
      await reviewFlags(browser, ...viewport);
    }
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
    assert.equal(await page.locator('#v2-question-guide > *, #v2-help-action > *').count(), 0);
    console.log('PASS V2 inline fallback when React cannot load');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
