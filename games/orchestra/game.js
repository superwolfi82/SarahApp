import { note } from '../../js/sound.js';
import { pick } from '../../js/util.js';

// A pentatonic scale: any order of these notes sounds nice together.
export const ANIMALS = [
  { icon: '🐸', freq: 523, type: 'square', vol: 0.07, de: 'Frosch', en: 'frog' },
  { icon: '🐱', freq: 587, type: 'triangle', vol: 0.18, de: 'Katze', en: 'cat' },
  { icon: '🐶', freq: 659, type: 'sawtooth', vol: 0.06, de: 'Hund', en: 'dog' },
  { icon: '🐮', freq: 784, type: 'sine', vol: 0.2, de: 'Kuh', en: 'cow' },
  { icon: '🐦', freq: 880, type: 'sine', vol: 0.14, de: 'Vogel', en: 'bird' },
];
const LEVELS = [{ notes: 2, tasks: 3 }, { notes: 3, tasks: 3 }, { notes: 4, tasks: 4 }];
const FREE_TAPS = 4; // taps of her own song before "Done" is offered
const STEP = 650;

/** A random tune of `n` animals, no animal twice in a row. */
export function makeTune(n) {
  const tune = [];
  while (tune.length < n) {
    const a = pick(ANIMALS.map((_, i) => i));
    if (a !== tune.at(-1)) tune.push(a);
  }
  return tune;
}

export default {
  id: 'orchestra',
  icon: '🎵',
  color: '#fce4ec',
  title: { de: 'Tier-Orchester', en: 'Animal orchestra' },
  skills: {
    de: 'Genau zuhören und Tonfolgen nachspielen (Gehör, Gedächtnis), dann ein eigenes Lied erfinden (Kreativität)',
    en: 'Listening closely and playing tunes back (hearing, memory), then making up her own song (creativity)',
  },
  mindset: {
    de: 'Üben macht besser: Ein falscher Ton ist kein Problem – sie hört die Melodie nochmal und spielt weiter. Zum Schluss gibt es kein Falsch, nur ihr Lied.',
    en: 'Practice makes progress: a wrong note is no problem – she hears the tune again and carries on. At the end there is no wrong, only her song.',
  },
  start(root, ctx) {
    const cfg = LEVELS[ctx.level - 1];
    const promptEl = ctx.el('div', { class: 'prompt' });
    const track = ctx.el('div', { class: 'tune-track' });
    const keys = ANIMALS.map((a, i) => ctx.el('button', { class: 'choice animal-key', 'data-note': i, onclick: () => tap(i) }, a.icon));
    const stage = ctx.el('div', { class: 'orchestra' }, keys);
    const tools = ctx.el('div', { class: 'orchestra-tools' });
    root.append(promptEl, track, stage, tools);

    let mode = 'listen'; // listen | echo | free
    let task = 0;
    let tune = [];
    let pos = 0;
    let mine = [];

    function sound(i, at = 0) {
      const a = ANIMALS[i];
      ctx.later(() => {
        note(a.freq, { type: a.type, vol: a.vol });
        keys[i].classList.remove('sing');
        void keys[i].offsetWidth;
        keys[i].classList.add('sing');
      }, at);
    }

    function setAnswer(i) {
      keys.forEach((k, j) => (j === i ? k.setAttribute('data-answer', 'true') : k.removeAttribute('data-answer')));
    }

    function showTrack(list, filled) {
      track.replaceChildren(...list.map((i, k) => ctx.el('span', { class: `tune-note${k < filled ? ' done' : ''}` }, k < filled ? ANIMALS[i].icon : '🎵')));
    }

    /** Plays the tune; afterwards it is her turn again (at the position she reached). */
    function playTune() {
      mode = 'listen';
      setAnswer(-1);
      tune.forEach((i, k) => sound(i, 600 + k * STEP));
      ctx.later(() => { mode = 'echo'; setAnswer(tune[pos]); }, 600 + tune.length * STEP);
    }

    function nextTask() {
      if (task >= cfg.tasks) return freePlay();
      tune = makeTune(cfg.notes);
      pos = 0;
      showTrack(tune, 0);
      ctx.prompt(promptEl, task === 0
        ? ctx.tr({ de: 'Hör gut zu und spiel die Tiere nach!', en: 'Listen carefully and play the animals back!' })
        : ctx.tr({ de: 'Hör zu …', en: 'Listen …' }));
      ctx.later(playTune, 1200);
    }

    function tap(i) {
      if (mode === 'listen') return;
      sound(i);
      if (mode === 'free') {
        mine.push(i);
        showTrack(mine.slice(-8), 8);
        if (mine.length === FREE_TAPS) {
          setAnswer(-1);
          done.setAttribute('data-answer', 'true');
          done.disabled = false;
          replay.disabled = false;
        }
        return;
      }
      if (i === tune[pos]) {
        pos++;
        showTrack(tune, pos);
        if (pos === tune.length) {
          mode = 'listen';
          setAnswer(-1);
          ctx.correct(track, ctx.tr({ de: 'Genau so klingt es!', en: 'That\'s exactly how it goes!' }));
          task++;
          ctx.later(nextTask, 2000);
        } else {
          ctx.attempt();
          setAnswer(tune[pos]);
        }
      } else {
        ctx.wrong(keys[i], ctx.tr({ de: `Das war ${ANIMALS[i].de}. Hör nochmal …`, en: `That was the ${ANIMALS[i].en}. Listen again …` }));
        ctx.later(playTune, 800);
        mode = 'listen';
        setAnswer(-1);
      }
    }

    const replay = ctx.el('button', {
      class: 'show-btn replay-btn',
      disabled: true,
      onclick: () => mine.slice(-8).forEach((i, k) => sound(i, k * STEP)),
    }, `▶️ ${ctx.tr({ de: 'Anhören', en: 'Listen' })}`);
    const done = ctx.el('button', {
      class: 'choice done-btn',
      disabled: true,
      onclick: () => {
        if (mode !== 'free') return;
        mode = 'listen';
        mine.slice(-8).forEach((i, k) => sound(i, k * STEP));
        ctx.correct(done, ctx.tr({ de: 'Was für ein schönes Lied! Du bist eine echte Musikerin.', en: 'What a lovely song! You are a real musician.' }));
        ctx.later(() => ctx.finish(), 600 + Math.min(mine.length, 8) * STEP + 1500);
      },
    }, `✅ ${ctx.tr({ de: 'Fertig', en: 'Done' })}`);

    function freePlay() {
      mode = 'free';
      mine = [];
      track.replaceChildren();
      tools.replaceChildren(replay, done);
      setAnswer(0); // in free play every animal is right
      ctx.prompt(promptEl, ctx.tr({
        de: 'Jetzt bist du dran: Erfinde dein eigenes Lied!',
        en: 'Now it\'s your turn: make up your own song!',
      }));
    }

    nextTask();
  },
};
