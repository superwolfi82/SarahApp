import * as store from './store.js';
import { getLang } from './i18n.js';

// Spoken prompts are essential: a 3-year-old cannot read.
const VOICE_LANG = { de: 'de-DE', en: 'en-GB' };
const synth = globalThis.speechSynthesis;

function voiceFor(lang) {
  const voices = synth?.getVoices() || [];
  const want = VOICE_LANG[lang];
  return voices.find((v) => v.lang.replace('_', '-') === want)
    || voices.find((v) => v.lang.toLowerCase().startsWith(lang));
}

/**
 * Speaks text in the current language.
 * queue=true waits for what is currently being said (e.g. praise, then next question).
 */
export function say(text, { queue = false } = {}) {
  if (!synth || !text || !store.get('sound')) return;
  if (!queue) synth.cancel();
  const lang = getLang();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = VOICE_LANG[lang];
  const voice = voiceFor(lang);
  if (voice) u.voice = voice;
  u.rate = 0.9;
  u.pitch = 1.15;
  synth.speak(u);
}

export function stopSpeaking() { synth?.cancel(); }
