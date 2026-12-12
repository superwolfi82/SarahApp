import { progressDots } from '../../js/lib/choice.js';
import { shuffle } from '../../js/util.js';

// Each step: icon, [card label, phrase used in "First we ..., then we ..."].
const ROUTINES = [
  {
    title: { de: 'Am Morgen', en: 'In the morning' },
    steps: [
      { icon: '🌅', de: ['Aufwachen', 'wachen wir auf'], en: ['Wake up', 'we wake up'] },
      { icon: '👕', de: ['Anziehen', 'ziehen wir uns an'], en: ['Get dressed', 'we get dressed'] },
      { icon: '🥣', de: ['Frühstück', 'frühstücken wir'], en: ['Breakfast', 'we have breakfast'] },
      { icon: '🪥', de: ['Zähne putzen', 'putzen wir die Zähne'], en: ['Brush teeth', 'we brush our teeth'] },
    ],
  },
  {
    title: { de: 'Am Abend', en: 'At bedtime' },
    steps: [
      { icon: '🛁', de: ['Baden', 'baden wir'], en: ['Bath', 'we have a bath'] },
      { icon: '🪥', de: ['Zähne putzen', 'putzen wir die Zähne'], en: ['Brush teeth', 'we brush our teeth'] },
      { icon: '📖', de: ['Geschichte', 'lesen wir eine Geschichte'], en: ['Story', 'we read a story'] },
      { icon: '😴', de: ['Schlafen', 'schlafen wir'], en: ['Sleep', 'we go to sleep'] },
    ],
  },
  {
    title: { de: 'Hände waschen', en: 'Washing hands' },
    steps: [
      { icon: '🧼', de: ['Einseifen', 'seifen wir die Hände ein'], en: ['Soap', 'we soap our hands'] },
      { icon: '💧', de: ['Abspülen', 'spülen wir ab'], en: ['Rinse', 'we rinse them'] },
      { icon: '🧻', de: ['Abtrocknen', 'trocknen wir ab'], en: ['Dry', 'we dry them'] },
    ],
  },
  {
    title: { de: 'Rausgehen', en: 'Going outside' },
    steps: [
      { icon: '🧦', de: ['Socken', 'ziehen wir Socken an'], en: ['Socks', 'we put on socks'] },
      { icon: '👟', de: ['Schuhe', 'ziehen wir Schuhe an'], en: ['Shoes', 'we put on shoes'] },
      { icon: '🌳', de: ['Draußen spielen', 'spielen wir draußen'], en: ['Play outside', 'we play outside'] },
    ],
  },
  {
    title: { de: 'Eine Blume wächst', en: 'A flower grows' },
    steps: [
      { icon: '🌰', de: ['Samen', 'pflanzen wir einen Samen'], en: ['Seed', 'we plant a seed'] },
      { icon: '💧', de: ['Gießen', 'gießen wir ihn'], en: ['Water', 'we water it'] },
      { icon: '🌱', de: ['Wachsen', 'wächst er langsam'], en: ['Grow', 'it slowly grows'] },
      { icon: '🌻', de: ['Blühen', 'blüht die Blume'], en: ['Bloom', 'the flower blooms'] },
    ],
  },
  {
    title: { de: 'Aufräumen', en: 'Tidying up' },
    steps: [
      { icon: '🧸', de: ['Spielen', 'spielen wir'], en: ['Play', 'we play'] },
      { icon: '📦', de: ['Aufräumen', 'räumen wir auf'], en: ['Tidy up', 'we tidy up'] },
      { icon: '🍝', de: ['Essen', 'essen wir'], en: ['Eat', 'we eat'] },
    ],
  },
  {
    title: { de: 'Pizza backen', en: 'Making pizza' },
    steps: [
      { icon: '🫓', de: ['Teig ausrollen', 'rollen wir den Teig aus'], en: ['Roll the dough', 'we roll out the dough'] },
      { icon: '🍅', de: ['Tomatensoße', 'streichen wir Tomatensoße drauf'], en: ['Tomato sauce', 'we spread tomato sauce'] },
      { icon: '🧀', de: ['Käse', 'streuen wir Käse drüber'], en: ['Cheese', 'we sprinkle cheese'] },
      { icon: '🔥', de: ['Backen', 'backen wir die Pizza'], en: ['Bake', 'we bake the pizza'] },
      { icon: '🍕', de: ['Essen', 'essen wir sie'], en: ['Eat', 'we eat it'] },
    ],
  },
  {
    title: { de: 'Geburtstagskuchen', en: 'Birthday cake' },
    steps: [
      { icon: '🥚', de: ['Eier', 'schlagen wir die Eier auf'], en: ['Eggs', 'we crack the eggs'] },
      { icon: '🥣', de: ['Rühren', 'rühren wir den Teig'], en: ['Stir', 'we stir the batter'] },
      { icon: '🔥', de: ['Backen', 'backen wir den Kuchen'], en: ['Bake', 'we bake the cake'] },
      { icon: '🎂', de: ['Kerzen', 'stecken wir Kerzen drauf'], en: ['Candles', 'we put on the candles'] },
      { icon: '🥳', de: ['Feiern', 'feiern wir'], en: ['Party', 'we celebrate'] },
    ],
  },
];

const ROUNDS = 3;
// Number of steps per level: easy 3, medium 3–4, tricky 4–5.
const LENGTHS = [[3], [3, 4], [4, 5]];

export default {
  id: 'routines',
  icon: '🪥',
  color: '#cdeefa',
  title: { de: 'Tagesablauf', en: 'My day' },
  skills: {
    de: 'Reihenfolgen verstehen (zuerst, dann, zum Schluss), Alltagsroutinen, Hygiene',
    en: 'Understanding order (first, then, last), daily routines, hygiene',
  },
  mindset: {
    de: 'Schritt für Schritt: Große Dinge schafft man in kleinen Schritten – wie eine Blume, die wächst.',
    en: 'Step by step: big things are done in small steps – like a flower that grows.',
  },
  start(root, ctx) {
    const pool = ROUTINES.filter((r) => LENGTHS[ctx.level - 1].includes(r.steps.length));
    const routines = shuffle(pool).slice(0, ROUNDS);
    const label = (s) => ctx.tr(s)[0];
    const phrase = (s) => ctx.tr(s)[1];

    const progress = progressDots(ROUNDS);
    const promptEl = ctx.el('div', { class: 'prompt' });
    const slotsEl = ctx.el('div', { class: 'routine-slots' });
    const cardsEl = ctx.el('div', { class: 'choices routine-cards' });
    root.append(progress.node, promptEl, slotsEl, cardsEl);

    let done = 0;

    function story(steps) {
      const parts = steps.map(phrase);
      const last = parts.pop();
      return ctx.tr({
        de: `Zuerst ${parts[0]}, ${parts.slice(1).map((p) => `dann ${p}, `).join('')}und zum Schluss ${last}.`,
        en: `First ${parts[0]}, ${parts.slice(1).map((p) => `then ${p}, `).join('')}and at the end ${last}.`,
      });
    }

    function play(routine) {
      const { steps } = routine;
      let expected = 0;
      const slots = steps.map((_, i) => ctx.el('div', { class: 'slot' }, ctx.el('span', { class: 'slot-number' }, String(i + 1))));
      slotsEl.replaceChildren(...slots);

      const cards = shuffle(steps.map((step, order) => ({ step, order }))).map(({ step, order }) => {
        const card = ctx.el('button', {
          class: 'choice step-card',
          onclick: () => tap(card, step, order),
        }, ctx.el('span', { class: 'emoji' }, step.icon), ctx.el('span', { class: 'step-label' }, label(step)));
        card.dataset.order = order;
        return card;
      });
      const mark = () => cards.forEach((c) => c.toggleAttribute('data-answer', Number(c.dataset.order) === expected));
      mark();
      cardsEl.replaceChildren(...cards);

      function tap(card, step, order) {
        if (!card.classList.contains('choice')) return;
        if (order !== expected) {
          ctx.wrong(card, ctx.tr({ de: `${label(step)} kommt später. Was kommt jetzt?`, en: `${label(step)} comes later. What comes now?` }));
          return;
        }
        ctx.attempt();
        ctx.sfx.tap();
        card.classList.replace('choice', 'placed');
        card.removeAttribute('data-answer');
        slots[order].append(card);
        expected++;
        mark();
        if (expected < steps.length) {
          ctx.say(label(step));
          ctx.prompt(promptEl, ctx.tr({ de: 'Und was kommt dann?', en: 'And what comes next?' }));
          return;
        }
        // Whole routine in order: praise and tell the story of the steps.
        ctx.correct(slotsEl, story(steps));
        done++;
        progress.set(done);
        ctx.later(next, 2500 + steps.length * 1800);
      }

      ctx.prompt(promptEl, ctx.tr({
        de: `${ctx.tr(routine.title)}: Was kommt zuerst?`,
        en: `${ctx.tr(routine.title)}: What comes first?`,
      }));
    }

    function next() {
      if (done >= ROUNDS) return ctx.finish();
      play(routines[done]);
    }

    next();
  },
};
