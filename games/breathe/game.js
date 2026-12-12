// Calm-down breathing: breathe in – the balloon grows; breathe out – a candle goes out.
// There is nothing to get right or wrong here.
const LEVELS = [
  { breaths: 3, inhale: 3000, hold: 0, exhale: 3000 },
  { breaths: 5, inhale: 4000, hold: 0, exhale: 4000 },
  { breaths: 4, inhale: 4000, hold: 2000, exhale: 6000 },
];

export default {
  id: 'breathe',
  icon: '🌬️',
  color: '#ede7f6',
  title: { de: 'Ruhig atmen', en: 'Calm breathing' },
  skills: {
    de: 'Langsam ein- und ausatmen lernen – eine Strategie, um sich zu beruhigen, wenn man wütend, traurig oder aufgeregt ist',
    en: 'Learning to breathe in and out slowly – a strategy to calm down when angry, sad or excited',
  },
  mindset: {
    de: 'Gefühle sind okay, und ich kann etwas tun, damit es mir besser geht. Kein Richtig oder Falsch – einfach mitatmen. Knifflig: einatmen, kurz halten, lange ausatmen.',
    en: 'Feelings are okay, and I can do something to feel better. No right or wrong – just breathe along. Tricky: breathe in, hold, breathe out long.',
  },
  start(root, ctx) {
    const cfg = LEVELS[ctx.level - 1];
    const promptEl = ctx.el('div', { class: 'prompt' });
    const balloon = ctx.el('div', { class: 'breath-balloon' }, ctx.el('span', { class: 'breath-word' }));
    const word = balloon.firstChild;
    const candles = Array.from({ length: cfg.breaths }, () => ctx.el('span', { class: 'candle' }, ctx.el('span', { class: 'flame' })));
    const cake = ctx.el('div', { class: 'breath-cake' }, ctx.el('div', { class: 'candles' }, candles), ctx.el('div', { class: 'cake-body' }));
    const startBtn = ctx.el('button', { class: 'show-btn start-btn', onclick: begin }, `▶️ ${ctx.tr({ de: 'Los geht\'s', en: 'Let\'s start' })}`);
    root.append(promptEl, ctx.el('div', { class: 'breath-stage' }, balloon, cake), startBtn);

    ctx.prompt(promptEl, ctx.tr({
      de: `Wir atmen zusammen ganz ruhig. Bei jedem Ausatmen pustest du eine Kerze aus. Tippe auf Los!`,
      en: `Let's breathe together, nice and calm. Each time you breathe out, you blow out a candle. Tap start!`,
    }));

    function set(text, scale, ms) {
      word.textContent = text;
      balloon.style.setProperty('--ms', `${ms}ms`);
      balloon.style.setProperty('--s', scale);
    }

    function breath(i) {
      if (i >= cfg.breaths) return end();
      set(ctx.tr({ de: 'Einatmen', en: 'Breathe in' }), 1, cfg.inhale);
      ctx.say(i === 0
        ? ctx.tr({ de: 'Tief einatmen durch die Nase …', en: 'Breathe in deeply through your nose …' })
        : ctx.tr({ de: 'Einatmen …', en: 'Breathe in …' }));
      let t = cfg.inhale;
      if (cfg.hold) {
        ctx.later(() => { word.textContent = ctx.tr({ de: 'Halten', en: 'Hold' }); ctx.say(ctx.tr({ de: 'Kurz halten …', en: 'Hold it …' })); }, t);
        t += cfg.hold;
      }
      ctx.later(() => {
        set(ctx.tr({ de: 'Auspusten', en: 'Blow out' }), 0.45, cfg.exhale);
        ctx.say(ctx.tr({ de: 'Und langsam auspusten …', en: 'And slowly blow out …' }));
      }, t);
      ctx.later(() => {
        candles[i].classList.add('out');
        ctx.attempt();
        breath(i + 1);
      }, t + cfg.exhale);
    }

    function begin() {
      startBtn.remove();
      ctx.sfx.tap();
      breath(0);
    }

    function end() {
      set('😌', 0.6, 1200);
      ctx.correct(cake, ctx.tr({
        de: 'Alle Kerzen sind aus! Spürst du, wie ruhig du bist? So kannst du atmen, wenn du wütend oder traurig bist.',
        en: 'All the candles are out! Can you feel how calm you are? You can breathe like this when you feel angry or sad.',
      }));
      ctx.later(() => ctx.finish(), 5000);
    }
  },
};
