import { choiceGame } from '../../js/lib/choice.js';

// Each feeling comes with a simple, positive strategy (social-emotional learning).
const FEELINGS = [
  { icon: '😄', de: ['fröhlich', 'Wenn wir fröhlich sind, lachen wir.'], en: ['happy', 'When we are happy, we laugh.'] },
  { icon: '😢', de: ['traurig', 'Wenn jemand traurig ist, hilft eine Umarmung.'], en: ['sad', 'When someone is sad, a hug helps.'] },
  { icon: '😠', de: ['wütend', 'Wenn ich wütend bin, atme ich tief ein und aus.'], en: ['angry', 'When I am angry, I breathe in and out slowly.'] },
  { icon: '😨', de: ['ängstlich', 'Wenn ich Angst habe, halte ich eine Hand.'], en: ['scared', 'When I am scared, I hold a hand.'] },
  { icon: '😲', de: ['überrascht', 'Oh! Überraschungen sind spannend.'], en: ['surprised', 'Oh! Surprises are exciting.'] },
  { icon: '😴', de: ['müde', 'Wenn ich müde bin, ruhe ich mich aus.'], en: ['sleepy', 'When I am sleepy, I have a rest.'] },
];

export default {
  id: 'feelings',
  icon: '😊',
  color: '#fff0b8',
  title: { de: 'Gefühle', en: 'Feelings' },
  skills: {
    de: 'Gefühle in Gesichtern erkennen und benennen, einfache Strategien (atmen, trösten)',
    en: 'Recognising and naming feelings in faces, simple strategies (breathing, comforting)',
  },
  mindset: {
    de: 'Alle Gefühle sind okay – und man kann lernen, mit ihnen umzugehen.',
    en: 'All feelings are okay – and we can learn how to handle them.',
  },
  start(root, ctx) {
    const word = (f) => ctx.tr(f)[0];
    choiceGame(root, ctx, {
      pool: FEELINGS,
      options: ctx.plays < 3 ? 2 : 3,
      prompt: (f) => ctx.tr({ de: `Wer ist ${word(f)}?`, en: `Who is ${word(f)}?` }),
      render: (f) => ctx.el('span', { class: 'emoji face' }, f.icon),
      onCorrect: (f) => ctx.tr(f)[1],
      onWrong: (f, target) => ctx.tr({
        de: `Dieses Gesicht ist ${word(f)}. Wer ist ${word(target)}?`,
        en: `This face is ${word(f)}. Who is ${word(target)}?`,
      }),
      nextDelay: 4200,
    });
  },
};
