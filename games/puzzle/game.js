import { SCENES, W, H } from './scenes.js';
import { shuffle } from '../../js/util.js';

// Piece counts and their grids (columns × rows).
export const GRIDS = { 9: [3, 3], 12: [4, 3], 24: [6, 4], 35: [7, 5], 48: [8, 6] };
// The piece counts she can choose from on each level; the first one is preselected.
export const COUNTS = [[9, 12], [12, 24], [24, 35, 48]];
const GHOST = [0.35, 0.18, 0]; // faint picture on the board as help
const TRAY = [6, 6, 8]; // pieces offered at a time – not overwhelming
let uid = 0;

/** Random tab directions: +1 the tab points into the right/lower piece, -1 the other way. */
export function makeEdges(cols, rows) {
  const flip = () => (Math.random() < 0.5 ? 1 : -1);
  return {
    v: Array.from({ length: rows }, () => Array.from({ length: cols - 1 }, flip)),
    h: Array.from({ length: rows - 1 }, () => Array.from({ length: cols }, flip)),
  };
}

/** Side of a piece from (x0,y0) to (x1,y1) going clockwise; sign 1 = tab out, -1 = in, 0 = flat. */
function side(x0, y0, x1, y1, sign, amp) {
  if (!sign) return `L${x1} ${y1}`;
  const len = Math.hypot(x1 - x0, y1 - y0);
  const ux = (x1 - x0) / len;
  const uy = (y1 - y0) / len;
  const nx = uy * sign * amp; // outward normal for clockwise paths (screen coordinates)
  const ny = -ux * sign * amp;
  const p = (t, n) => `${(x0 + ux * len * t + nx * n).toFixed(1)} ${(y0 + uy * len * t + ny * n).toFixed(1)}`;
  return `L${p(0.36, 0)} C${p(0.40, 0.35)} ${p(0.28, 1)} ${p(0.5, 1)} C${p(0.72, 1)} ${p(0.60, 0.35)} ${p(0.64, 0)} L${x1} ${y1}`;
}

/** Outline of the piece in column c, row r (in picture coordinates). */
export function piecePath(c, r, cols, rows, edges) {
  const w = W / cols;
  const h = H / rows;
  const amp = 0.24 * Math.min(w, h);
  const x = c * w;
  const y = r * h;
  const top = r === 0 ? 0 : -edges.h[r - 1][c];
  const right = c === cols - 1 ? 0 : edges.v[r][c];
  const bottom = r === rows - 1 ? 0 : edges.h[r][c];
  const left = c === 0 ? 0 : -edges.v[r][c - 1];
  return `M${x} ${y} ${side(x, y, x + w, y, top, amp)} ${side(x + w, y, x + w, y + h, right, amp)} `
    + `${side(x + w, y + h, x, y + h, bottom, amp)} ${side(x, y + h, x, y, left, amp)} Z`;
}

export default {
  id: 'puzzle',
  icon: '🧩',
  color: '#d7f5e9',
  title: { de: 'Puzzle', en: 'Puzzle' },
  skills: {
    de: 'Puzzeln mit 9 bis 48 Teilen (Dinos, Meer, Weltall, Bauernhof): Formen und Bildteile vergleichen, räumliches Denken, Feinmotorik; ein Fakt zum Schluss',
    en: 'Jigsaw with 9 to 48 pieces (dinosaurs, ocean, space, farm): comparing shapes and picture parts, spatial thinking, fine motor skills; a fact at the end',
  },
  mindset: {
    de: 'Geduld und Ausdauer: Teil für Teil wird das Bild fertig. Auf „knifflig“ ist die Vorschau eine Hilfe, die sie sich holen darf.',
    en: 'Patience and persistence: piece by piece the picture comes together. On "tricky", the preview is help she may ask for.',
  },
  start(root, ctx) {
    // First she picks a picture and how many pieces; then the puzzle starts.
    root.classList.add('puzzle-root');
    const counts = COUNTS[ctx.level - 1];
    let count = counts[0];
    const promptEl = ctx.el('div', { class: 'prompt' });
    const countBtns = counts.map((n) => ctx.el('button', {
      class: `count-btn${n === count ? ' on' : ''}`,
      'data-count': n,
      onclick: () => {
        count = n;
        countBtns.forEach((b) => b.classList.toggle('on', +b.dataset.count === n));
        ctx.sfx.tap();
      },
    }, `🧩 ${n}`));
    const pics = SCENES.map((scene, i) => ctx.el('button', {
      class: 'pic-btn',
      'aria-label': ctx.tr(scene.name),
      onclick: () => { picker.remove(); play(root, ctx, scene, count); },
      innerHTML: `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${scene.draw(`pick${++uid}x${i}`)}</svg><span>${ctx.tr(scene.name)}</span>`,
    }));
    const picker = ctx.el('div', { class: 'puzzle-picker' },
      promptEl,
      ctx.el('div', { class: 'count-row' }, countBtns),
      ctx.el('div', { class: 'pic-grid' }, pics));
    root.append(picker);
    ctx.prompt(promptEl, ctx.tr({ de: 'Such dir ein Bild aus! Wie viele Teile möchtest du?', en: 'Pick a picture! How many pieces would you like?' }));
  },
};

function play(root, ctx, scene, count) {
  const [cols, rows] = GRIDS[count];
  const id = `pz${++uid}`;
  const w = W / cols;
  const h = H / rows;
  const m = 0.26 * Math.min(w, h); // room for tabs around each piece
  const edges = makeEdges(cols, rows);
  const svgNS = 'http://www.w3.org/2000/svg';
  const traySize = cols >= 6 ? 0.85 : 0.62; // small pieces look bigger in the tray

  const promptEl = ctx.el('div', { class: 'prompt' });
  const board = ctx.el('div', { class: 'puzzle-board' });
  const tray = ctx.el('div', { class: 'puzzle-tray' });
  const counter = ctx.el('div', { class: 'puzzle-counter' });
  const side = ctx.el('div', { class: 'puzzle-side' }, tray, counter);
  root.append(promptEl, ctx.el('div', { class: 'puzzle-area' }, board, side));

  // Hidden picture definition, reused by every piece.
  const defs = ctx.el('div', {
    class: 'puzzle-defs',
    innerHTML: `<svg xmlns="${svgNS}" width="0" height="0" aria-hidden="true"><defs><g id="${id}-scene">${scene.draw(id)}</g></defs></svg>`,
  });
  root.append(defs);

  const outlines = Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => piecePath(c, r, cols, rows, edges))).flat();
  board.innerHTML = `<svg class="puzzle-guide" viewBox="0 0 ${W} ${H}" aria-hidden="true">
    <use href="#${id}-scene" class="puzzle-ghost" opacity="${GHOST[ctx.level - 1]}"/>
    ${outlines.map((d) => `<path d="${d}" fill="none" stroke="#a1887f" stroke-width="1.5" stroke-dasharray="5 5"/>`).join('')}
  </svg>`;
  const ghost = board.querySelector('.puzzle-ghost');

  const pieces = shuffle(Array.from({ length: cols * rows }, (_, i) => {
    const c = i % cols;
    const r = Math.floor(i / cols);
    const node = ctx.el('div', {
      class: 'puzzle-piece',
      'data-col': c,
      'data-row': r,
      style: { '--fw': (w + 2 * m) / W, '--ts': traySize },
      innerHTML: `<svg viewBox="${c * w - m} ${r * h - m} ${w + 2 * m} ${h + 2 * m}" aria-hidden="true">
        <clipPath id="${id}-clip${i}"><path d="${outlines[i]}"/></clipPath>
        <use href="#${id}-scene" clip-path="url(#${id}-clip${i})"/>
        <path d="${outlines[i]}" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="2"/>
      </svg>`,
    });
    return { node, c, r };
  }));

  let waiting = [...pieces]; // not yet in the tray
  let selected = null;
  let placed = 0;
  let streak = 0;

  function refillTray() {
    while (tray.children.length < TRAY[ctx.level - 1] && waiting.length) {
      const piece = waiting.shift();
      tray.append(piece.node);
      bind(piece);
    }
    counter.textContent = ctx.tr({
      de: `Noch ${pieces.length - placed} Teile`,
      en: `${pieces.length - placed} pieces left`,
    });
  }

  function select(piece) {
    selected?.node.classList.remove('selected');
    selected = piece === selected ? null : piece;
    selected?.node.classList.add('selected');
    ctx.sfx.tap();
  }

  function place(piece) {
    const { node, c, r } = piece;
    node.classList.remove('selected', 'dragging');
    node.removeAttribute('style');
    node.style.setProperty('--fw', (w + 2 * m) / W);
    node.style.left = `${((c * w - m) / W) * 100}%`;
    node.style.top = `${((r * h - m) / H) * 100}%`;
    node.style.width = `${((w + 2 * m) / W) * 100}%`;
    node.classList.add('in-place');
    board.append(node);
    if (selected === piece) selected = null;
    placed++;
    streak++;
    ctx.attempt();
    ctx.sfx.correct();
    if (streak % 3 === 0 && placed < pieces.length) ctx.say(ctx.tr({ de: 'Super, weiter so!', en: 'Great, keep going!' }));
    refillTray();
    if (placed === pieces.length) complete();
  }

  function miss(piece) {
    streak = 0;
    ctx.wrong(piece.node, ctx.tr({
      de: 'Da passt es noch nicht. Schau auf die Ränder und das Bild!',
      en: 'It doesn\'t fit there yet. Look at the edges and the picture!',
    }));
  }

  /** Which board cell is at a screen position, or null when outside the board. */
  function cellAt(clientX, clientY) {
    const b = board.getBoundingClientRect();
    const x = (clientX - b.left) / b.width;
    const y = (clientY - b.top) / b.height;
    if (x < 0 || y < 0 || x >= 1 || y >= 1) return null;
    return { c: Math.floor(x * cols), r: Math.floor(y * rows) };
  }

  // Tap a piece, then tap its place – or drag it there.
  board.addEventListener('click', (e) => {
    if (!selected) return;
    const cell = cellAt(e.clientX, e.clientY);
    if (!cell) return;
    if (cell.c === selected.c && cell.r === selected.r) place(selected);
    else miss(selected);
  });

  function bind(piece) {
    const { node } = piece;
    if (node.dataset.bound) return;
    node.dataset.bound = '1';
    let start = null;
    let dragging = false;
    let offset = null;

    node.addEventListener('pointerdown', (e) => {
      if (node.classList.contains('in-place')) return;
      start = { x: e.clientX, y: e.clientY };
      dragging = false;
      node.setPointerCapture(e.pointerId);
    });
    node.addEventListener('pointermove', (e) => {
      if (!start) return;
      if (!dragging && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 10) {
        dragging = true;
        // While dragging, the piece has its real size on the board.
        const b = board.getBoundingClientRect();
        const size = ((w + 2 * m) / W) * b.width;
        const rect = node.getBoundingClientRect();
        const fx = (start.x - rect.left) / rect.width;
        const fy = (start.y - rect.top) / rect.height;
        offset = { x: fx * size, y: fy * size * ((h + 2 * m) / (w + 2 * m)) };
        node.classList.add('dragging');
        node.style.width = `${size}px`;
      }
      if (dragging) {
        node.style.left = `${e.clientX - offset.x}px`;
        node.style.top = `${e.clientY - offset.y}px`;
      }
    });
    const end = (e) => {
      if (!start) return;
      const wasDragging = dragging;
      start = null;
      dragging = false;
      if (!wasDragging) { select(piece); return; }
      // Snap if the piece's centre is close to its own place.
      const b = board.getBoundingClientRect();
      const r = node.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const tx = b.left + ((piece.c + 0.5) / cols) * b.width;
      const ty = b.top + ((piece.r + 0.5) / rows) * b.height;
      const near = Math.hypot(cx - tx, cy - ty) < 0.45 * (b.width / cols);
      const overBoard = cellAt(e.clientX, e.clientY);
      if (near) return place(piece);
      node.classList.remove('dragging');
      node.removeAttribute('style');
      node.style.setProperty('--fw', (w + 2 * m) / W);
      node.style.setProperty('--ts', traySize);
      if (overBoard) miss(piece);
    };
    node.addEventListener('pointerup', end);
    node.addEventListener('pointercancel', end);
  }

  function complete() {
    board.classList.add('done');
    counter.textContent = '';
    tray.replaceChildren();
    ctx.correct(board, `${ctx.tr({ de: 'Du hast das Puzzle geschafft!', en: 'You finished the puzzle!' })} ${ctx.tr(scene.cheer)} ${ctx.tr(scene.fact)}`);
    ctx.later(() => ctx.finish(), 6500);
  }

  if (ctx.level === 3) {
    // Tricky: no picture on the board – the preview is help she can ask for.
    let peeking = false;
    const peek = ctx.el('button', {
      class: 'show-btn peek-btn',
      onclick: () => {
        if (peeking) return;
        peeking = true;
        ctx.say(ctx.tr({ de: 'Gute Idee, schau dir das Bild an!', en: 'Good idea, have a look at the picture!' }));
        ghost.setAttribute('opacity', '0.55');
        ctx.later(() => { ghost.setAttribute('opacity', '0'); peeking = false; }, 3000);
      },
    }, `👀 ${ctx.tr({ de: 'Vorschau', en: 'Preview' })}`);
    side.append(peek);
  }

  refillTray();
  ctx.prompt(promptEl, ctx.level === 3
    ? ctx.tr({ de: `Puzzle ${scene.obj.de}! Tipp: Fang mit den Ecken an.`, en: `Put ${scene.obj.en} together! Tip: start with the corners.` })
    : ctx.tr({ de: `Puzzle ${scene.obj.de}! Zieh die Teile an ihren Platz.`, en: `Put ${scene.obj.en} together! Drag the pieces to their place.` }));
}
