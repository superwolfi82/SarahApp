import { note } from '../../js/sound.js';

// Zones of the mouth: position of the highlight and the germs, in % of the mouth picture.
const ZONES = {
  tl: { box: [8, 10, 42, 30], say: { de: 'Oben links', en: 'Top left' } },
  tr: { box: [50, 10, 42, 30], say: { de: 'Oben rechts', en: 'Top right' } },
  bl: { box: [8, 60, 42, 30], say: { de: 'Unten links', en: 'Bottom left' } },
  br: { box: [50, 60, 42, 30], say: { de: 'Unten rechts', en: 'Bottom right' } },
  chew: { box: [8, 34, 84, 30], say: { de: 'Jetzt die Kauflächen: oben drauf, hin und her', en: 'Now the chewing surfaces: on top, back and forth' } },
  tongue: { box: [30, 42, 40, 26], say: { de: 'Zum Schluss ganz sanft die Zunge', en: 'Last of all, gently brush your tongue' } },
};
const LEVELS = [
  { zones: ['tl', 'tr', 'bl', 'br'], secs: 15 },
  { zones: ['tl', 'tr', 'bl', 'br'], secs: 30 },
  { zones: ['tl', 'tr', 'bl', 'br', 'chew', 'tongue'], secs: 20 },
];
const GERMS = 3;
const TUNE = [523, 587, 659, 523, 659, 784, 659, 587]; // a short, gentle brushing melody

const MOUTH = `<svg viewBox="0 0 400 260" aria-hidden="true">
  <ellipse cx="200" cy="130" rx="195" ry="125" fill="#e57373"/>
  <ellipse cx="200" cy="130" rx="172" ry="104" fill="#5d1f1f"/>
  <path d="M40 60 Q200 10 360 60 L360 108 L40 108 Z" fill="#f48fb1"/>
  <path d="M40 200 Q200 250 360 200 L360 152 L40 152 Z" fill="#f48fb1"/>
  <ellipse class="tongue" cx="200" cy="150" rx="75" ry="34" fill="#ef9a9a"/>
  <g fill="#fff" stroke="#e0e0e0" stroke-width="2">
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${48 + i * 38.5}" y="${i === 0 || i === 7 ? 62 : 52}" width="34" height="${i === 0 || i === 7 ? 46 : 56}" rx="10"/>`).join('')}
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${48 + i * 38.5}" y="152" width="34" height="${i === 0 || i === 7 ? 44 : 52}" rx="10"/>`).join('')}
  </g>
</svg>`;

export default {
  id: 'teeth',
  icon: '🦷',
  color: '#e0f2f1',
  title: { de: 'Zähne putzen', en: 'Brushing teeth' },
  skills: {
    de: 'Zähneputzen mit Zeitgefühl: alle Seiten der Reihe nach, lange genug – eine gesunde Gewohnheit, mit dem Tablet als Putzuhr',
    en: 'Brushing with a sense of time: all sides in turn, long enough – a healthy habit, with the tablet as a brushing timer',
  },
  mindset: {
    de: 'Dranbleiben bis zum Schluss: Jeder Bereich zählt, die Bakterien verschwinden nach und nach. Knifflig: auch Kauflächen und Zunge (2 Minuten).',
    en: 'Keep going to the end: every area counts, the germs disappear bit by bit. Tricky: chewing surfaces and tongue too (2 minutes).',
  },
  start(root, ctx) {
    const cfg = LEVELS[ctx.level - 1];
    const promptEl = ctx.el('div', { class: 'prompt' });
    const mouth = ctx.el('div', { class: 'mouth', innerHTML: MOUTH });
    const brush = ctx.el('span', { class: 'brush' }, '🪥');
    const zoneEls = cfg.zones.map((z) => {
      const [x, y, w, h] = ZONES[z].box;
      const germs = Array.from({ length: GERMS }, (_, i) => ctx.el('span', { class: 'germ', style: { left: `${18 + i * 30}%`, top: `${i % 2 ? 50 : 15}%` } }, '🦠'));
      const node = ctx.el('div', { class: `zone zone-${z}`, style: { left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` } }, germs);
      mouth.append(node);
      return { z, node, germs };
    });
    mouth.append(brush);
    const bar = ctx.el('div', { class: 'teeth-bar' }, ctx.el('span'));
    const fill = bar.firstChild;
    const startBtn = ctx.el('button', { class: 'show-btn start-btn', onclick: begin }, `▶️ ${ctx.tr({ de: 'Los geht\'s', en: 'Let\'s start' })}`);
    root.append(promptEl, mouth, bar, startBtn);
    const total = cfg.zones.length * cfg.secs;

    ctx.prompt(promptEl, ctx.tr({
      de: `Hol deine Zahnbürste! Wir putzen ${total >= 120 ? 'zwei Minuten' : 'eine Minute'} lang und verjagen alle Bakterien.`,
      en: `Get your toothbrush! We'll brush for ${total >= 120 ? 'two minutes' : 'one minute'} and chase away all the germs.`,
    }));

    let elapsed = 0;
    function tick() {
      elapsed++;
      fill.style.width = `${(elapsed / total) * 100}%`;
      if (elapsed % 2 === 0) note(TUNE[(elapsed / 2) % TUNE.length], { dur: 0.35, type: 'triangle', vol: 0.06 });
      if (elapsed < total) ctx.later(tick, 1000);
    }

    function zone(i) {
      zoneEls.forEach((z) => z.node.classList.remove('active'));
      if (i >= zoneEls.length) return end();
      const { z, node, germs } = zoneEls[i];
      node.classList.add('active');
      const [x, y, w, h] = ZONES[z].box;
      brush.style.left = `${x + w / 2}%`;
      brush.style.top = `${y + h / 2}%`;
      ctx.say(`${ctx.tr(ZONES[z].say)}!`);
      germs.forEach((g, k) => ctx.later(() => { g.classList.add('gone'); ctx.attempt(); }, ((k + 1) / (GERMS + 0.5)) * cfg.secs * 1000));
      if (i === Math.floor(zoneEls.length / 2)) ctx.later(() => ctx.say(ctx.tr({ de: 'Super, schon die Hälfte!', en: 'Great, halfway there!' })), 400);
      ctx.later(() => { ctx.sfx.tap(); zone(i + 1); }, cfg.secs * 1000);
    }

    function begin() {
      startBtn.remove();
      mouth.classList.add('brushing');
      ctx.later(tick, 1000);
      zone(0);
    }

    function end() {
      mouth.classList.remove('brushing');
      brush.remove();
      ctx.correct(mouth, ctx.tr({
        de: 'Alle Bakterien sind weg! Deine Zähne glänzen. Jetzt ausspucken und Mund ausspülen.',
        en: 'All the germs are gone! Your teeth are sparkling. Now spit and rinse your mouth.',
      }));
      ctx.later(() => ctx.finish(), 4500);
    }
  },
};
