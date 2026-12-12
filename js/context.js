import { t, tr } from './i18n.js';
import { say } from './speech.js';
import { sfx } from './sound.js';
import * as store from './store.js';
import { pick, el } from './util.js';

// `?fast` speeds up all game timers (used by the automated tests).
const SPEED = new URLSearchParams(globalThis.location?.search).has('fast') ? 0.02 : 1;

/**
 * The API every game receives in start(root, ctx).
 * Games use it for feedback so that all games praise and encourage the same way.
 */
export function createContext(game, { onFinish, level = 1 }) {
  const timers = new Set();
  let tries = 0;
  let finished = false;

  const animate = (node, cls) => {
    if (!node) return;
    node.classList.remove(cls);
    void node.offsetWidth; // restart the animation
    node.classList.add(cls);
  };

  const ctx = {
    t,
    tr,
    say,
    sfx,
    el,
    /** How many rounds of this game were finished before (for growing difficulty). */
    plays: store.plays(game.id),
    /** Difficulty of this round: 1 easy, 2 medium, 3 tricky. Games must support all three. */
    level,

    /** setTimeout that is cancelled automatically when the game is left. */
    later(fn, ms) {
      const id = setTimeout(() => { timers.delete(id); fn(); }, ms * SPEED);
      timers.add(id);
      return id;
    },

    /** Shows the task as text (for grown-ups) with a speaker button, and says it. */
    prompt(target, text) {
      target.replaceChildren(
        el('button', { class: 'listen', 'aria-label': t('listen'), onclick: () => say(text) }, '🔊'),
        el('span', { class: 'prompt-text' }, text),
      );
      say(text, { queue: true });
    },

    /** Right answer: happy sound, pop animation, praise (+ optional extra sentence). */
    correct(node, extra = '') {
      tries++;
      sfx.correct();
      animate(node, 'pop');
      say(`${pick(t('praise'))} ${extra}`.trim());
    },

    /** Not yet right: soft sound, wiggle, encouragement or a teaching hint. Never a punishment. */
    wrong(node, hint = '') {
      tries++;
      sfx.oops();
      animate(node, 'wiggle');
      say(hint || pick(t('encourage')));
    },

    /** Count an attempt without other feedback (e.g. a flipped memory card). */
    attempt() { tries++; },

    /** Round finished: grow a flower and celebrate the effort. */
    finish() {
      if (finished) return;
      finished = true;
      store.recordRound(game.id, tries, level);
      onFinish({ tries, level });
    },

    /** Called by the app when the game is left. */
    dispose() {
      timers.forEach(clearTimeout);
      timers.clear();
      finished = true;
    },
  };
  return ctx;
}
