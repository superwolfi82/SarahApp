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

// Level 3: light and dark shades next to each other – look closely!
const SHADES = [
  { hex: '#90caf9', de: 'Hellblau', en: 'light blue' },
  { hex: '#1e88e5', de: 'Blau', en: 'blue' },
  { hex: '#0d3c8c', de: 'Dunkelblau', en: 'dark blue' },
  { hex: '#a5d6a7', de: 'Hellgrün', en: 'light green' },
  { hex: '#43a047', de: 'Grün', en: 'green' },
  { hex: '#1b5e20', de: 'Dunkelgrün', en: 'dark green' },
  { hex: '#e53935', de: 'Rot', en: 'red' },
  { hex: '#7f0000', de: 'Dunkelrot', en: 'dark red' },
];

export default {
  id: 'colors',
  icon: '🎈',
  color: '#ffd6d6',
  title: { de: 'Farben', en: 'Colours' },
  skills: { de: 'Farben erkennen und benennen', en: 'Recognising and naming colours' },
  mindset: {
    de: 'Fehler sind Lernmomente: Beim falschen Ballon hört sie, welche Farbe es war. Stufe „knifflig“: helle und dunkle Töne.',
    en: 'Mistakes are learning moments: a wrong balloon tells her which colour it was. Tricky level: light and dark shades.',
  },
  start(root, ctx) {
    const name = (c) => ctx.tr(c);
    choiceGame(root, ctx, {
      pool: [COLORS.slice(0, 6), COLORS, SHADES][ctx.level - 1],
      options: ctx.level === 1 ? 3 : 4,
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
