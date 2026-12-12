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

async function playToEnd(page, id, { navigate = true } = {}) {
  if (navigate) await page.goto(`${BASE}#/play/${id}`);
  for (let step = 0; step < 200; step++) {
    if (await page.locator('.celebrate').isVisible()) return;
    if (id === 'puzzle') {
      // Pick a picture (a different one each time), then tap a piece and tap its place on the board.
      const pics = page.locator('.pic-btn');
      if (await pics.count()) { await pics.nth(step % 6).click(); continue; }
      const piece = page.locator('.puzzle-tray .puzzle-piece').first();
      if (await piece.count()) {
        const [c, r] = [Number(await piece.getAttribute('data-col')), Number(await piece.getAttribute('data-row'))];
        const cols = Number(await page.evaluate(() => Math.max(...[...document.querySelectorAll('.puzzle-piece')].map((p) => +p.dataset.col)) + 1));
        const rows = Number(await page.evaluate(() => Math.max(...[...document.querySelectorAll('.puzzle-piece')].map((p) => +p.dataset.row)) + 1));
        await piece.click();
        const box = await page.locator('.puzzle-board').boundingBox();
        await page.locator('.puzzle-board').click({ position: { x: ((c + 0.5) / cols) * box.width, y: ((r + 0.5) / rows) * box.height } });
      } else {
        await page.waitForTimeout(150); // last piece placed – the celebration follows
      }
      continue;
    }
    if (id === 'robot') {
      const board = page.locator('.robot-board');
      const puzzle = await board.getAttribute('data-puzzle');
      for (const d of await board.getAttribute('data-solution')) await page.locator(`.arrow-btn[data-dir="${d}"]`).click();
      await page.locator('.go-btn').click();
      await page.waitForFunction((p) => document.querySelector('.celebrate')
        || document.querySelector('.robot-board')?.dataset.puzzle !== p, puzzle);
    } else if (id === 'memory') {
      const closed = page.locator('.card:not(.open)');
      if (await closed.count()) {
        const pair = await closed.first().getAttribute('data-pair');
        const twins = await page.locator(`.card:not(.open)[data-pair="${pair}"]`).elementHandles();
        for (const card of twins) await card.click();
      }
    } else {
      // Tap a wrong answer first (if any) to exercise the "not yet" path, then the right one.
      // Games with a timer (breathing, teeth) start with a button, then run by themselves.
      if (await page.locator('.start-btn').isVisible()) await page.locator('.start-btn').click();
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

test('choose the challenge: every game can be played on the tricky level and grows a tree', async () => {
  const { page, errors, context } = await openPage('iPad (gen 7)');
  await page.evaluate((ids) => localStorage.setItem('spielgarten.v1', JSON.stringify({
    sound: true, flowers: 0, trees: 0, tries: {}, levels: {}, plays: Object.fromEntries(ids.map((id) => [id, 5])),
  })), GAMES.map((g) => g.id));
  await page.reload();
  for (const g of GAMES) {
    await page.goto(`${BASE}#/play/${g.id}`);
    await page.locator('.level-btn[data-level="3"]').click();
    await playToEnd(page, g.id, { navigate: false });
    await page.getByRole('button', { name: /Start|Home/ }).last().click();
  }
  await page.locator('.garden').waitFor();
  assert.equal(await page.locator('.garden .tree').count(), GAMES.length);
  // The last choice is remembered and highlighted next time.
  await page.goto(`${BASE}#/play/${GAMES[0].id}`);
  assert.equal(await page.locator('.level-btn.last').getAttribute('data-level'), '3');
  assert.deepEqual(errors, []);
  await context.close();
});

test('puzzle: a piece can be dragged to its place, a wrong place gives a hint', async () => {
  const { page, errors, context } = await openPage('iPad (gen 7)');
  await page.goto(`${BASE}#/play/puzzle`);
  await page.locator('.pic-btn').nth(3).click(); // the ocean, 9 pieces (easy)
  const board = page.locator('.puzzle-board');
  const box = await board.boundingBox();
  const piece = page.locator('.puzzle-tray .puzzle-piece').first();
  const [c, r] = [Number(await piece.getAttribute('data-col')), Number(await piece.getAttribute('data-row'))];
  // Wrong place first (the opposite corner cell), then the right place – both by dragging.
  const drag = async (cx, cy) => {
    const p = await piece.boundingBox();
    await page.mouse.move(p.x + p.width / 2, p.y + p.height / 2);
    await page.mouse.down();
    await page.mouse.move(p.x + p.width / 2 + 20, p.y + p.height / 2 + 20, { steps: 3 });
    await page.mouse.move(box.x + ((cx + 0.5) / 3) * box.width, box.y + ((cy + 0.5) / 3) * box.height, { steps: 8 });
    await page.mouse.up();
  };
  await drag(2 - c === c ? (c + 1) % 3 : 2 - c, r);
  assert.equal(await page.locator('.puzzle-board .puzzle-piece.in-place').count(), 0);
  await drag(c, r);
  assert.equal(await page.locator('.puzzle-board .puzzle-piece.in-place').count(), 1);
  assert.deepEqual(errors, []);
  await context.close();
});

test('puzzle: the tricky level offers 24, 35 or 48 pieces', async () => {
  const { page, errors, context } = await openPage('iPhone 13');
  await page.evaluate(() => localStorage.setItem('spielgarten.v1', JSON.stringify({ lang: 'de', sound: true, flowers: 0, trees: 0, tries: {}, levels: {}, plays: { puzzle: 5 } })));
  await page.reload();
  await page.goto(`${BASE}#/play/puzzle`);
  await page.locator('.level-btn[data-level="3"]').click();
  assert.deepEqual(await page.locator('.count-btn').evaluateAll((b) => b.map((x) => +x.dataset.count)), [24, 35, 48]);
  await page.locator('.count-btn[data-count="48"]').click();
  await page.locator('.pic-btn').nth(5).click();
  await page.locator('.puzzle-tray .puzzle-piece').first().waitFor();
  assert.match(await page.locator('.puzzle-counter').textContent(), /48/);
  assert.equal(await page.locator('.puzzle-tray .puzzle-piece').count(), 8);
  assert.deepEqual(errors, []);
  await context.close();
});

test('robot: a wrong arrow bumps, is marked and can be removed', async () => {
  const { page, errors, context } = await openPage('iPad (gen 7)');
  await page.goto(`${BASE}#/play/robot`);
  // Walk off the board in a direction the shortest path never uses (so the flower can't be on the way).
  const solution = await page.locator('.robot-board').getAttribute('data-solution');
  const away = ['U', 'D', 'L', 'R'].find((d) => !solution.includes(d));
  for (let i = 0; i < 5; i++) await page.locator(`.arrow-btn[data-dir="${away}"]`).click();
  await page.locator('.go-btn').click();
  await page.locator('.chip.bump').waitFor();
  const before = await page.locator('.chip:not(.empty)').count();
  await page.locator('.go-btn:not([disabled])').waitFor();
  await page.locator('.chip.bump').click();
  assert.equal(await page.locator('.chip:not(.empty)').count(), before - 1);
  assert.deepEqual(errors, []);
  await context.close();
});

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
