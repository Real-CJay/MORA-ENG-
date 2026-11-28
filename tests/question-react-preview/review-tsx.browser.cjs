const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.MORA_PLAYWRIGHT_MODULE ??
  path.join(process.env.USERPROFILE, '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright-core'));
const output = process.env.MORA_TSX_CAPTURE_DIR ?? '.local-reports/tsx-question-player';
const origin = 'http://127.0.0.1:4276';
fs.mkdirSync(output, { recursive: true });

async function review(browser, width, height) {
  const phone = width < 500;
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: phone, hasTouch: phone });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => {
    if (!request.url().startsWith(origin)) errors.push('Unexpected external request');
  });
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => { throw new Error('Unexpected preview storage write'); };
    indexedDB.open = () => { throw new Error('Unexpected preview IndexedDB access'); };
  });
  const shot = async name => {
    await page.waitForTimeout(380);
    await page.screenshot({ path: `${output}/${name}-${width}x${height}.png`, animations: 'disabled' });
  };
  const button = name => page.getByRole('button', { name, exact: typeof name === 'string' });
  const flag = button('Flag question for review');
  const sampleMenu = page.getByRole('combobox', { name: 'Select a sample' });
  const activate = async (control, key = 'Enter') => {
    if (phone) await control.tap();
    else { await control.focus(); await page.keyboard.press(key); }
  };
  const tool = page.locator('.question-visual');
  const guide = page.locator('#januda-guide');
  const openVisual = async () => {
    assert.equal(await tool.count(), 0);
    await activate(button('Explanation'));
    await tool.waitFor();
    assert.equal(await guide.locator('.question-visual').count(), 0);
  };
  const showVisual = () => tool.evaluate(el => {
    const scroll = el.closest('.paper-scroll');
    scroll.scrollTop += el.getBoundingClientRect().top - scroll.getBoundingClientRect().top - 4;
  });
  const changeSlider = async (control, fraction = .85) => {
    if (!phone) return control.press('End');
    await control.scrollIntoViewIfNeeded();
    const bounds = await control.boundingBox();
    await control.tap({ position: { x: bounds.width * fraction, y: bounds.height / 2 } });
  };
  const selectSample = async label => {
    await sampleMenu.selectOption({ label });
    await page.getByRole('heading', { name: label, exact: true }).waitFor();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  };
  const status = () => page.getByRole('status').textContent();
  try {
    await page.goto(origin + '/tsx-player.html');
    await page.getByRole('heading', { name: 'Flowchart' }).waitFor();
    await page.evaluate(() => document.fonts.ready);
    assert.ok(await page.evaluate(() => [...document.fonts].some(font => font.family === 'Mora Inter' && font.status === 'loaded')));
    const acceptedVisuals = await page.evaluate(async () => {
      const { readVisual } = await import('/src/QuestionVisuals.tsx');
      return [
        readVisual({ id: 'quadratic', constant: 4 })?.id,
        readVisual({ id: 'custom-script', source: 'document.body.remove()' }) ?? null,
        readVisual({ id: 'riemann-sum', partitions: 1000, sample: 'left' }) ?? null,
        readVisual({ id: 'register-addition', left: 128, right: 2 }) ?? null
      ];
    });
    assert.deepEqual(acceptedVisuals, ['quadratic', null, null, null]);
    assert.equal(await button('Check').isDisabled(), true);
    assert.equal(await tool.count(), 0);
    const figure = await page.locator('.figure-box').boundingBox();
    const main = await page.locator('.question-main').boundingBox();
    assert.ok(phone ? figure.y + figure.height <= main.y : figure.x + figure.width <= main.x);
    await shot('flowchart');
    assert.equal(await flag.getAttribute('aria-pressed'), 'false');
    const flagSize = await flag.boundingBox();
    assert.ok(flagSize.x >= 0 && flagSize.x + flagSize.width <= width);
    if (phone) assert.ok(flagSize.height >= 44);
    await activate(flag);
    assert.equal(await flag.getAttribute('aria-pressed'), 'true');
    assert.equal(await flag.textContent(), 'Flagged');
    assert.equal((await flag.boundingBox()).width, flagSize.width);
    await shot('flagged-question');
    await button('Next question').click();
    assert.equal(await flag.getAttribute('aria-pressed'), 'false');
    await sampleMenu.selectOption({ label: 'Flowchart · Flagged' });
    assert.equal(await flag.getAttribute('aria-pressed'), 'true');
    await activate(flag);
    assert.equal(await flag.getAttribute('aria-pressed'), 'false');
    assert.equal(await sampleMenu.getByRole('option', { name: 'Flowchart · Flagged', exact: true }).count(), 0);
    await button(/Enlarge figure/).click();
    await page.getByRole('dialog', { name: 'Enlarged figure' }).waitFor();
    await page.keyboard.press('Escape');
    assert.equal(await page.getByRole('dialog').count(), 0);
    await activate(button('Get help'));
    await guide.getByText('Follow the arrows from Start.').waitFor();
    assert.equal(await guide.locator('.walkthrough').count(), 0);
    assert.equal(await button('Explanation').count(), 0);
    await activate(button('Show Hint 2'));
    await guide.getByText('The process step doubles the current value.').waitFor();
    await shot('hints-before-check');
    await button('Close guide').click();
    assert.equal(await button('Get help').evaluate(el => document.activeElement === el), true);
    const wrong = page.getByRole('radio', { name: '4', exact: true });
    if (phone) await wrong.tap();
    else { await wrong.focus(); await page.keyboard.press('Space'); }
    assert.equal(await wrong.isChecked(), true);
    assert.equal(await page.locator('.choice[data-state=selected]').count(), 1);
    await shot('selected');
    await button('Get help').click();
    assert.equal(await button('Show Hint 2').count(), 0);
    await button('Check').click();
    assert.equal(await status(), 'Not quite');
    assert.equal(await page.locator('.choice[data-state=wrong]').count(), 1);
    assert.equal(await page.locator('.choice[data-state=correct]').count(), 1);
    await guide.getByText('The flowchart doubles the input, then prints the result.', { exact: false }).waitFor();
    assert.equal(await guide.locator('.hint-area').count(), 0);
    assert.equal(await button('Get help').count(), 0);
    await shot('explanation-after-check');
    await button('Close guide').click();
    assert.equal(await button('Explanation').evaluate(el => document.activeElement === el), true);
    await button(/Try again/).click();
    assert.equal(await button('Check').isDisabled(), true);
    await page.getByRole('radio', { name: '8', exact: true }).check();
    await button('Check').click();
    assert.equal(await status(), 'Correct');
    await shot('correct');
    await activate(flag);

    await selectSample('Written response');
    await page.getByRole('textbox', { name: 'Your answer' }).fill('An insulating jacket limits current flow and needs enough flexibility for the cable.');
    await button('Submit response').click();
    assert.equal(await status(), 'Awaiting review');
    await button(/Finish/).click();
    await page.getByText('0 / 1 automatically marked answers correct').waitFor();
    await button('Restart preview').click();
    assert.equal(await flag.getAttribute('aria-pressed'), 'false');
    assert.equal(await sampleMenu.getByRole('option', { name: 'Flowchart · Flagged', exact: true }).count(), 0);

    await selectSample('Large branching flowchart');
    await page.getByRole('img', { name: /At connector A/ }).waitFor();
    await shot('large-flowchart');
    await button(/Enlarge figure/).click();
    const enlarged = page.getByRole('dialog', { name: 'Enlarged figure' });
    await enlarged.getByRole('heading', { name: 'Fig. 1 · Branching Flowchart' }).waitFor();
    assert.equal(await enlarged.getByRole('img', { name: /At connector A/ }).count(), 1);
    assert.equal(await enlarged.getByRole('term').count(), 0);
    assert.ok(await enlarged.evaluate(el => el.scrollWidth <= el.clientWidth));
    await shot('large-flowchart-enlarged');
    await page.keyboard.press('Escape');
    assert.equal(await tool.count(), 0);
    await page.getByRole('radio', { name: '6', exact: true }).check();
    await button('Check').click();
    assert.equal(await status(), 'Correct');
    await openVisual();
    await tool.getByRole('heading', { name: 'Flowchart trace' }).waitFor();
    const firstStep = tool.locator('.step-position');
    const activeNode = tool.locator('[data-active=true]');
    const nextStep = button('Next step');
    assert.equal(await firstStep.textContent(), 'Step 1 of 22');
    assert.equal(await button('Previous step').getAttribute('aria-disabled'), 'true');
    const sums = [];
    for (let i = 1; i < 22; i++) {
      await activate(nextStep);
      if (await activeNode.getAttribute('data-node') === 'add') {
        sums.push(await tool.locator('.trace-values dd').last().textContent());
      }
      if (i === 19) {
        assert.equal(await tool.locator('.step-name').textContent(), 'Decision · No');
        assert.deepEqual(await tool.locator('.trace-values dd').allTextContents(), ['3', '4', '6']);
        await showVisual();
        await shot('flowchart-trace');
      }
    }
    assert.deepEqual(sums, ['1', '3', '6']);
    assert.equal(await nextStep.getAttribute('aria-disabled'), 'true');
    await activate(button('Previous step'));
    assert.equal(await activeNode.getAttribute('data-node'), 'output');
    await activate(button('Restart walkthrough'));
    assert.equal(await activeNode.getAttribute('data-node'), 'start');

    await selectSample('Equation and statements');
    assert.equal(await page.locator('.equation-box .katex-display').count(), 1);
    assert.equal(await page.locator('.statements-box li').count(), 3);
    assert.ok(await page.locator('.statements-box .katex').count() > 0);
    assert.equal(await tool.count(), 0);
    await page.getByRole('radio', { name: 'I and II', exact: true }).check();
    await button('Check').click();
    assert.equal(await status(), 'Correct');
    await openVisual();
    await tool.getByRole('heading', { name: 'Epsilon and delta' }).waitFor();
    const delta = tool.getByRole('slider', { name: 'δ (x-window)' });
    await tool.getByText(/stays within the ε band/).waitFor();
    await changeSlider(delta);
    await tool.getByText(/extends outside the ε band/).waitFor();
    await showVisual();
    await shot('epsilon-delta');
    assert.notEqual(await delta.inputValue(), '0.8');
    await selectSample('Python code output');
    assert.equal(await tool.count(), 0);
    assert.match(await page.locator('pre code').textContent(), /\n {4}return sum/);
    await page.getByRole('textbox', { name: 'Program output' }).fill('8\n4');
    await button('Check').click();
    assert.equal(await status(), 'Correct');
    await shot('python');

    await selectSample('Multiple choice');
    assert.equal(await tool.count(), 0);
    await activate(button('Get help'));
    await guide.getByText(/Rewrite the equation/).waitFor();
    assert.equal(await tool.count(), 0);
    await shot('quadratic-hints');
    await page.getByRole('checkbox', { name: '4', exact: true }).check();
    await button('Check').click();
    assert.equal(await status(), 'Not quite');
    await guide.getByRole('heading', { name: 'Official walkthrough' }).waitFor();
    await tool.getByRole('heading', { name: 'Quadratic graph' }).waitFor();
    const position = tool.getByRole('slider', { name: 'x position' });
    const startPoint = await tool.locator('.plot-point').getAttribute('cx');
    await changeSlider(position);
    assert.notEqual(await tool.locator('.plot-point').getAttribute('cx'), startPoint);
    await position.fill('2');
    await tool.getByText('x = 2.0 · y = 0.00', { exact: true }).waitFor();
    await showVisual();
    await shot('quadratic');
    await activate(button('Close guide'));
    assert.equal(await tool.count(), 0);
    await openVisual();
    await button(/Try again/).click();
    assert.equal(await tool.count(), 0);
    await page.getByRole('checkbox', { name: '−2', exact: true }).check();
    await page.getByRole('checkbox', { name: '2', exact: true }).check();
    await button('Check').click();
    assert.equal(await status(), 'Correct');
    await selectSample('Riemann sums');
    await page.getByRole('radio', { name: 'Left endpoints', exact: true }).check();
    await button('Check').click();
    assert.equal(await status(), 'Correct');
    await openVisual();
    await tool.getByText('Approximate area 0.3281').waitFor();
    const partitionSlider = tool.getByRole('slider', { name: 'Rectangles' });
    await changeSlider(partitionSlider);
    const partitions = Number(await partitionSlider.inputValue());
    assert.ok(partitions > 4);
    assert.equal(await tool.locator('.plot-rectangle').count(), partitions);
    const midpointArea = await tool.locator('.visual-result').textContent();
    await tool.getByRole('combobox', { name: 'Sample point' }).selectOption('left');
    assert.notEqual(await tool.locator('.visual-result').textContent(), midpointArea);
    await showVisual();
    await shot('riemann-sum');
    await selectSample('Numeric answers');
    assert.equal(await tool.count(), 0);
    await page.getByRole('textbox', { name: /Distance at 3 seconds/ }).fill('6');
    assert.equal(await button('Check').isDisabled(), true);
    await page.getByRole('textbox', { name: /Distance at 5 seconds/ }).fill('10.005');
    await button('Check').click();
    assert.equal(await status(), 'Correct');
    await shot('numeric');
    await selectSample('Short answer');
    await page.getByRole('textbox', { name: 'Your answer' }).fill(' Recursion ');
    await button('Check').click();
    assert.equal(await status(), 'Correct');
    await selectSample('Matching');
    const simple = page.getByRole('combobox', { name: 'Simple cubic', exact: false });
    const body = page.getByRole('combobox', { name: 'Body-centered cubic', exact: false });
    const customPicker = await simple.evaluate(el => CSS.supports('appearance', 'base-select') &&
      getComputedStyle(el).appearance === 'base-select');
    if (customPicker) {
      if (phone) await simple.tap();
      else { await simple.focus(); await page.keyboard.press('Space'); }
      await page.locator('.match-select:open').waitFor();
      await shot('matching-picker');
      await page.keyboard.press('Escape');
    }
    await simple.selectOption('one');
    await page.waitForFunction(option => option.disabled, await body.locator('option[value=one]').elementHandle());
    await body.selectOption('two');
    await button('Check').click();
    assert.equal(await status(), 'Correct');
    await shot('matching');
    await openVisual();
    await tool.getByRole('heading', { name: 'Crystal lattice' }).waitFor();
    const rotation = tool.getByRole('slider', { name: 'Rotation' });
    const center = tool.getByRole('checkbox', { name: 'Center atom' });
    await tool.locator('.lattice-view').scrollIntoViewIfNeeded();
    const originalPoint = await tool.locator('.corner-atom').first().getAttribute('cx');
    await changeSlider(rotation, .75);
    assert.notEqual(await tool.locator('.corner-atom').first().getAttribute('cx'), originalPoint);
    await activate(center, 'Space');
    assert.equal(await tool.locator('.center-atom').count(), 0);
    await activate(button('Reset view'));
    assert.equal(await rotation.inputValue(), '32');
    assert.equal(await center.isChecked(), true);
    await showVisual();
    await shot('unit-cell');
    assert.equal(await guide.locator('.lattice').count(), 0);

    await selectSample('Structured response');
    if (phone) assert.ok(await page.locator('.equation-box').evaluate(el => el.scrollWidth > el.clientWidth));
    await page.getByRole('textbox', { name: 'Your answer' }).fill('Add a layer with the next odd number of squares.');
    await button('Show model answer').click();
    assert.equal(await button(/Continue/).isDisabled(), true);
    await button('Partially correct').click();
    assert.equal(await status(), 'Self-assessed: Partially correct');
    await shot('self-mark');

    await selectSample('Register addition');
    assert.equal(await tool.count(), 0);
    await page.getByRole('radio', { name: '01001011', exact: true }).check();
    await button('Check').click();
    await openVisual();
    await button('Show carry bit').click();
    await page.getByText('1 · 01001011', { exact: true }).waitFor();
    await shot('register');

    await button('Exam Mode').click();
    await page.getByRole('radio', { name: '4', exact: true }).check();
    await button('Next question').click();
    await button('Previous question').click();
    assert.equal(await page.getByRole('radio', { name: '4', exact: true }).isChecked(), true);
    await page.getByRole('radio', { name: '8', exact: true }).check();
    assert.equal(await flag.getAttribute('aria-pressed'), 'false');
    await activate(flag);
    await button('Pause').click();
    const timer = await page.locator('.timer').textContent();
    await page.waitForTimeout(1100);
    assert.equal(await page.locator('.timer').textContent(), timer);
    assert.equal(await page.getByRole('radio', { name: '8', exact: true }).isDisabled(), true);
    assert.equal(await button('Next question').isDisabled(), true);
    assert.equal(await flag.isDisabled(), true);
    await shot('paused');
    await button('Resume').click();
    assert.equal(await page.locator('.choice[data-state=correct]').count(), 0);
    assert.equal(await button('Explanation').count(), 0);
    await shot('exam');
    await selectSample('Large branching flowchart');
    await page.getByRole('radio', { name: '6', exact: true }).check();
    assert.equal(await tool.count(), 0);
    assert.equal(await button('Explanation').count(), 0);
    await button('Get help').click();
    await guide.getByText(/Both circles marked A/).waitFor();
    assert.equal(await guide.locator('.walkthrough').count(), 0);
    await button('Close guide').click();
    await selectSample('Multiple choice');
    assert.equal(await tool.count(), 0);
    await selectSample('Written response');
    await button('Finish Paper').click();
    await page.getByText('2 / 2 automatically marked answers correct').waitFor();
    await button('Review answers').click();
    assert.equal(await page.locator('.choice[data-state=correct]').count(), 1);
    assert.equal(await flag.getAttribute('aria-pressed'), 'true');
    assert.equal(await sampleMenu.getByRole('option', { name: 'Flowchart · Flagged', exact: true }).count(), 1);
    await shot('flagged-exam-review');

    await page.emulateMedia({ reducedMotion: 'reduce' });
    assert.equal(await page.locator('.workspace').evaluate(el => getComputedStyle(el).transitionDuration.split(',').every(v => Number.parseFloat(v) < .001)), true);
    await selectSample('Large branching flowchart');
    await openVisual();
    await guide.getByText(/The Yes branch adds 1, 2, and 3/).waitFor();
    assert.equal(await guide.locator('.step-walkthrough').count(), 0);
    await activate(nextStep);
    assert.equal(await activeNode.getAttribute('data-node'), 'input');
    await shot('exam-review-trace');
    await button('Close guide').click();
    assert.equal(await tool.count(), 0);
    await selectSample('Multiple choice');
    await activate(button('Explanation'));
    await guide.getByRole('heading', { name: 'Official walkthrough' }).waitFor();
    assert.equal(await tool.count(), 0);
    assert.deepEqual(errors, []);
    console.log(`PASS nine V2 types, flags, hints and explanation visuals at ${width}×${height}`);
  } finally {
    await context.close();
  }
}

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.MORA_BRAVE_PATH ?? 'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe'
  });
  try {
    for (const size of [[1440, 900], [1024, 768], [390, 844], [360, 800]]) await review(browser, ...size);
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
