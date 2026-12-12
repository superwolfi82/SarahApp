// Progress and settings, stored only on this device (localStorage).
// Loaded lazily so modules can be imported in Node tests without a browser.
const KEY = 'spielgarten.v1';
const DEFAULTS = { lang: null, sound: true, flowers: 0, trees: 0, plays: {}, tries: {}, levels: {} };
let state = null;

function load() {
  if (state) return state;
  try {
    state = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    state = { ...DEFAULTS };
  }
  return state;
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode: keep in memory */ }
}

export function get(key) { return load()[key]; }

export function set(key, value) { load()[key] = value; save(); }

export function plays(gameId) { return load().plays[gameId] || 0; }

/** A finished round grows one flower in the garden; a tricky round (level 3) grows a big tree. */
export function recordRound(gameId, tries, level = 1) {
  const s = load();
  s.plays[gameId] = (s.plays[gameId] || 0) + 1;
  s.tries[gameId] = (s.tries[gameId] || 0) + tries;
  s.flowers += 1;
  if (level === 3) s.trees = (s.trees || 0) + 1;
  save();
}

/** Level (1 easy, 2 medium, 3 tricky) she chose last time for a game, if any. */
export function chosenLevel(gameId) { return load().levels?.[gameId]; }

export function chooseLevel(gameId, level) {
  const s = load();
  s.levels = { ...s.levels, [gameId]: level };
  save();
}

export function reset() {
  const lang = load().lang;
  state = { ...DEFAULTS, plays: {}, tries: {}, levels: {}, lang };
  save();
}
