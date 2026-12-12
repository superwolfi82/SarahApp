import * as store from './store.js';

// Tiny synthesized sound effects (no audio files needed).
let ac = null;

function audio() {
  const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (!AC) return null;
  ac ??= new AC();
  if (ac.state === 'suspended') ac.resume();
  return ac;
}

function tone(freq, at, dur, type = 'sine', vol = 0.18) {
  const a = audio();
  if (!a) return;
  const t0 = a.currentTime + at;
  const osc = a.createOscillator();
  const gain = a.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(vol, t0);
  gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(gain).connect(a.destination);
  osc.start(t0);
  osc.stop(t0 + dur);
}

function play(notes, type, vol) {
  if (!store.get('sound')) return;
  notes.forEach(([f, at, d]) => tone(f, at, d, type, vol));
}

export const sfx = {
  correct: () => play([[523, 0, 0.18], [659, 0.09, 0.18], [784, 0.18, 0.25]]),
  // Deliberately soft and friendly: a mistake is not a punishment.
  oops: () => play([[392, 0, 0.15], [330, 0.12, 0.2]], 'triangle', 0.12),
  tap: () => play([[660, 0, 0.07]], 'triangle', 0.08),
  win: () => play([[523, 0, 0.2], [659, 0.12, 0.2], [784, 0.24, 0.2], [1047, 0.36, 0.45]]),
};

/** One musical note (for the music games). Respects the sound switch. */
export function note(freq, { dur = 0.45, type = 'sine', vol = 0.16, at = 0 } = {}) {
  play([[freq, at, dur]], type, vol);
}
