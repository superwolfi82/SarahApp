import * as store from './store.js';

export const LANGS = ['de', 'en'];

export const STRINGS = {
  de: {
    appName: 'Spielgarten',
    home: 'Start',
    parents: 'Eltern',
    holdForParents: 'Für Eltern: gedrückt halten',
    listen: 'Nochmal hören',
    again: 'Nochmal',
    soundOn: 'Ton an',
    soundOff: 'Ton aus',
    language: 'Sprache',
    garden: 'Dein Garten',
    gardenEmpty: 'Spiel ein Spiel, dann wächst hier eine Blume!',
    done: 'Geschafft!',
    praise: ['Super!', 'Toll!', 'Juhu!', 'Prima!', 'Klasse!', 'Ja, genau!'],
    encourage: ['Fast! Versuch es nochmal.', 'Noch nicht – probier weiter!', 'Hmm, schau nochmal genau.'],
    effortPraise: [
      'Du hast nicht aufgegeben. Darum hast du es geschafft!',
      'Du hast fleißig geübt. Dein Gehirn ist gewachsen!',
      'Fehler helfen beim Lernen. Du hast toll weitergemacht!',
      'Du hast es immer wieder probiert. Super!',
      'Mit Üben wirst du immer besser!',
    ],
    newFlower: 'Eine neue Blume wächst in deinem Garten!',
    newTree: 'Ein großer Baum wächst in deinem Garten, weil du dich getraut hast!',
    chooseLevel: 'Wie schwer soll es sein?',
    levels: ['Leicht', 'Mittel', 'Knifflig'],
    trickyBrave: 'Du hast das Knifflige gewählt. Das ist mutig!',
    parentsTitle: 'Für Eltern',
    parentsIntro:
      'Kleine Lernspiele für Kinder ab etwa 3 Jahren. Jedes Spiel lobt Anstrengung statt Talent, ' +
      'macht aus Fehlern Lernmomente („noch nicht“) und wird mit der Zeit etwas schwieriger. ' +
      'Für jede geschaffte Runde wächst eine Blume im Garten. Nach 5 Runden eines Spiels darf Ihr Kind selbst ' +
      'wählen, wie schwer es sein soll – wer „knifflig“ wählt, wird für den Mut gelobt und bekommt einen Baum. ' +
      'Alle Daten bleiben auf diesem Gerät.',
    skills: 'Lernt',
    mindset: 'Haltung',
    rounds: 'Runden',
    resetProgress: 'Fortschritt löschen',
    resetConfirm: 'Garten und Fortschritt wirklich löschen?',
    version: 'Version',
  },
  en: {
    appName: 'Play Garden',
    home: 'Home',
    parents: 'Parents',
    holdForParents: 'For parents: press and hold',
    listen: 'Listen again',
    again: 'Again',
    soundOn: 'Sound on',
    soundOff: 'Sound off',
    language: 'Language',
    garden: 'Your garden',
    gardenEmpty: 'Play a game and a flower will grow here!',
    done: 'You did it!',
    praise: ['Great!', 'Yay!', 'Well done!', 'Super!', 'Yes, that\'s it!', 'Wonderful!'],
    encourage: ['Almost! Try again.', 'Not yet – keep trying!', 'Hmm, look again carefully.'],
    effortPraise: [
      'You didn\'t give up. That\'s why you did it!',
      'You practised hard. Your brain grew!',
      'Mistakes help us learn. You kept going!',
      'You tried again and again. Great job!',
      'The more you practise, the better you get!',
    ],
    newFlower: 'A new flower is growing in your garden!',
    newTree: 'A big tree is growing in your garden because you were brave!',
    chooseLevel: 'How hard should it be?',
    levels: ['Easy', 'Medium', 'Tricky'],
    trickyBrave: 'You chose the tricky one. That\'s brave!',
    parentsTitle: 'For parents',
    parentsIntro:
      'Small learning games for children from about 3 years. Every game praises effort instead of talent, ' +
      'turns mistakes into learning moments ("not yet") and gets a little harder over time. ' +
      'Each finished round grows a flower in the garden. After 5 rounds of a game your child may choose how hard ' +
      'it should be – choosing "tricky" is praised as brave and grows a tree. All data stays on this device.',
    skills: 'Learns',
    mindset: 'Mindset',
    rounds: 'rounds',
    resetProgress: 'Reset progress',
    resetConfirm: 'Really delete the garden and all progress?',
    version: 'Version',
  },
};

export function getLang() {
  const saved = store.get('lang');
  if (LANGS.includes(saved)) return saved;
  const nav = (globalThis.navigator?.language || 'de').slice(0, 2);
  return LANGS.includes(nav) ? nav : 'en';
}

export function setLang(lang) {
  store.set('lang', lang);
  document.documentElement.lang = lang;
}

/** UI string for the current language (may be an array for random phrases). */
export function t(key) {
  return STRINGS[getLang()][key] ?? STRINGS.en[key] ?? key;
}

/** Picks the current language from a game's { de, en } object. */
export function tr(obj) {
  return obj?.[getLang()] ?? obj?.en ?? '';
}
