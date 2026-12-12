import { choiceGame } from '../../js/lib/choice.js';

const ANIMALS = [
  { icon: '🐄', de: ['die Kuh', 'Muuuh'], en: ['the cow', 'moo'] },
  { icon: '🐶', de: ['der Hund', 'Wau wau'], en: ['the dog', 'woof woof'] },
  { icon: '🐱', de: ['die Katze', 'Miau'], en: ['the cat', 'meow'] },
  { icon: '🐑', de: ['das Schaf', 'Mäh'], en: ['the sheep', 'baa'] },
  { icon: '🐷', de: ['das Schwein', 'Oink oink'], en: ['the pig', 'oink oink'] },
  { icon: '🦆', de: ['die Ente', 'Quak quak'], en: ['the duck', 'quack quack'] },
  { icon: '🐓', de: ['der Hahn', 'Kikeriki'], en: ['the rooster', 'cock-a-doodle-doo'] },
  { icon: '🐴', de: ['das Pferd', 'Wiehern'], en: ['the horse', 'neigh'] },
  { icon: '🦁', de: ['der Löwe', 'Roaaar'], en: ['the lion', 'roar'] },
  { icon: '🐸', de: ['der Frosch', 'Quaak'], en: ['the frog', 'ribbit'] },
];

const cap = (s) => s[0].toUpperCase() + s.slice(1);

export default {
  id: 'animals',
  icon: '🐮',
  color: '#d9f2d0',
  title: { de: 'Tiere', en: 'Animals' },
  skills: { de: 'Tiere und ihre Laute kennen, Wortschatz', en: 'Animals and their sounds, vocabulary' },
  mindset: {
    de: 'Neugier: Jedes angetippte Tier wird benannt – auch die „falschen“. Stufe „knifflig“: nur der Laut.',
    en: 'Curiosity: every tapped animal is named – even the "wrong" ones. Tricky level: only the sound.',
  },
  start(root, ctx) {
    const [name, sound] = [(a) => ctx.tr(a)[0], (a) => ctx.tr(a)[1]];
    choiceGame(root, ctx, {
      pool: ANIMALS,
      options: ctx.level === 1 ? 3 : 4,
      // Tricky: only the sound is given – she has to know which animal makes it.
      prompt: (a) => (ctx.level === 3
        ? ctx.tr({ de: `Wer macht ${sound(a)}?`, en: `Who says ${sound(a)}?` })
        : ctx.tr({ de: `Wo ist ${name(a)}?`, en: `Where is ${name(a)}?` })),
      render: (a) => ctx.el('span', { class: 'emoji' }, a.icon),
      onCorrect: (a) => ctx.tr({
        de: `${cap(name(a))} macht ${sound(a)}!`,
        en: `${cap(name(a))} says ${sound(a)}!`,
      }),
      onWrong: (a, target) => (ctx.level === 3
        ? ctx.tr({
          de: `${cap(name(a))} macht ${sound(a)}. Wer macht ${sound(target)}?`,
          en: `${cap(name(a))} says ${sound(a)}. Who says ${sound(target)}?`,
        })
        : ctx.tr({
          de: `Das ist ${name(a)}. Wo ist ${name(target)}?`,
          en: `That is ${name(a)}. Where is ${name(target)}?`,
        })),
      nextDelay: 2600,
    });
  },
};
