import { choiceGame } from '../../js/lib/choice.js';

// Each feeling: [word, a simple positive strategy, a situation for the tricky level] (social-emotional learning).
const FEELINGS = [
  { icon: '😄', de: ['fröhlich', 'Wenn wir fröhlich sind, lachen wir.', 'Tim bekommt ein Geschenk.'], en: ['happy', 'When we are happy, we laugh.', 'Tim gets a present.'] },
  { icon: '😢', de: ['traurig', 'Wenn jemand traurig ist, hilft eine Umarmung.', 'Lea hat ihren Teddy verloren.'], en: ['sad', 'When someone is sad, a hug helps.', 'Lea has lost her teddy.'] },
  { icon: '😠', de: ['wütend', 'Wenn ich wütend bin, atme ich tief ein und aus.', 'Jemand wirft Bens Turm um.'], en: ['angry', 'When I am angry, I breathe in and out slowly.', 'Someone knocks over Ben\'s tower.'] },
  { icon: '😨', de: ['ängstlich', 'Wenn ich Angst habe, halte ich eine Hand.', 'Es donnert ganz laut.'], en: ['scared', 'When I am scared, I hold a hand.', 'There is very loud thunder.'] },
  { icon: '😲', de: ['überrascht', 'Oh! Überraschungen sind spannend.', 'Plötzlich springt ein Clown aus der Kiste!'], en: ['surprised', 'Oh! Surprises are exciting.', 'Suddenly a clown jumps out of the box!'] },
  { icon: '😴', de: ['müde', 'Wenn ich müde bin, ruhe ich mich aus.', 'Mia hat den ganzen Tag gespielt. Jetzt ist es Abend.'], en: ['sleepy', 'When I am sleepy, I have a rest.', 'Mia played all day. Now it is evening.'] },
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
      options: ctx.level + 1,
      // Tricky: a little situation – she has to imagine how it feels.
      prompt: (f) => (ctx.level === 3
        ? ctx.tr({ de: `${ctx.tr(f)[2]} Wie fühlt sich das an?`, en: `${ctx.tr(f)[2]} How does that feel?` })
        : ctx.tr({ de: `Wer ist ${word(f)}?`, en: `Who is ${word(f)}?` })),
      render: (f) => ctx.el('span', { class: 'emoji face' }, f.icon),
      onCorrect: (f) => (ctx.level === 3 ? `${ctx.tr({ de: 'Genau,', en: 'Yes,' })} ${word(f)}. ${ctx.tr(f)[1]}` : ctx.tr(f)[1]),
      onWrong: (f, target) => (ctx.level === 3
        ? ctx.tr({
          de: `Dieses Gesicht ist ${word(f)}. Hör nochmal: ${ctx.tr(target)[2]}`,
          en: `This face is ${word(f)}. Listen again: ${ctx.tr(target)[2]}`,
        })
        : ctx.tr({
          de: `Dieses Gesicht ist ${word(f)}. Wer ist ${word(target)}?`,
          en: `This face is ${word(f)}. Who is ${word(target)}?`,
        })),
      nextDelay: ctx.level === 3 ? 5000 : 4200,
    });
  },
};
