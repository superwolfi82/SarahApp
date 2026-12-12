import { choiceGame } from '../../js/lib/choice.js';

const COLORS = [
  { hex: '#e53935', de: 'Rot', en: 'red' },
  { hex: '#1e88e5', de: 'Blau', en: 'blue' },
  { hex: '#fdd835', de: 'Gelb', en: 'yellow' },
  { hex: '#43a047', de: 'Grün', en: 'green' },
  { hex: '#fb8c00', de: 'Orange', en: 'orange' },
  { hex: '#8e24aa', de: 'Lila', en: 'purple' },
  { hex: '#ec407a', de: 'Rosa', en: 'pink' },
  { hex: '#6d4c41', de: 'Braun', en: 'brown' },
];

export default {
  id: 'colors',
  icon: '🎈',
  color: '#ffd6d6',
  title: { de: 'Farben', en: 'Colours' },
  skills: { de: 'Farben erkennen und benennen', en: 'Recognising and naming colours' },
  mindset: {
    de: 'Fehler sind Lernmomente: Beim falschen Ballon hört sie, welche Farbe es war.',
    en: 'Mistakes are learning moments: a wrong balloon tells her which colour it was.',
  },
  start(root, ctx) {
    const name = (c) => ctx.tr(c);
    choiceGame(root, ctx, {
      pool: COLORS,
      options: ctx.plays < 3 ? 3 : 4,
      prompt: (c) => ctx.tr({ de: `Tippe auf ${name(c)}!`, en: `Tap ${name(c)}!` }),
      render: (c) => ctx.el('span', { class: 'balloon', style: { '--c': c.hex } }),
      onCorrect: (c) => ctx.tr({ de: `Das ist ${name(c)}.`, en: `That is ${name(c)}.` }),
      onWrong: (c, target) => ctx.tr({
        de: `Das ist ${name(c)}. Wo ist ${name(target)}?`,
        en: `That is ${name(c)}. Where is ${name(target)}?`,
      }),
    });
  },
};
