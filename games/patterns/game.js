import { progressDots } from '../../js/lib/choice.js';
import { pick, shuffle } from '../../js/util.js';

// Each round uses one theme of four pictures.
const THEMES = [
  [['🍎', 'Apfel', 'apple'], ['🍌', 'Banane', 'banana'], ['🍇', 'Traube', 'grape'], ['🍓', 'Erdbeere', 'strawberry']],
  [['⭐', 'Stern', 'star'], ['🌙', 'Mond', 'moon'], ['☀️', 'Sonne', 'sun'], ['☁️', 'Wolke', 'cloud']],
  [['🐱', 'Katze', 'cat'], ['🐶', 'Hund', 'dog'], ['🐸', 'Frosch', 'frog'], ['🐷', 'Schwein', 'pig']],
  [['🔴', 'Rot', 'red'], ['🔵', 'Blau', 'blue'], ['🟡', 'Gelb', 'yellow'], ['🟢', 'Grün', 'green']],
].map((theme) => theme.map(([icon, de, en]) => ({ icon, de, en })));

// Pattern units as letters: A, B, C, D stand for different pictures.
const UNITS = [['AB'], ['AAB', 'ABB', 'ABC'], ['ABC', 'AABB', 'ABAC', 'ABCD', 'AAB']];
const ROUNDS = 5;

/**
 * A pattern task: `seq` is the whole row (as letters), `hole` the position she has to fill.
 * Easy/medium: the hole is the next picture at the end. Tricky: sometimes a gap in the middle.
 */
export function makePattern(level) {
  const unit = pick(UNITS[level - 1]);
  const shown = 2 * unit.length + Math.floor(Math.random() * unit.length); // at least two full repeats
  const length = Math.min(shown + 1, 10);
  const seq = Array.from({ length }, (_, i) => unit[i % unit.length]);
  const middle = level === 3 && Math.random() < 0.5;
  const hole = middle ? unit.length + Math.floor(Math.random() * (length - unit.length - 1)) : length - 1;
  return { unit, seq, hole };
}

export default {
  id: 'patterns',
  icon: '🔁',
  color: '#e3f2fd',
  title: { de: 'Muster', en: 'Patterns' },
  skills: {
    de: 'Muster erkennen und fortsetzen (AB, AAB, ABC …) – eine Grundlage für Mathe und Programmieren',
    en: 'Spotting and continuing patterns (AB, AAB, ABC …) – a foundation for maths and coding',
  },
  mindset: {
    de: 'Genau hinschauen und laut mitsprechen hilft: Beim Fehler wird das Muster vorgesungen. Knifflig: längere Muster und Lücken in der Mitte.',
    en: 'Looking closely and saying it out loud helps: after a mistake the pattern is sung to her. Tricky: longer patterns and gaps in the middle.',
  },
  start(root, ctx) {
    const progress = progressDots(ROUNDS);
    const promptEl = ctx.el('div', { class: 'prompt' });
    const row = ctx.el('div', { class: 'pattern-row' });
    const area = ctx.el('div', { class: 'choices' });
    root.append(progress.node, promptEl, row, area);
    const name = (item) => ctx.tr(item);
    let done = 0;

    function next() {
      if (done >= ROUNDS) return ctx.finish();
      const { unit, seq, hole } = makePattern(ctx.level);
      const letters = [...new Set(unit)];
      const theme = shuffle(pick(THEMES));
      const map = Object.fromEntries(letters.map((l, i) => [l, theme[i]]));
      const items = seq.map((l) => map[l]);
      const answer = items[hole];
      let locked = false;

      const cells = items.map((item, i) => ctx.el('span', { class: `pattern-cell${i === hole ? ' hole' : ''}` }, i === hole ? '❓' : item.icon));
      row.replaceChildren(...cells);

      // Options: the pictures of the pattern, plus others from the theme to fill up.
      const count = ctx.level === 3 ? 4 : 3;
      const options = shuffle([...letters.map((l) => map[l]), ...theme.filter((t) => !Object.values(map).includes(t))].slice(0, count));

      /** Says the pattern while each picture lights up – "apple, banana, apple, banana …". */
      function sing() {
        cells.forEach((cell, i) => ctx.later(() => {
          cells.forEach((c) => c.classList.remove('sing'));
          cell.classList.add('sing');
        }, 900 + i * 650));
        ctx.later(() => cells.forEach((c) => c.classList.remove('sing')), 900 + cells.length * 650);
        const words = items.map((item, i) => (i === hole ? '…' : name(item)));
        return `${ctx.tr({ de: 'Hör mal:', en: 'Listen:' })} ${words.join(', ')}`;
      }

      area.replaceChildren(...options.map((item) => {
        const isAnswer = item === answer;
        const btn = ctx.el('button', {
          class: 'choice pattern-choice',
          'data-answer': isAnswer ? 'true' : null,
          onclick: () => {
            if (locked) return;
            if (isAnswer) {
              locked = true;
              cells[hole].textContent = answer.icon;
              cells[hole].classList.remove('hole');
              ctx.correct(cells[hole], ctx.tr({ de: `${name(answer)} passt!`, en: `${name(answer)} fits!` }));
              done++;
              progress.set(done);
              ctx.later(next, 2000);
            } else {
              ctx.wrong(btn, sing());
            }
          },
        }, item.icon);
        return btn;
      }));

      ctx.prompt(promptEl, hole === seq.length - 1
        ? ctx.tr({ de: 'Was kommt als Nächstes?', en: 'What comes next?' })
        : ctx.tr({ de: 'Was fehlt in der Lücke?', en: 'What is missing in the gap?' }));
    }

    next();
  },
};
