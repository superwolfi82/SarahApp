// Fast checks that need no browser: registry, translations, specs, versioning.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { GAMES } from '../js/games.js';
import { STRINGS, LANGS } from '../js/i18n.js';
import { VERSION } from '../js/version.js';
import { shuffle, sampleWith } from '../js/util.js';
import { makePuzzle, shortestPath } from '../games/robot/game.js';
import { makeTask, result } from '../games/math/game.js';
import { makeEdges, piecePath, GRIDS, COUNTS } from '../games/puzzle/game.js';
import { SCENES } from '../games/puzzle/scenes.js';
import { makePattern } from '../games/patterns/game.js';
import { makeTune, ANIMALS } from '../games/orchestra/game.js';
import { ITEMS, WEATHER } from '../games/weather/game.js';

const root = new URL('..', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

test('every game follows the game contract', () => {
  const ids = new Set();
  for (const g of GAMES) {
    assert.match(g.id, /^[a-z][a-z0-9-]*$/, `bad id ${g.id}`);
    assert.ok(!ids.has(g.id), `duplicate id ${g.id}`);
    ids.add(g.id);
    assert.ok(g.icon, `${g.id}: icon`);
    assert.ok(g.color, `${g.id}: color`);
    assert.equal(typeof g.start, 'function', `${g.id}: start()`);
    for (const field of ['title', 'skills', 'mindset']) {
      for (const lang of LANGS) assert.ok(g[field]?.[lang], `${g.id}: ${field}.${lang} missing`);
    }
  }
});

test('every game has a spec and every spec has a game folder', () => {
  const specs = readdirSync(new URL('docs/specs/', root)).filter((f) => /^\d{3}-.+\.md$/.test(f) && !f.startsWith('000'));
  for (const g of GAMES) {
    const spec = specs.find((f) => f.slice(4, -3) === g.id);
    assert.ok(spec, `docs/specs/NNN-${g.id}.md missing`);
    assert.match(read(`docs/specs/${spec}`), /Status:\s*(Approved|Released)/, `${spec} must be Approved or Released`);
  }
  for (const f of specs) {
    const id = f.slice(4, -3);
    const status = read(`docs/specs/${f}`).match(/Status:\s*(\w+)/)?.[1];
    if (status === 'Released') assert.ok(GAMES.some((g) => g.id === id), `${f} is Released but not registered in js/games.js`);
  }
});

test('all game folders are registered', () => {
  const folders = readdirSync(new URL('games/', root), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  for (const f of folders) assert.ok(GAMES.some((g) => g.id === f), `games/${f} is not registered in js/games.js`);
});

test('German and English UI strings match', () => {
  const [a, b] = LANGS.map((l) => STRINGS[l]);
  assert.deepEqual(Object.keys(a).sort(), Object.keys(b).sort());
  for (const k of Object.keys(a)) {
    assert.equal(Array.isArray(a[k]), Array.isArray(b[k]), `${k}: one is a list, one is not`);
    if (Array.isArray(a[k])) assert.ok(a[k].length && b[k].length, `${k}: empty list`);
  }
});

test('version is the same in package.json, js/version.js and CHANGELOG.md', () => {
  assert.equal(JSON.parse(read('package.json')).version, VERSION);
  const top = read('CHANGELOG.md').match(/^## \[?(\d+\.\d+\.\d+)/m)?.[1];
  assert.equal(top, VERSION, 'newest CHANGELOG entry must match the version');
});

test('service worker precaches every app file and has the current version', () => {
  const sw = read('sw.js');
  assert.equal(sw.match(/const VERSION = '([^']+)'/)?.[1], VERSION, 'sw.js VERSION must match js/version.js');
  const listed = new Set([...sw.matchAll(/^\s+'([^']+)',$/gm)].map((m) => m[1]));
  const walk = (dir) => readdirSync(new URL(dir, root), { withFileTypes: true })
    .flatMap((d) => (d.isDirectory() ? walk(`${dir}${d.name}/`) : [`${dir}${d.name}`]));
  const files = ['index.html', 'manifest.webmanifest', ...['assets/', 'css/', 'js/', 'games/'].flatMap(walk)];
  for (const f of files) assert.ok(listed.has(f), `${f} is missing from PRECACHE in sw.js`);
  for (const f of listed) if (f !== './') assert.ok(existsSync(new URL(f, root)), `sw.js lists ${f}, which does not exist`);
});

test('helpers: shuffle keeps items, sampleWith includes the target', () => {
  const list = [1, 2, 3, 4, 5, 6];
  assert.deepEqual(shuffle(list).sort(), list);
  for (let i = 0; i < 50; i++) {
    const s = sampleWith(list, 4, 3);
    assert.equal(s.length, 3);
    assert.ok(s.includes(4));
    assert.equal(new Set(s).size, 3);
  }
});

test('no game module needs the DOM at import time', () => {
  // Importing above already succeeded in Node, which has no DOM. This test documents the rule.
  assert.ok(existsSync(new URL('js/games.js', root)));
});

test('robot: every generated puzzle is solvable with the expected number of steps', () => {
  const levels = [{ size: 4, rocks: 0, min: 2, max: 3 }, { size: 5, rocks: 0, min: 4, max: 5 }, { size: 5, rocks: 5, min: 5, max: 8 }];
  for (const cfg of levels) {
    for (let i = 0; i < 100; i++) {
      const p = makePuzzle(cfg);
      assert.ok(p.path.length >= cfg.min && p.path.length <= cfg.max);
      assert.equal(p.rocks.size, cfg.rocks);
      assert.deepEqual(shortestPath(p.size, p.rocks, p.start, p.goal), p.path);
    }
  }
});

test('plus & minus: results stay between 0 and 10, easy level only adds up to 5', () => {
  for (const level of [1, 2, 3]) {
    for (let i = 0; i < 300; i++) {
      const t = makeTask(level);
      const r = result(t);
      assert.ok(r >= 0 && r <= 10, JSON.stringify(t));
      assert.ok(t.a >= 1 && t.b >= 1, JSON.stringify(t));
      if (level === 1) assert.ok(t.op === 'plus' && r <= 5, JSON.stringify(t));
      if (t.op === 'minus') assert.ok(r >= 1, JSON.stringify(t));
    }
  }
});

test('puzzle: 9 to 48 pieces, outer edges flat, neighbours fit together', () => {
  for (const [cols, rows] of Object.values(GRIDS)) {
    const edges = makeEdges(cols, rows);
    assert.equal(edges.v.length * (edges.v[0].length + 1), cols * rows);
    const paths = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) paths.push(piecePath(c, r, cols, rows, edges));
    assert.equal(paths.length, cols * rows);
    // Each inner side has a tab (4 curve commands: 2 per tab), outer sides are straight.
    const curves = (p) => (p.match(/C/g) || []).length;
    const innerSides = (c, r) => [r > 0, c < cols - 1, r < rows - 1, c > 0].filter(Boolean).length;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) assert.equal(curves(paths[r * cols + c]), 2 * innerSides(c, r));
    // The bottom side of a piece and the top side of the piece below are the same curve.
    const coords = (p) => p.match(/-?\d+\.?\d*/g).map(Number);
    const top = coords(paths[cols]).slice(2, 16); // piece (0,1): first side after M
    const bottomOfAbove = coords(paths[0]);
    for (let i = 0; i < top.length; i += 2) {
      assert.ok(bottomOfAbove.some((v, j) => j % 2 === 0 && Math.abs(v - top[i]) < 0.2 && Math.abs(bottomOfAbove[j + 1] - top[i + 1]) < 0.2),
        `point ${top[i]},${top[i + 1]} of the lower piece is not on the upper piece`);
    }
  }
});

test('puzzle: every piece count has a grid of that size, every picture has texts in both languages', () => {
  for (const n of COUNTS.flat()) assert.equal(GRIDS[n][0] * GRIDS[n][1], n);
  for (const scene of SCENES) {
    for (const key of ['name', 'obj', 'cheer', 'fact']) for (const lang of LANGS) assert.ok(scene[key]?.[lang], `${key}.${lang}`);
    assert.match(scene.draw('t'), /<rect/);
  }
});

test('patterns: repeat the unit at least twice, the gap is never in the first unit', () => {
  for (const level of [1, 2, 3]) {
    for (let i = 0; i < 300; i++) {
      const { unit, seq, hole } = makePattern(level);
      assert.ok(seq.length >= 2 * unit.length + 1 && seq.length <= 10, seq.join(''));
      seq.forEach((l, k) => assert.equal(l, unit[k % unit.length]));
      assert.ok(hole >= unit.length && hole < seq.length, `${seq.join('')} hole ${hole}`);
      if (level < 3) assert.equal(hole, seq.length - 1);
    }
  }
});

test('orchestra: tunes have the right length and no animal twice in a row', () => {
  for (const n of [2, 3, 4]) {
    for (let i = 0; i < 200; i++) {
      const tune = makeTune(n);
      assert.equal(tune.length, n);
      tune.forEach((a, k) => { assert.ok(ANIMALS[a]); if (k) assert.notEqual(a, tune[k - 1]); });
    }
  }
});

test('weather: every thing belongs to a weather and every weather has a thing', () => {
  for (const item of ITEMS) assert.ok(WEATHER[item.w], item.icon);
  for (const w of Object.keys(WEATHER)) assert.ok(ITEMS.some((i) => i.w === w), w);
});
