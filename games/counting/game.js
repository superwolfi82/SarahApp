import { progressDots } from '../../js/lib/choice.js';
import { pick, shuffle } from '../../js/util.js';

const THINGS = ['🍎', '🐞', '⭐', '🐟', '🌸', '🚗', '🍓', '🦆'];
const NUMBERS = {
  de: ['eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'],
  en: ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'],
};
const ROUNDS = 5;

export default {
  id: 'counting',
  icon: '🔢',
  color: '#d6e9ff',
  title: { de: 'Zählen', en: 'Counting' },
  skills: {
    de: 'Zählen bis 5, 8 oder 12 (je nach Stufe), Mengen erfassen, Zahlbilder',
    en: 'Counting to 5, 8 or 12 (by level), quantities, number pictures',
  },
  mindset: {
    de: 'Strategie statt Raten: Bei einem Fehler zählen wir gemeinsam Stück für Stück.',
    en: 'Strategy over guessing: after a mistake we count together, one by one.',
  },
  start(root, ctx) {
    const max = [5, 8, 12][ctx.level - 1];
    const numberWord = (n) => ctx.tr(NUMBERS)[n - 1];
    const progress = progressDots(ROUNDS);
    const promptEl = ctx.el('div', { class: 'prompt' });
    const scene = ctx.el('div', { class: 'count-scene' });
    const answers = ctx.el('div', { class: 'choices numbers' });
    root.append(progress.node, promptEl, scene, answers);

    let done = 0;
    let last = 0;

    function countAlong(items) {
      items.forEach((it) => it.classList.remove('counted'));
      items.forEach((it, i) => ctx.later(() => {
        it.classList.add('counted');
        ctx.sfx.tap();
        ctx.say(numberWord(i + 1), { queue: true });
      }, 900 * (i + 1)));
    }

    function next() {
      if (done >= ROUNDS) return ctx.finish();
      let n;
      do { n = 1 + Math.floor(Math.random() * max); } while (n === last);
      last = n;
      const thing = pick(THINGS);
      let tapped = 0;
      let locked = false;

      // Tapping an item counts it out loud – a strategy she can use herself.
      const items = Array.from({ length: n }, () => {
        const it = ctx.el('button', {
          class: 'count-item',
          onclick: () => {
            if (it.classList.contains('counted')) return;
            it.classList.add('counted');
            tapped++;
            ctx.sfx.tap();
            ctx.say(numberWord(tapped));
          },
        }, thing);
        return it;
      });
      scene.replaceChildren(...items);

      const options = new Set([n]);
      while (options.size < 3) {
        const o = n + pick(ctx.level === 3 ? [-1, 1, -2, 2, 1, -1] : [-2, -1, 1, 2]);
        if (o >= 1 && o <= max) options.add(o);
      }
      answers.replaceChildren(...shuffle([...options]).map((o) => {
        const btn = ctx.el('button', {
          class: 'choice number',
          'data-answer': o === n ? 'true' : null,
          onclick: () => {
            if (locked) return;
            if (o === n) {
              locked = true;
              ctx.correct(btn, ctx.tr({ de: `Es sind ${numberWord(n)}!`, en: `There are ${numberWord(n)}!` }));
              done++;
              progress.set(done);
              ctx.later(next, 2000);
            } else {
              ctx.wrong(btn, ctx.tr({ de: 'Lass uns zusammen zählen!', en: 'Let\'s count together!' }));
              tapped = n;
              countAlong(items);
            }
          },
        }, ctx.el('span', { class: 'digit' }, String(o)),
        ctx.el('span', { class: 'pips' }, '●'.repeat(o)));
        return btn;
      }));

      ctx.prompt(promptEl, ctx.tr({ de: 'Wie viele siehst du?', en: 'How many can you see?' }));
    }

    next();
  },
};
