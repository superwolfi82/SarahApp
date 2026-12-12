import { pick, sampleWith, el } from '../util.js';

/** A row of dots showing how many tasks of the round are done. */
export function progressDots(total) {
  const dots = Array.from({ length: total }, () => el('span', { class: 'dot' }));
  const node = el('div', { class: 'progress', 'aria-hidden': 'true' }, dots);
  return { node, set: (n) => dots.forEach((d, i) => d.classList.toggle('on', i < n)) };
}

/**
 * Reusable "find the right one" game: several tasks per round, one correct option per task.
 *
 * cfg.pool          items to choose from
 * cfg.rounds        tasks per round (default 5)
 * cfg.options       options shown per task, or a function (ctx) => number
 * cfg.prompt(item)  task text, e.g. "Where is the cow?"
 * cfg.render(item)  content of an option button
 * cfg.onCorrect(item)        optional extra sentence after praise
 * cfg.onWrong(item, target)  optional teaching hint
 * cfg.nextDelay     ms before the next task (default 1700)
 * cfg.scene(item)   optional picture shown above the options (e.g. the weather)
 * cfg.exclude(item, target)  optional: true if `item` must not be offered next to `target`
 */
export function choiceGame(root, ctx, cfg) {
  const rounds = cfg.rounds ?? 5;
  const optionCount = typeof cfg.options === 'function' ? cfg.options(ctx) : (cfg.options ?? 3);
  const progress = progressDots(rounds);
  const promptEl = el('div', { class: 'prompt' });
  const area = el('div', { class: 'choices' });
  const sceneEl = cfg.scene ? el('div', { class: 'choice-scene' }) : null;
  root.append(...[progress.node, promptEl, sceneEl, area].filter(Boolean));

  let done = 0;
  let last = null;

  function next() {
    if (done >= rounds) return ctx.finish();
    let target;
    do { target = pick(cfg.pool); } while (cfg.pool.length > 1 && target === last);
    last = target;
    let locked = false;

    const pool = cfg.exclude ? cfg.pool.filter((x) => x === target || !cfg.exclude(x, target)) : cfg.pool;
    sceneEl?.replaceChildren(cfg.scene(target));
    const buttons = sampleWith(pool, target, optionCount).map((item) => {
      const isTarget = item === target;
      const btn = el('button', {
        class: 'choice',
        'data-answer': isTarget ? 'true' : null,
        onclick: () => {
          if (locked) return;
          if (isTarget) {
            locked = true;
            ctx.correct(btn, cfg.onCorrect?.(item) || '');
            done++;
            progress.set(done);
            ctx.later(next, cfg.nextDelay ?? 1700);
          } else {
            ctx.wrong(btn, cfg.onWrong?.(item, target) || '');
          }
        },
      }, cfg.render(item));
      return btn;
    });
    area.replaceChildren(...buttons);
    ctx.prompt(promptEl, cfg.prompt(target));
  }

  next();
}
