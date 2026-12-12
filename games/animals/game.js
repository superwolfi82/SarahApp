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
    de: 'Neugier: Jedes angetippte Tier wird benannt – auch die „falschen“.',
    en: 'Curiosity: every tapped animal is named – even the "wrong" ones.',
  },
  start(root, ctx) {
    const [name, sound] = [(a) => ctx.tr(a)[0], (a) => ctx.tr(a)[1]];
    choiceGame(root, ctx, {
      pool: ANIMALS,
      options: ctx.plays < 3 ? 3 : 4,
      prompt: (a) => ctx.tr({ de: `Wo ist ${name(a)}?`, en: `Where is ${name(a)}?` }),
      render: (a) => ctx.el('span', { class: 'emoji' }, a.icon),
      onCorrect: (a) => ctx.tr({
        de: `${cap(name(a))} macht ${sound(a)}!`,
        en: `${cap(name(a))} says ${sound(a)}!`,
      }),
      onWrong: (a, target) => ctx.tr({
        de: `Das ist ${name(a)}. Wo ist ${name(target)}?`,
        en: `That is ${name(a)}. Where is ${name(target)}?`,
      }),
      nextDelay: 2600,
    });
  },
};
