# 000 – Platform

Status: Released
Version introduced: 0.1.0

## Vision
A growing collection of small, calm learning games for a young child (first user: our daughter, 3 years old),
played in the browser on a tablet or phone, in German and English, and shareable with other families.
It should build **diverse skills** (language, numbers, memory, feelings, everyday life) and a
**growth mindset**: "I can't do it *yet* – but practice makes me better."

## Users
- **Child (3+)**: cannot read, taps with fingers, short attention span (1–3 minutes per round).
- **Parent**: picks language and sound, sees what each game teaches, can reset progress.
- **Other families**: open a link, no installation or account needed.

## Growth-mindset principles (apply to every game)
1. **Praise effort and strategy**, never "you are smart". End-of-round messages praise trying and practising.
2. **No failure states**: no game over, no lives, no red crosses, no countdowns.
3. **Mistakes teach**: a wrong tap names what was tapped and repeats the question ("That's blue. Where is red?"),
   or shows a strategy (counting together).
4. **Grows with practice**: difficulty increases with the number of finished rounds (`ctx.plays`).
5. **Visible growth**: every finished round grows a flower in the garden on the home screen.
6. **Seek challenges**: after 5 rounds of a game she chooses the level herself (🌱 easy, 🌿 medium,
   🌳 tricky). Choosing tricky is praised as brave and a tricky round grows a big tree.

## Functional requirements
- Home screen with one big tile per game and the garden.
- Every task is **spoken** (Web Speech API) and shown as text with a 🔊 "listen again" button.
- Language switch DE/EN (default: device language); sound on/off.
- Celebration after each round: sticker, effort praise, "again" and "home".
- Levels: every game supports `ctx.level` 1–3. Rounds 1–3 of a game are easy, rounds 4–5 medium (automatic);
  from round 6 a level picker appears, remembering and highlighting her last choice per game.
- Parents area (opens on a 1.2 s long press): what each game teaches, rounds played, reset.
- Progress stored locally in `localStorage` (`spielgarten.v1`).

## Non-functional requirements
- Works in current Safari (iPad/iPhone) and Chrome (Android); portrait and landscape.
- Touch targets ≥ 64 px; no accidental zoom or text selection.
- No build step and no runtime dependencies: plain HTML, CSS and JavaScript modules.
- **Privacy**: no accounts, no ads, no analytics, no external requests. Emoji instead of image files.
- Respects "reduce motion".
- **Works offline** after the first visit (service worker `sw.js`, cache per version). Every app file
  must be listed in `PRECACHE` in `sw.js` (checked by a unit test).

## Architecture
- `index.html` loads `js/app.js` (hash routing: `#/`, `#/play/<id>`, `#/parents`).
- `js/games.js` is the registry; each game lives in `games/<id>/game.js` and exports:

```js
export default {
  id: 'colors', icon: '🎈', color: '#ffd6d6',
  title:   { de: '…', en: '…' },
  skills:  { de: '…', en: '…' },
  mindset: { de: '…', en: '…' },
  start(root, ctx) { /* build the game inside root */ },
};
```

- `ctx` (from `js/context.js`): `prompt`, `correct`, `wrong`, `attempt`, `finish`, `later`, `say`, `sfx`,
  `tr`, `t`, `el`, `plays`, `level` (1 easy, 2 medium, 3 tricky). Timers created with `ctx.later` stop automatically when the game is left.
- Modules must not touch the DOM at import time (they are imported by Node unit tests).

## Quality
See [../SDLC.md](../SDLC.md): unit tests, end-to-end tests on iPad and iPhone viewports, CI, Definition of Done.

## Hosting
GitHub Pages, deployed by GitHub Actions on every push to `main`.
