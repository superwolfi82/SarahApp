import { GAMES } from './games.js';
import { t, tr, getLang, setLang, LANGS } from './i18n.js';
import { createContext } from './context.js';
import { say, stopSpeaking } from './speech.js';
import { sfx } from './sound.js';
import * as store from './store.js';
import { pick, el } from './util.js';
import { VERSION } from './version.js';

const app = document.getElementById('app');
const topbar = document.getElementById('topbar');
const overlay = document.getElementById('overlay');
const FLOWERS = ['🌷', '🌻', '🌼', '🌸', '🌹', '🌺', '💐', '🌿'];
const CHOICE_AFTER = 5; // rounds of a game before she may choose the level herself
const STICKERS = ['🦄', '🐻', '🦋', '🐢', '🚀', '🌈', '🐳', '🦊', '🐝', '🍓', '⭐', '🐞'];

let activeCtx = null;

// ---------- routing (#/, #/play/<id>, #/parents) ----------

function route() {
  activeCtx?.dispose();
  activeCtx = null;
  stopSpeaking();
  hideOverlay();
  document.documentElement.lang = getLang();
  document.title = t('appName');

  const [, view, id] = location.hash.split('/');
  const game = view === 'play' && GAMES.find((g) => g.id === id);
  if (game) return renderGame(game);
  if (view === 'parents') return renderParents();
  renderHome();
}

const go = (hash) => { location.hash = hash; };

// ---------- shared header ----------

function header({ back = false, title = t('appName'), extras = [] } = {}) {
  topbar.replaceChildren(
    back
      ? el('button', { class: 'icon-btn', 'aria-label': t('home'), onclick: () => go('#/') }, '🏠')
      : el('span', { class: 'icon-btn logo', 'aria-hidden': 'true' }, '🌷'),
    el('h1', { class: 'title' }, title),
    el('div', { class: 'top-actions' }, ...extras),
  );
}

function soundButton() {
  const on = store.get('sound');
  return el('button', {
    class: 'icon-btn',
    'aria-label': on ? t('soundOn') : t('soundOff'),
    onclick: () => { store.set('sound', !on); if (!on) sfx.tap(); route(); },
  }, on ? '🔊' : '🔇');
}

function langButton() {
  const nextLang = LANGS[(LANGS.indexOf(getLang()) + 1) % LANGS.length];
  return el('button', {
    class: 'icon-btn lang',
    'aria-label': t('language'),
    onclick: () => { setLang(nextLang); route(); },
  }, getLang().toUpperCase());
}

/** Parents button opens only on a long press, so small fingers don't land there by accident. */
function parentsButton() {
  let timer = null;
  const cancel = () => { clearTimeout(timer); btn.classList.remove('holding'); };
  const btn = el('button', {
    class: 'icon-btn parents-btn',
    'aria-label': t('holdForParents'),
    title: t('holdForParents'),
    onpointerdown: () => {
      btn.classList.add('holding');
      timer = setTimeout(() => { cancel(); go('#/parents'); }, 1200);
    },
    onpointerup: cancel,
    onpointerleave: cancel,
    onpointercancel: cancel,
    oncontextmenu: (e) => e.preventDefault(),
    onkeydown: (e) => { if (e.key === 'Enter') go('#/parents'); },
  }, '👪');
  return btn;
}

// ---------- views ----------

function garden() {
  const n = store.get('flowers');
  const trees = Math.min(store.get('trees') || 0, n, 20);
  const shown = Math.min(n - trees, 40);
  const flowers = [
    ...Array.from({ length: trees }, () => el('span', { class: 'tree' }, '🌳')),
    ...Array.from({ length: shown }, (_, i) => el('span', { class: 'flower' }, FLOWERS[i % FLOWERS.length])),
  ];
  return el('section', { class: 'garden', 'aria-label': t('garden') },
    el('div', { class: 'garden-title' }, `${t('garden')} · ${n} 🌱`),
    el('div', { class: 'garden-bed' }, n ? flowers : el('span', { class: 'garden-empty' }, t('gardenEmpty'))),
  );
}

function renderHome() {
  header({ extras: [langButton(), soundButton(), parentsButton()] });
  const tiles = GAMES.map((g) => el('button', {
    class: 'tile',
    style: { '--tile': g.color },
    'data-game': g.id,
    onclick: () => { say(tr(g.title)); go(`#/play/${g.id}`); },
  }, el('span', { class: 'tile-icon' }, g.icon), el('span', { class: 'tile-title' }, tr(g.title))));
  app.className = 'app home';
  app.replaceChildren(el('div', { class: 'tiles' }, tiles), garden());
}

function renderGame(game) {
  header({ back: true, title: `${game.icon} ${tr(game.title)}`, extras: [soundButton()] });
  app.className = `app game game-${game.id}`;
  const root = el('div', { class: 'game-root' });
  app.replaceChildren(root);
  const plays = store.plays(game.id);
  const auto = plays < 3 ? 1 : 2;
  if (plays < CHOICE_AFTER) return startGame(game, root, auto);
  levelPicker(root, game, store.chosenLevel(game.id) ?? auto);
}

function startGame(game, root, level) {
  root.replaceChildren();
  activeCtx = createContext(game, { level, onFinish: (result) => celebrate(game, result) });
  game.start(root, activeCtx);
}

/** "Choose the challenge": choosing the tricky level is praised on its own. */
function levelPicker(root, game, preselected) {
  const plants = ['🌱', '🌿', '🌳'];
  root.append(
    el('div', { class: 'prompt' },
      el('button', { class: 'listen', 'aria-label': t('listen'), onclick: () => say(t('chooseLevel')) }, '🔊'),
      el('span', { class: 'prompt-text' }, t('chooseLevel'))),
    el('div', { class: 'levels' }, t('levels').map((name, i) => el('button', {
      class: `level-btn level-${i + 1}${preselected === i + 1 ? ' last' : ''}`,
      'data-level': i + 1,
      onclick: () => {
        const level = i + 1;
        store.chooseLevel(game.id, level);
        sfx.tap();
        if (level === 3) say(t('trickyBrave'));
        startGame(game, root, level);
      },
    }, el('span', { class: 'level-plant' }, plants[i]), el('span', { class: 'level-name' }, name)))),
  );
  say(t('chooseLevel'));
}

function renderParents() {
  header({ back: true, title: t('parentsTitle'), extras: [langButton(), soundButton()] });
  app.className = 'app parents';
  const plays = store.get('plays');
  app.replaceChildren(
    el('p', { class: 'intro' }, t('parentsIntro')),
    el('div', { class: 'parent-games' }, GAMES.map((g) => el('article', { class: 'parent-game' },
      el('h2', {}, `${g.icon} ${tr(g.title)}`, el('small', {}, ` · ${plays[g.id] || 0} ${t('rounds')}`)),
      el('p', {}, el('strong', {}, `${t('skills')}: `), tr(g.skills)),
      el('p', {}, el('strong', {}, `${t('mindset')}: `), tr(g.mindset)),
    ))),
    el('button', {
      class: 'danger',
      onclick: () => { if (confirm(t('resetConfirm'))) { store.reset(); go('#/'); } },
    }, `🗑️ ${t('resetProgress')}`),
    el('p', { class: 'version' }, `${t('version')} ${VERSION}`),
  );
}

// ---------- celebration after a round ----------

function celebrate(game, { level } = {}) {
  sfx.win();
  const message = pick(t('effortPraise'));
  say(`${t('done')} ${message} ${level === 3 ? t('newTree') : ''}`.trim());
  const burst = Array.from({ length: 14 }, (_, i) => el('span', {
    class: 'burst',
    style: { '--a': `${(360 / 14) * i}deg`, '--d': `${(i % 3) * 0.08}s` },
  }, pick(FLOWERS)));
  overlay.replaceChildren(el('div', { class: 'celebrate', role: 'dialog', 'aria-label': t('done') },
    ...burst,
    el('div', { class: 'sticker' }, pick(STICKERS)),
    el('h2', {}, t('done')),
    el('p', {}, message),
    el('p', { class: 'new-flower' }, level === 3 ? `🌳 ${t('newTree')}` : `🌱 ${t('newFlower')}`),
    el('div', { class: 'celebrate-actions' },
      el('button', { class: 'big-btn again', onclick: route }, `🔁 ${t('again')}`),
      el('button', { class: 'big-btn', onclick: () => go('#/') }, `🏠 ${t('home')}`),
    ),
  ));
  overlay.hidden = false;
}

function hideOverlay() {
  overlay.hidden = true;
  overlay.replaceChildren();
}

window.addEventListener('hashchange', route);
route();

// Offline support: cache the app after the first visit (see sw.js).
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => { /* still works online */ });
}
