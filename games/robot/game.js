import { progressDots } from '../../js/lib/choice.js';

// First coding: lay arrow cards, press Go, the robot walks to the flower.
const DIRS = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0] };
const ARROWS = { U: '⬆️', L: '⬅️', R: '➡️', D: '⬇️' };
const WORDS = {
  de: { U: 'hoch', D: 'runter', L: 'links', R: 'rechts' },
  en: { U: 'up', D: 'down', L: 'left', R: 'right' },
};
// Easy: small board, 2–3 steps. Medium: 4–5 steps. Tricky: rocks in the way, 5–8 steps.
const LEVELS = [
  { size: 4, rocks: 0, min: 2, max: 3 },
  { size: 5, rocks: 0, min: 4, max: 5 },
  { size: 5, rocks: 5, min: 5, max: 8 },
];
const ROUNDS = 3;
const MAX_PROGRAM = 10;

const key = (p) => `${p.x},${p.y}`;
const same = (a, b) => a.x === b.x && a.y === b.y;
const randomCell = (n) => ({ x: Math.floor(Math.random() * n), y: Math.floor(Math.random() * n) });

/** Shortest path as a list of directions (breadth-first search), or null. */
export function shortestPath(size, rocks, from, to) {
  const seen = new Set([key(from)]);
  const queue = [[from, []]];
  while (queue.length) {
    const [p, path] = queue.shift();
    if (same(p, to)) return path;
    for (const [d, [dx, dy]] of Object.entries(DIRS)) {
      const q = { x: p.x + dx, y: p.y + dy };
      if (q.x < 0 || q.y < 0 || q.x >= size || q.y >= size || rocks.has(key(q)) || seen.has(key(q))) continue;
      seen.add(key(q));
      queue.push([q, [...path, d]]);
    }
  }
  return null;
}

export function makePuzzle({ size, rocks: rockCount, min, max }) {
  for (;;) {
    const start = randomCell(size);
    const goal = randomCell(size);
    if (same(start, goal)) continue;
    const rocks = new Set();
    while (rocks.size < rockCount) {
      const r = randomCell(size);
      if (!same(r, start) && !same(r, goal)) rocks.add(key(r));
    }
    const path = shortestPath(size, rocks, start, goal);
    if (path && path.length >= min && path.length <= max) return { size, start, goal, rocks, path };
  }
}

export default {
  id: 'robot',
  icon: '🤖',
  color: '#dfe7ff',
  title: { de: 'Roboter', en: 'Robot' },
  skills: {
    de: 'Erstes Programmieren: Schritte planen, Richtungen (hoch, runter, links, rechts), Fehler finden',
    en: 'First coding: planning steps, directions (up, down, left, right), finding mistakes',
  },
  mindset: {
    de: 'Fehler suchen ist normal: Der falsche Pfeil leuchtet, sie ändert nur ihn. Der 💡-Tipp wird als schlaue Hilfe gelobt.',
    en: 'Debugging is normal: the wrong arrow lights up and she changes only that one. Asking for a 💡 hint is praised.',
  },
  start(root, ctx) {
    const cfg = LEVELS[ctx.level - 1];
    const word = (d) => ctx.tr(WORDS)[d];
    const progress = progressDots(ROUNDS);
    const promptEl = ctx.el('div', { class: 'prompt' });
    const board = ctx.el('div', { class: 'robot-board' });
    const programEl = ctx.el('div', { class: 'program' });
    const arrowButtons = Object.keys(ARROWS).map((d) => ctx.el('button', {
      class: 'arrow-btn',
      'data-dir': d,
      'aria-label': word(d),
      onclick: () => add(d),
    }, ARROWS[d]));
    const goBtn = ctx.el('button', { class: 'go-btn', onclick: () => run() }, `▶️ ${ctx.tr({ de: 'Los!', en: 'Go!' })}`);
    const hintBtn = ctx.el('button', { class: 'hint-btn', 'aria-label': 'Tipp', onclick: () => hint() }, '💡');
    const controls = ctx.el('div', { class: 'robot-controls' }, ...arrowButtons, goBtn, hintBtn);
    root.append(progress.node, promptEl, board, programEl, controls);

    let done = 0;
    let puzzle;
    let program = [];
    let running = false;
    let cells = [];
    let robot;
    let hintsGiven = 0;

    const cellAt = (p) => cells[p.y * puzzle.size + p.x];
    const placeRobot = (p) => { cellAt(p).append(robot); robot.classList.remove('hop'); void robot.offsetWidth; robot.classList.add('hop'); };
    const setBusy = (busy) => { running = busy; [...arrowButtons, goBtn, hintBtn].forEach((b) => { b.disabled = busy; }); };

    function renderProgram() {
      const chips = program.map((d, i) => ctx.el('button', {
        class: 'chip',
        'aria-label': word(d),
        onclick: () => { if (running) return; program.splice(i, 1); ctx.sfx.tap(); renderProgram(); },
      }, ARROWS[d]));
      const empty = Array.from({ length: Math.max(0, puzzle.path.length - program.length) }, () => ctx.el('span', { class: 'chip empty' }));
      programEl.replaceChildren(...chips, ...empty);
    }

    function add(d) {
      if (running || program.length >= MAX_PROGRAM) return;
      program.push(d);
      ctx.sfx.tap();
      ctx.say(word(d));
      renderProgram();
    }

    function hint() {
      // Find the first step that leaves the shortest way, or else the next step to add.
      let pos = puzzle.start;
      let remaining = puzzle.path.length;
      for (let i = 0; i < program.length; i++) {
        const best = shortestPath(puzzle.size, puzzle.rocks, pos, puzzle.goal);
        const [dx, dy] = DIRS[program[i]];
        const next = { x: pos.x + dx, y: pos.y + dy };
        const after = shortestPath(puzzle.size, puzzle.rocks, next, puzzle.goal);
        const inside = next.x >= 0 && next.y >= 0 && next.x < puzzle.size && next.y < puzzle.size && !puzzle.rocks.has(key(next));
        if (!inside || !after || after.length !== remaining - 1) {
          return giveHint(best[0], ctx.tr({ de: `Schritt ${i + 1}: besser ${word(best[0])}.`, en: `Step ${i + 1}: better ${word(best[0])}.` }), i);
        }
        pos = next;
        remaining -= 1;
        if (same(pos, puzzle.goal)) break;
      }
      const best = shortestPath(puzzle.size, puzzle.rocks, pos, puzzle.goal);
      if (!best.length) return giveHint(null, ctx.tr({ de: 'Die Pfeile stimmen! Drück auf Los.', en: 'The arrows are right! Press Go.' }));
      return giveHint(best[0], ctx.tr({ de: `Als Nächstes: ${word(best[0])}.`, en: `Next: ${word(best[0])}.` }));
    }

    function giveHint(dir, text, chipIndex) {
      hintsGiven++;
      const praise = hintsGiven === 1 ? ctx.tr({ de: 'Hilfe holen ist schlau! ', en: 'Asking for help is smart! ' }) : '';
      ctx.say(praise + text);
      const btn = arrowButtons.find((b) => b.dataset.dir === dir);
      btn?.classList.remove('flash'); void btn?.offsetWidth; btn?.classList.add('flash');
      if (chipIndex != null) programEl.children[chipIndex]?.classList.add('bump');
    }

    function run() {
      if (running || !program.length) return;
      setBusy(true);
      const chips = [...programEl.querySelectorAll('.chip:not(.empty)')];
      chips.forEach((c) => c.classList.remove('bump', 'active'));
      let pos = puzzle.start;
      let i = 0;
      const reset = () => { placeRobot(puzzle.start); chips.forEach((c) => c.classList.remove('active')); setBusy(false); };

      const step = () => {
        if (i >= program.length) {
          const left = shortestPath(puzzle.size, puzzle.rocks, pos, puzzle.goal).length;
          ctx.wrong(robot, ctx.tr({
            de: `Fast! Der Roboter braucht noch ${left} ${left === 1 ? 'Schritt' : 'Schritte'}.`,
            en: `Almost! The robot needs ${left} more ${left === 1 ? 'step' : 'steps'}.`,
          }));
          ctx.later(reset, 1600);
          return;
        }
        const [dx, dy] = DIRS[program[i]];
        const next = { x: pos.x + dx, y: pos.y + dy };
        chips[i].classList.add('active');
        if (next.x < 0 || next.y < 0 || next.x >= puzzle.size || next.y >= puzzle.size || puzzle.rocks.has(key(next))) {
          chips[i].classList.add('bump');
          ctx.wrong(chips[i], ctx.tr({
            de: 'Bumm! Da geht es nicht weiter. Tippe auf den roten Pfeil, um ihn wegzunehmen.',
            en: 'Bump! The robot can\'t go there. Tap the red arrow to take it away.',
          }));
          ctx.later(reset, 1600);
          return;
        }
        pos = next;
        placeRobot(pos);
        ctx.sfx.tap();
        if (same(pos, puzzle.goal)) return success();
        i++;
        ctx.later(step, 550);
      };
      ctx.later(step, 250);
    }

    function success() {
      ctx.correct(board, ctx.tr({ de: 'Der Roboter hat die Blume gefunden!', en: 'The robot found the flower!' }));
      done++;
      progress.set(done);
      ctx.later(next, 2200);
    }

    function next() {
      if (done >= ROUNDS) return ctx.finish();
      puzzle = makePuzzle(cfg);
      program = [];
      board.style.setProperty('--n', puzzle.size);
      board.dataset.solution = puzzle.path.join('');
      board.dataset.puzzle = String(done);
      cells = Array.from({ length: puzzle.size * puzzle.size }, (_, i) => {
        const p = { x: i % puzzle.size, y: Math.floor(i / puzzle.size) };
        let content = null;
        if (same(p, puzzle.goal)) content = '🌷';
        else if (puzzle.rocks.has(key(p))) content = '🪨';
        return ctx.el('div', { class: 'robot-cell' }, content);
      });
      board.replaceChildren(...cells);
      robot = ctx.el('span', { class: 'robot' }, '🤖');
      placeRobot(puzzle.start);
      renderProgram();
      setBusy(false);
      ctx.prompt(promptEl, done === 0
        ? ctx.tr({ de: 'Hilf dem Roboter zur Blume! Lege die Pfeile und drück auf Los.', en: 'Help the robot reach the flower! Lay the arrows and press Go.' })
        : ctx.tr({ de: 'Wo ist die Blume jetzt?', en: 'Where is the flower now?' }));
    }

    next();
  },
};
