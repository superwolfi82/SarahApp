import { shuffle } from '../../js/util.js';

const PICTURES = ['🐶', '🍓', '🚗', '🌈', '🐠', '🦋', '🍌', '⚽'];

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
    de: 'Ausdauer: Es beginnt mit 3 Paaren und wächst mit jeder Runde – Üben macht stärker.',
    en: 'Persistence: starts with 3 pairs and grows each round – practice makes you stronger.',
  },
  start(root, ctx) {
    // Difficulty grows with practice: 3 pairs, +1 every 2 finished rounds, max 6.
    const pairs = Math.min(6, 3 + Math.floor(ctx.plays / 2));
    const cards = shuffle(shuffle(PICTURES).slice(0, pairs).flatMap((p) => [p, p]));
    const promptEl = ctx.el('div', { class: 'prompt' });
    const grid = ctx.el('div', { class: `memory-grid pairs-${pairs}` });
    root.append(promptEl, grid);

    let open = [];
    let matched = 0;
    let misses = 0;

    const nodes = cards.map((pic) => {
      const card = ctx.el('button', {
        class: 'card',
        'data-pair': pic,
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

    ctx.prompt(promptEl, ctx.tr({ de: 'Finde die Paare!', en: 'Find the pairs!' }));
  },
};
