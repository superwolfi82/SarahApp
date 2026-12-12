import { progressDots } from '../../js/lib/choice.js';
import { pick, shuffle } from '../../js/util.js';

const NUMBERS = {
  de: ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'],
  en: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'],
};
const ITEMS = {
  plus: { icon: '🍎', de: ['Apfel', 'Äpfel'], en: ['apple', 'apples'] },
  minus: { icon: '🍓', de: ['Erdbeere', 'Erdbeeren'], en: ['strawberry', 'strawberries'] },
};
const ROUNDS = 5;
const rnd = (min, max) => min + Math.floor(Math.random() * (max - min + 1));

/** Easy: plus up to 5. Medium: plus and minus up to 10. Tricky: same, but pictures only on request. */
export function makeTask(level) {
  if (level === 1) {
    const a = rnd(1, 3);
    return { op: 'plus', a, b: rnd(1, Math.min(2, 5 - a)) };
  }
  if (Math.random() < 0.5) {
    const a = rnd(1, level === 3 ? 7 : 6);
    return { op: 'plus', a, b: rnd(1, Math.min(level === 3 ? 5 : 4, 10 - a)) };
  }
  const a = rnd(3, level === 3 ? 10 : 8);
  return { op: 'minus', a, b: rnd(1, Math.min(level === 3 ? 5 : 4, a - 1)) };
}

export const result = ({ op, a, b }) => (op === 'plus' ? a + b : a - b);

export default {
  id: 'math',
  icon: '➕',
  color: '#fde2f3',
  title: { de: 'Plus & Minus', en: 'Plus & Minus' },
  skills: {
    de: 'Dazugeben und Wegnehmen bis 5, dann bis 10; Bilder mit Rechenzeichen (3 + 2 = 5) verbinden',
    en: 'Adding and taking away up to 5, then up to 10; linking pictures with number sentences (3 + 2 = 5)',
  },
  mindset: {
    de: 'Strategien nutzen: Bei einem Fehler zählen wir gemeinsam. Auf „knifflig“ gibt es Bilder nur auf Wunsch – sich Hilfe holen ist schlau.',
    en: 'Use strategies: after a mistake we count together. On "tricky", pictures come only when asked for – getting help is smart.',
  },
  start(root, ctx) {
    const num = (n) => ctx.tr(NUMBERS)[n];
    const noun = (item, n) => `${n} ${ctx.tr(item)[n === 1 ? 0 : 1]}`;
    const progress = progressDots(ROUNDS);
    const promptEl = ctx.el('div', { class: 'prompt' });
    const scene = ctx.el('div', { class: 'math-scene' });
    const equation = ctx.el('div', { class: 'equation' });
    const answers = ctx.el('div', { class: 'choices numbers' });
    root.append(progress.node, promptEl, scene, equation, answers);

    let done = 0;
    let lastKey = '';

    function countAlong(items) {
      items.forEach((it) => it.classList.remove('counted'));
      items.forEach((it, i) => ctx.later(() => {
        it.classList.add('counted');
        ctx.sfx.tap();
        ctx.say(num(i + 1), { queue: true });
      }, 900 * (i + 1)));
    }

    function next() {
      if (done >= ROUNDS) return ctx.finish();
      let task;
      do { task = makeTask(ctx.level); } while (`${task.op}${task.a}${task.b}` === lastKey);
      lastKey = `${task.op}${task.a}${task.b}`;
      const { op, a, b } = task;
      const answer = result(task);
      const item = ITEMS[op];
      const sign = op === 'plus' ? '+' : '−';
      const word = op === 'plus' ? 'plus' : 'minus';
      let locked = false;

      // Plus: a items, then b more arrive. Minus: a items, then a bird takes b away.
      const items = Array.from({ length: op === 'plus' ? a + b : a }, (_, i) => {
        const late = op === 'plus' ? i >= a : i >= a - b;
        return ctx.el('span', { class: `math-item${late ? (op === 'plus' ? ' arrive' : ' taken') : ''}` }, item.icon);
      });
      const remaining = items.filter((it) => !it.classList.contains('taken'));
      const bird = op === 'minus' ? ctx.el('span', { class: 'bird' }, '🐦') : null;
      const showPictures = () => {
        scene.classList.remove('veiled');
        scene.replaceChildren(...items, ...(bird ? [bird] : []));
      };
      if (ctx.level === 3) {
        // Tricky: numbers first; the pictures are help she can ask for.
        scene.classList.add('veiled');
        scene.replaceChildren(ctx.el('button', {
          class: 'show-btn',
          onclick: () => {
            ctx.say(ctx.tr({ de: 'Bilder helfen beim Denken. Gute Idee!', en: 'Pictures help us think. Good idea!' }));
            showPictures();
          },
        }, `👀 ${ctx.tr({ de: 'Bilder zeigen', en: 'Show pictures' })}`));
      } else {
        showPictures();
      }
      equation.textContent = `${a} ${sign} ${b} = ?`;

      const options = new Set([answer]);
      while (options.size < 3) {
        const o = answer + pick([-2, -1, 1, 2]);
        if (o >= 0 && o <= 10) options.add(o);
      }
      answers.replaceChildren(...shuffle([...options]).map((o) => {
        const btn = ctx.el('button', {
          class: 'choice number',
          'data-answer': o === answer ? 'true' : null,
          onclick: () => {
            if (locked) return;
            if (o === answer) {
              locked = true;
              equation.textContent = `${a} ${sign} ${b} = ${answer}`;
              ctx.correct(btn, ctx.tr({ de: `${a} ${word} ${b} ist ${answer}!`, en: `${a} ${word} ${b} is ${answer}!` }));
              done++;
              progress.set(done);
              ctx.later(next, 2200);
            } else {
              if (scene.classList.contains('veiled')) showPictures();
              ctx.wrong(btn, ctx.tr({ de: 'Lass uns zusammen zählen!', en: 'Let\'s count together!' }));
              countAlong(remaining);
            }
          },
        }, ctx.el('span', { class: 'digit' }, String(o)));
        return btn;
      }));

      const text = ctx.level === 3
        ? ctx.tr({ de: `Wie viel ist ${a} ${word} ${b}?`, en: `What is ${a} ${word} ${b}?` })
        : op === 'plus'
          ? ctx.tr({
            de: `Da ${a === 1 ? 'ist' : 'sind'} ${noun(item, a)}. ${b} ${b === 1 ? 'kommt' : 'kommen'} dazu. Wie viele sind es jetzt?`,
            en: `There ${a === 1 ? 'is' : 'are'} ${noun(item, a)}. ${b} more ${b === 1 ? 'comes' : 'come'}. How many are there now?`,
          })
          : ctx.tr({
            de: `Da sind ${noun(item, a)}. Ein Vogel nimmt ${b} weg. Wie viele sind noch da?`,
            en: `There are ${noun(item, a)}. A bird takes ${b} away. How many are left?`,
          });
      ctx.prompt(promptEl, text);
    }

    next();
  },
};
