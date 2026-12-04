const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.MORA_PLAYWRIGHT_MODULE ??
  path.join(process.env.USERPROFILE, '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright-core'));

const url = 'http://127.0.0.1:4276/account-you.html';
const output = '.local-reports/account-you-preview';
const viewports = [[1440, 900], [1246, 774], [1024, 768], [390, 844], [360, 800]];

async function review(browser, [width, height]) {
  const mobile = width < 500;
  const viewport = [width, height];
  const context = await browser.newContext({
    viewport: { width, height }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile,
    reducedMotion: width === 360 ? 'reduce' : 'no-preference'
  });
  const page = await context.newPage();
  const failures = [];
  page.on('pageerror', error => failures.push(error.message));
  await page.route('**/*', route => {
    const address = new URL(route.request().url());
    if (address.origin === new URL(url).origin) return route.continue();
    failures.push(`External preview request to ${address.origin}`);
    return route.abort();
  });

  const shots = [];
  const button = (name) => page.getByRole('button', { name, exact: true });
  const formButton = (name) => page.locator('form').getByRole('button', { name, exact: true });
  const scrollTo = (locator) => locator.evaluate(el => {
    el.scrollIntoView({ block: 'start' });
    window.scrollBy(0, -32);
  });
  const capture = async (surface, state) => {
    const observations = await page.evaluate(async () => {
      const loaded = await document.fonts.load('400 16px "Mora Inter"');
      return {
        canvas: getComputedStyle(document.body).backgroundColor === 'rgb(255, 255, 255)' ? '#FFFFFF' : 'other',
        uiFont: getComputedStyle(document.body).fontFamily.split(',')[0].replaceAll('"', ''),
        fontLoaded: loaded.length > 0 && loaded.every(face => face.status === 'loaded'),
        noPageOverflow: document.documentElement.scrollWidth <= window.innerWidth,
      };
    });
    assert.equal(observations.canvas, '#FFFFFF');
    assert.equal(observations.fontLoaded, true);
    assert.equal(observations.noPageOverflow, true, `${surface}/${state} overflows at ${width}`);
    const file = `${output}/${surface}-${state}-${width}x${height}.png`;
    await page.screenshot({ path: file, animations: 'disabled' });
    shots.push({ surface, state, viewport, file, observations });
  };

  try {
    await page.goto(url);
    await page.getByRole('heading', { name: 'Welcome back' }).waitFor();
    await capture('account', 'ready');
    await page.getByLabel('Email', { exact: true }).fill('student@example.test');
    await page.getByLabel('Password', { exact: true }).fill('incorrect-demo');
    await button('Show password').click();
    assert.equal(await page.getByLabel('Password', { exact: true }).getAttribute('type'), 'text');
    await button('Hide password').click();
    await formButton('Sign in').click();
    await page.getByRole('alert').filter({ hasText: 'mora-demo' }).waitFor();
    await capture('account', 'error');
    await button('Forgot password?').click();
    await formButton('Send reset link').click();
    await formButton('Please wait…').waitFor();
    assert.equal(await formButton('Please wait…').isDisabled(), true);
    await capture('account', 'loading');
    await page.getByRole('status').filter({ hasText: 'No email was sent' }).waitFor();
    await button('Back to sign in').click();
    await button('Create account').first().click();
    const batch = page.getByLabel('Your intake batch');
    assert.equal(await batch.inputValue(), '');
    await batch.selectOption('Batch 23');
    await page.getByLabel('Display name', { exact: true }).fill('Preview Student');
    await page.getByLabel('Password', { exact: true }).fill('mora-demo');
    await capture('account', 'form-dialog');
    await formButton('Create account').click();
    await page.getByText('Preview Student', { exact: true }).waitFor();
    await page.getByText('Batch 23', { exact: true }).first().waitFor();

    await capture('you', 'ready');
    assert.equal(await page.locator('[data-flag-preview]').count(), 3);
    assert.equal(await page.getByText('Q4', { exact: true }).count(), 0);
    await button('Detailed view').click();
    const flags = page.getByRole('dialog', { name: 'Flagged questions' });
    await flags.getByRole('heading', { name: /All flagged questions \(5\)/ }).waitFor();
    await flags.getByText('Q5', { exact: true }).waitFor();
    await capture('you', 'flags');
    await page.keyboard.press('Escape');
    await flags.waitFor({ state: 'hidden' });

    const activity = page.getByRole('region', { name: 'Learning activity' });
    const smartPractice = page.getByRole('region', { name: 'Most Attention Needed' });
    const cards = await page.locator('.you-overview > section').evaluateAll(sections =>
      sections.map(section => {
        const { top, bottom } = section.getBoundingClientRect();
        const { borderTopWidth, borderRadius } = getComputedStyle(section);
        return { top, bottom, borderTopWidth, borderRadius };
      })
    );
    assert.equal(cards.length, 3);
    for (const [index, card] of cards.entries()) {
      assert.equal(card.borderTopWidth, '2px');
      assert.equal(card.borderRadius, '24px');
      if (index > 0) assert.ok(card.top - cards[index - 1].bottom >= 24);
    }
    const firstMeter = smartPractice.getByRole('meter').first();
    assert.equal(await smartPractice.getByRole('meter').count(), 4);
    assert.equal(await firstMeter.getAttribute('aria-valuetext'), '38%');
    const track = await firstMeter.boundingBox();
    assert.ok(track && track.width > 112, `Smart Practice meter is too short at ${width}`);
    const firstDescription = smartPractice.getByText(/^Repeatedly missed in untimed/);
    const descriptionLines = await firstDescription.evaluate(el =>
      Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight))
    );
    assert.ok(mobile ? descriptionLines >= 2 : descriptionLines === 2,
      `Smart Practice description spans ${descriptionLines} lines at ${width}`);
    await scrollTo(smartPractice);
    await capture('you', 'smart-practice-card');
    await scrollTo(firstDescription);
    await capture('you', 'smart-practice');
    await scrollTo(activity);
    await capture('you', 'activity-card');

    for (const period of ['Month', 'Year', 'All time', 'Week']) {
      const toggle = activity.getByRole('button', { name: period, exact: true });
      await toggle.click();
      assert.equal(await toggle.getAttribute('aria-pressed'), 'true');
    }
    const bar = activity.getByRole('button', { name: /\d+ questions, \d+% correct/ }).nth(1);
    if (mobile) {
      await bar.tap();
      assert.equal(await bar.getAttribute('aria-pressed'), 'true');
    } else {
      await bar.hover();
      await activity.getByText(/Qs/).waitFor();
      await page.mouse.move(2, 2);
      await bar.focus();
      assert.equal(await bar.evaluate(el => document.activeElement === el), true);
    }
    await activity.getByText(/Qs/).waitFor();
    await capture('you', 'period-change');

    await button('Modules & Papers').click();
    const archive = page.getByRole('region', { name: 'Past paper archive' });
    await archive.waitFor();
    await capture('you', 'modules');
    const csMastery = button('Show Computer Science module mastery');
    const csCoverage = csMastery.locator('progress');
    assert.equal(await csCoverage.getAttribute('aria-valuetext'), '75 of 80 questions covered');
    assert.equal(await csCoverage.evaluate(el => el.position), 75 / 80);
    const mechanicsMastery = button('Show Mechanics module mastery');
    assert.equal(await mechanicsMastery.locator('progress').count(), 0);
    await mechanicsMastery.getByText('Coverage unavailable').waitFor();
    await scrollTo(archive);
    await archive.getByText('Score 65%', { exact: true }).waitFor();
    await capture('you', 'papers');
    await archive.getByRole('button', { name: 'Review', exact: true }).first().click();
    await page.getByText(/^Preview action: CS1033/).waitFor();
    const mastery = page.getByRole('button', { name: /Show .* module mastery/ }).first();
    await mastery.focus();
    await page.keyboard.press('Enter');
    const moduleDetail = page.getByRole('dialog', { name: 'Module mastery' });
    await moduleDetail.getByRole('progressbar', { name: /question coverage/ }).waitFor();
    await capture('you', 'module-detail');
    await page.keyboard.press('Escape');
    await mechanicsMastery.click();
    await moduleDetail.getByText('Coverage unavailable').waitFor();
    assert.equal(await moduleDetail.getByRole('progressbar').count(), 0);
    await page.keyboard.press('Escape');
    await button('Leaderboards').click();
    await button('Semester All-Time').click();
    await page.getByText(/Batch 23 · Sem 1 standings/).waitFor();
    await button('Most Active').click();
    await page.getByRole('heading', { name: 'Milestones' }).waitFor();
    const firstPlace = await page.locator('[data-place="1"]').boundingBox();
    const secondPlace = await page.locator('[data-place="2"]').boundingBox();
    assert.ok(firstPlace && secondPlace);
    assert.ok(mobile ? firstPlace.y < secondPlace.y : firstPlace.x > secondPlace.x);
    await capture('you', 'leaderboards');
    const batchBadges = page.locator('.you-batch-badge');
    assert.equal(await batchBadges.count(), 6);
    for (const badge of await batchBadges.all()) {
      assert.equal(await badge.textContent(), 'B23');
      assert.equal(await badge.evaluate(el => getComputedStyle(el).fontSize), '12px');
    }
    await scrollTo(page.getByText('Top 15% Honour Zone', { exact: true }));
    await capture('you', 'standings');

    await button('Sign-in design').click();
    await page.getByLabel('Email', { exact: true }).fill('student@example.test');
    await page.getByLabel('Password', { exact: true }).fill('mora-demo');
    await formButton('Sign in').click();
    await page.getByText('Demo Student', { exact: true }).waitFor();

    if (width === 1440) {
      for (const [fixture, state, message] of [
        ['empty', 'empty', 'No learning activity in this period.'],
        ['error', 'error', 'Learning activity couldn’t load.'],
        ['manual', 'manual-only', '3 written responses completed']
      ]) {
        await page.goto(`${url}?view=you&activity=${fixture}`);
        await page.getByText(message, { exact: true }).scrollIntoViewIfNeeded();
        await capture('you', state);
        if (fixture === 'error') {
          await button('Retry activity').click();
          await page.getByRole('region', { name: 'Learning activity' }).getByText('Questions solved').waitFor();
        }
      }
    }
    assert.deepEqual(failures, []);
    console.log(`Brave ${width}×${height}: sign-in, recovery, sign-up, flags, activity, modules and leaderboards passed`);
    return shots;
  } finally {
    await context.close();
  }
}

(async () => {
  fs.mkdirSync(output, { recursive: true });
  const browser = await chromium.launch({
    executablePath: process.env.MORA_BRAVE_PATH ?? 'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe',
    headless: true,
  });
  try {
    const captures = [];
    for (const viewport of viewports) captures.push(...await review(browser, viewport));
    fs.writeFileSync(`${output}/browser-observations.json`, JSON.stringify(captures, null, 2));
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
