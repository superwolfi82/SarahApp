import { shuffle } from '../../js/util.js';

const PICTURES = ['🐶', '🍓', '🚗', '🌈', '🐠', '🦋', '🍌', '⚽'];
// Tricky level: two different pictures that belong together.
const BELONG = [['🐶', '🦴'], ['🐝', '🍯'], ['🐰', '🥕'], ['🐒', '🍌'], ['🌧️', '☂️'], ['⚽', '🥅'], ['🔑', '🔒'], ['🐟', '💧']];

export default {
  id: 'memory',
  icon: '🃏',
  color: '#ead6ff',
  title: { de: 'Memo', en: 'Memory' },
  skills: {
    de: 'Merkfähigkeit, Konzentration, Geduld',
    en: 'Working memory, concentration, patience',
  },
  mindset: {
    de: 'Ausdauer: 3, 5 oder 6 Paare; „knifflig“: Bilder, die zusammengehören (Hund – Knochen). Üben macht stärker.',
    en: 'Persistence: 3, 5 or 6 pairs; tricky: pictures that belong together (dog – bone). Practice makes you stronger.',
  },
  start(root, ctx) {
    // Easy 3 pairs, medium 5, tricky 6 pairs of pictures that belong together.
    const pairs = [3, 5, 6][ctx.level - 1];
    const sets = ctx.level === 3 ? BELONG : PICTURES.map((p) => [p, p]);
    const cards = shuffle(shuffle(sets).slice(0, pairs).flatMap(([a, b], i) => [{ pic: a, pair: i }, { pic: b, pair: i }]));
    const promptEl = ctx.el('div', { class: 'prompt' });
    const grid = ctx.el('div', { class: `memory-grid pairs-${pairs}` });
    root.append(promptEl, grid);

    let open = [];
    let matched = 0;
    let misses = 0;

    const nodes = cards.map(({ pic, pair }) => {
      const card = ctx.el('button', {
        class: 'card',
        'data-pair': pair,
        'aria-label': '?',
        onclick: () => flip(card),
      }, ctx.el('span', { class: 'card-inner' },
        ctx.el('span', { class: 'card-back' }, '🌷'),
        ctx.el('span', { class: 'card-front' }, pic)));
      return card;
    });
    grid.append(...nodes);

    function flip(card) {
      if (open.length === 2 || card.classList.contains('open')) return;
      ctx.sfx.tap();
      card.classList.add('open');
      open.push(card);
      if (open.length < 2) return;

      const [a, b] = open;
      if (a.dataset.pair === b.dataset.pair) {
        matched++;
        open = [];
        a.classList.add('matched');
        ctx.correct(b);
        if (matched === pairs) ctx.later(() => ctx.finish(), 900);
      } else {
        ctx.attempt();
        ctx.sfx.oops();
        misses++;
        // Every few misses: a gentle reminder that remembering takes practice.
        if (misses % 3 === 0) ctx.say(ctx.tr({ de: 'Merk dir, wo die Bilder sind!', en: 'Try to remember where the pictures are!' }));
        ctx.later(() => { a.classList.remove('open'); b.classList.remove('open'); open = []; }, 1100);
      }
    }

    ctx.prompt(promptEl, ctx.level === 3
      ? ctx.tr({ de: 'Finde, was zusammengehört!', en: 'Find what belongs together!' })
      : ctx.tr({ de: 'Finde die Paare!', en: 'Find the pairs!' }));
  },
};
