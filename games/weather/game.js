import { choiceGame } from '../../js/lib/choice.js';
import { pick } from '../../js/util.js';

export const WEATHER = {
  rain: {
    icon: '🌧️', bg: '#b0bec5', fall: '💧',
    name: { de: 'Regen', en: 'rain' },
    say: { de: 'Es regnet. Was brauchen wir?', en: 'It\'s raining. What do we need?' },
    when: { de: 'wenn es regnet', en: 'when it rains' },
  },
  sun: {
    icon: '☀️', bg: '#fff59d', fall: null,
    name: { de: 'Sonne', en: 'sunshine' },
    say: { de: 'Die Sonne scheint ganz warm. Was brauchen wir?', en: 'The sun is shining and it\'s warm. What do we need?' },
    when: { de: 'wenn die Sonne scheint', en: 'when the sun is shining' },
  },
  snow: {
    icon: '❄️', bg: '#e3f2fd', fall: '❄️',
    name: { de: 'Schnee', en: 'snow' },
    say: { de: 'Es schneit. Brrr, ist das kalt! Was brauchen wir?', en: 'It\'s snowing. Brrr, it\'s cold! What do we need?' },
    when: { de: 'wenn es schneit und kalt ist', en: 'when it snows and it is cold' },
  },
  wind: {
    icon: '💨', bg: '#c8e6c9', fall: '🍃',
    name: { de: 'Wind', en: 'wind' },
    say: { de: 'Es ist windig. Was passt dazu?', en: 'It\'s windy. What goes with that?' },
    when: { de: 'wenn es windig ist', en: 'when it is windy' },
  },
};

export const ITEMS = [
  { icon: '☂️', w: 'rain', acc: { de: 'den Regenschirm', en: 'the umbrella' }, use: { de: 'Der Regenschirm hält uns trocken.', en: 'The umbrella keeps us dry.' } },
  { icon: '🥾', w: 'rain', acc: { de: 'die Gummistiefel', en: 'the wellies' }, use: { de: 'Mit Gummistiefeln können wir in Pfützen springen!', en: 'With wellies we can jump in puddles!' } },
  { icon: '🧢', w: 'sun', acc: { de: 'die Kappe', en: 'the cap' }, use: { de: 'Die Kappe schützt den Kopf vor der Sonne.', en: 'The cap protects our head from the sun.' } },
  { icon: '🕶️', w: 'sun', acc: { de: 'die Sonnenbrille', en: 'the sunglasses' }, use: { de: 'Die Sonnenbrille schützt die Augen.', en: 'The sunglasses protect our eyes.' } },
  { icon: '🩱', w: 'sun', acc: { de: 'den Badeanzug', en: 'the swimsuit' }, use: { de: 'Im Badeanzug können wir planschen!', en: 'In a swimsuit we can splash in the water!' } },
  { icon: '🧤', w: 'snow', acc: { de: 'die Handschuhe', en: 'the gloves' }, use: { de: 'Handschuhe halten die Hände warm.', en: 'Gloves keep our hands warm.' } },
  { icon: '🧣', w: 'snow', acc: { de: 'den Schal', en: 'the scarf' }, use: { de: 'Der Schal hält den Hals warm.', en: 'The scarf keeps our neck warm.' } },
  { icon: '🪁', w: 'wind', acc: { de: 'den Drachen', en: 'the kite' }, use: { de: 'Der Wind lässt den Drachen fliegen!', en: 'The wind makes the kite fly!' } },
];

const cap = (s) => s[0].toUpperCase() + s.slice(1);

export default {
  id: 'weather',
  icon: '🌦️',
  color: '#e0f7fa',
  title: { de: 'Wetter & Kleidung', en: 'Weather & clothes' },
  skills: {
    de: 'Wetter erkennen und passende Kleidung wählen – Alltagswissen und Selbstständigkeit beim Anziehen',
    en: 'Recognising the weather and choosing what to wear – everyday knowledge and independence when getting dressed',
  },
  mindset: {
    de: 'Mitdenken statt raten: Jede Antwort erklärt, wofür etwas gut ist. Knifflig: umgekehrt – wann brauchen wir den Regenschirm?',
    en: 'Thinking it through instead of guessing: every answer explains what something is for. Tricky: the other way round – when do we need the umbrella?',
  },
  start(root, ctx) {
    const weatherScene = (w) => ctx.el('div', { class: `weather-scene w-${w}`, style: { '--bg': WEATHER[w].bg } },
      ctx.el('span', { class: 'weather-big' }, WEATHER[w].icon),
      WEATHER[w].fall ? Array.from({ length: 7 }, (_, i) => ctx.el('span', { class: 'weather-fall', style: { '--i': i } }, WEATHER[w].fall)) : null);

    if (ctx.level === 3) {
      // Reverse: a thing is shown – which weather is it for?
      let item = null;
      choiceGame(root, ctx, {
        pool: Object.keys(WEATHER),
        options: 4,
        scene: (w) => { item = pick(ITEMS.filter((i) => i.w === w)); return ctx.el('span', { class: 'weather-item' }, item.icon); },
        prompt: () => ctx.tr({ de: `Wann brauchen wir ${item.acc.de}?`, en: `When do we need ${item.acc.en}?` }),
        render: (w) => ctx.el('span', { class: 'weather-option', style: { '--bg': WEATHER[w].bg } }, WEATHER[w].icon),
        onCorrect: () => ctx.tr(item.use),
        onWrong: (w) => ctx.tr({
          de: `Bei ${WEATHER[w].name.de}? Denk nochmal nach: Wofür ist ${item.acc.de}?`,
          en: `For ${WEATHER[w].name.en}? Think again: what is ${item.acc.en} for?`,
        }),
      });
      return;
    }

    const weathers = ctx.level === 1 ? ['rain', 'sun', 'snow'] : Object.keys(WEATHER);
    choiceGame(root, ctx, {
      pool: ITEMS.filter((i) => weathers.includes(i.w)),
      options: weathers.length,
      exclude: (item, target) => item.w === target.w, // only one right answer per task
      scene: (target) => weatherScene(target.w),
      prompt: (target) => ctx.tr(WEATHER[target.w].say),
      render: (item) => ctx.el('span', { class: 'weather-item' }, item.icon),
      onCorrect: (item) => ctx.tr(item.use),
      onWrong: (item) => ctx.tr({
        de: `${cap(item.acc.de)} brauchen wir, ${WEATHER[item.w].when.de}.`,
        en: `We need ${item.acc.en} ${WEATHER[item.w].when.en}.`,
      }),
    });
  },
};
