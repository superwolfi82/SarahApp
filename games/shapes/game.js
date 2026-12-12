import { choiceGame } from '../../js/lib/choice.js';
import { shuffle } from '../../js/util.js';

const star = Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 ? 19 : 46;
  const a = (Math.PI / 5) * i - Math.PI / 2;
  return `${(50 + r * Math.cos(a)).toFixed(1)},${(53 + r * Math.sin(a)).toFixed(1)}`;
}).join(' ');

const SVG = {
  circle: '<circle cx="50" cy="50" r="42"/>',
  square: '<rect x="12" y="12" width="76" height="76" rx="4"/>',
  triangle: '<polygon points="50,8 95,88 5,88" stroke-linejoin="round"/>',
  rectangle: '<rect x="4" y="26" width="92" height="48" rx="4"/>',
  star: `<polygon points="${star}"/>`,
  heart: '<path d="M50 90 C12 62 2 38 18 20 C32 6 46 14 50 26 C54 14 68 6 82 20 C98 38 88 62 50 90 Z"/>',
};

// [name with article, short description, riddle for the tricky level]
const SHAPES = [
  { id: 'circle', easy: true, de: ['der Kreis', 'Ein Kreis ist rund und hat keine Ecken.', 'Welche Form ist rund und hat keine Ecken?'], en: ['the circle', 'A circle is round and has no corners.', 'Which shape is round and has no corners?'] },
  { id: 'square', easy: true, de: ['das Quadrat', 'Ein Quadrat hat vier gleich lange Seiten.', 'Welche Form hat vier gleich lange Seiten?'], en: ['the square', 'A square has four sides that are all the same.', 'Which shape has four sides that are all the same?'] },
  { id: 'triangle', easy: true, de: ['das Dreieck', 'Ein Dreieck hat drei Ecken.', 'Welche Form hat drei Ecken?'], en: ['the triangle', 'A triangle has three corners.', 'Which shape has three corners?'] },
  { id: 'star', de: ['der Stern', 'Ein Stern hat fünf Zacken.', 'Welche Form hat fünf Zacken?'], en: ['the star', 'A star has five points.', 'Which shape has five points?'] },
  { id: 'heart', de: ['das Herz', 'Ein Herz zeigt: Ich hab dich lieb.', 'Welche Form sagt: Ich hab dich lieb?'], en: ['the heart', 'A heart means: I love you.', 'Which shape says: I love you?'] },
  { id: 'rectangle', de: ['das Rechteck', 'Ein Rechteck ist lang wie eine Tür.', 'Welche Form ist lang wie eine Tür und hat vier Ecken?'], en: ['the rectangle', 'A rectangle is long, like a door.', 'Which shape is long like a door and has four corners?'] },
];

const COLORS = ['#e53935', '#1e88e5', '#fdd835', '#43a047', '#fb8c00', '#8e24aa', '#ec407a'];

export default {
  id: 'shapes',
  icon: '🔺',
  color: '#ffe0c7',
  title: { de: 'Formen', en: 'Shapes' },
  skills: {
    de: 'Formen erkennen und benennen (Kreis, Quadrat, Dreieck, später Stern, Herz, Rechteck), Ecken zählen',
    en: 'Recognising and naming shapes (circle, square, triangle, later star, heart, rectangle), counting corners',
  },
  mindset: {
    de: 'Genau hinschauen: Die Farbe wechselt, die Form bleibt – Merkmale statt Raten.',
    en: 'Look carefully: colours change, the shape stays – features instead of guessing.',
  },
  start(root, ctx) {
    const pool = ctx.level === 1 ? SHAPES.filter((s) => s.easy) : SHAPES;
    const name = (s) => ctx.tr(s)[0];
    let palette = [];
    const nextColor = () => {
      if (!palette.length) palette = shuffle(COLORS);
      return palette.pop();
    };
    choiceGame(root, ctx, {
      pool,
      options: ctx.level === 1 ? 3 : 4,
      // Tricky: the shape is described by its features, not named.
      prompt: (s) => (ctx.level === 3 ? ctx.tr(s)[2] : ctx.tr({ de: `Wo ist ${name(s)}?`, en: `Where is ${name(s)}?` })),
      render: (s) => ctx.el('span', {
        class: 'shape',
        innerHTML: `<svg viewBox="0 0 100 100" fill="${nextColor()}" aria-hidden="true">${SVG[s.id]}</svg>`,
      }),
      onCorrect: (s) => (ctx.level === 3 ? ctx.tr({ de: `Das ist ${name(s)}.`, en: `That is ${name(s)}.` }) : ctx.tr(s)[1]),
      onWrong: (s, target) => ctx.tr({
        de: `Das ist ${name(s)}. ${ctx.level === 3 ? ctx.tr(target)[2] : `Wo ist ${name(target)}?`}`,
        en: `That is ${name(s)}. ${ctx.level === 3 ? ctx.tr(target)[2] : `Where is ${name(target)}?`}`,
      }),
      nextDelay: 3200,
    });
  },
};
