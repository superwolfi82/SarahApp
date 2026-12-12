// Plays every game to the end in a real browser on a tablet-sized and a phone-sized screen.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { serve } from '../tools/serve.mjs';
import { GAMES } from '../js/games.js';

const { chromium, devices } = createRequire(import.meta.url)('playwright');
let BASE;
let server;
let browser;

before(async () => {
  server = await serve(0); // any free port
  BASE = `http://localhost:${server.address().port}/?fast`;
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
  server?.close();
});

async function openPage(device) {
  const context = await browser.newContext({ ...devices[device] });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(BASE);
  return { page, errors, context };
}

async function playToEnd(page, id) {
  await page.goto(`${BASE}#/play/${id}`);
  for (let step = 0; step < 200; step++) {
    if (await page.locator('.celebrate').isVisible()) return;
    if (id === 'memory') {
      const closed = page.locator('.card:not(.open)');
      if (await closed.count()) {
        const pair = await closed.first().getAttribute('data-pair');
        const twins = await page.locator(`.card:not(.open)[data-pair="${pair}"]`).elementHandles();
        for (const card of twins) await card.click();
      }
    } else {
      // Tap a wrong answer first (if any) to exercise the "not yet" path, then the right one.
      // Wait for the next task or the end-of-round celebration, whichever comes first.
      await page.locator('.choice[data-answer], .celebrate').first().waitFor();
      if (await page.locator('.celebrate').isVisible()) return;
      const wrong = page.locator('.choice:not([data-answer])');
      if (step % 2 === 0 && (await wrong.count())) await wrong.first().click();
      await page.locator('.choice[data-answer]').click();
    }
    await page.waitForTimeout(150);
  }
  assert.fail(`${id}: no celebration after playing`);
}

for (const device of ['iPad (gen 7)', 'iPhone 13']) {
  test(`home shows every game and an empty garden (${device})`, async () => {
    const { page, errors, context } = await openPage(device);
    assert.equal(await page.locator('.tile').count(), GAMES.length);
    await page.locator('.garden').waitFor();
    assert.deepEqual(errors, []);
    await context.close();
  });

  test(`every game can be played to the end and grows a flower (${device})`, async () => {
    const { page, errors, context } = await openPage(device);
    for (const g of GAMES) {
      await playToEnd(page, g.id);
      await page.getByRole('button', { name: /Start|Home/ }).last().click();
    }
    await page.locator('.garden').waitFor();
    assert.equal(await page.locator('.garden .flower').count(), GAMES.length);
    assert.deepEqual(errors, []);
    await context.close();
  });
}

test('language switch changes the UI', async () => {
  const { page, context } = await openPage('iPad (gen 7)');
  const before = await page.locator('.title').textContent();
  await page.locator('.icon-btn.lang').click();
  const afterText = await page.locator('.title').textContent();
  assert.notEqual(before, afterText);
  await context.close();
});

test('works offline after the first visit', async () => {
  const { page, context, errors } = await openPage('iPad (gen 7)');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.reload();
  assert.equal(await page.locator('.tile').count(), GAMES.length);
  await page.locator('.tile').first().click();
  await page.locator('.choice').first().waitFor();
  assert.deepEqual(errors, []);
  await context.close();
});

test('parents area opens only on a long press', async () => {
  const { page, context } = await openPage('iPad (gen 7)');
  const btn = page.locator('.parents-btn');
  await btn.click();
  assert.ok(!page.url().includes('parents'), 'short tap must not open parents area');
  await btn.hover();
  await page.mouse.down();
  await page.waitForTimeout(1400);
  await page.mouse.up();
  await page.locator('.parent-game').first().waitFor();
  assert.equal(await page.locator('.parent-game').count(), GAMES.length);
  await context.close();
});
