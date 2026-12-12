# 🌷 Spielgarten / Play Garden

Small learning games for a 3-year-old, playable in the browser on a tablet or phone, in **German and English**.
The collection grows over time and can be shared with other families via a public link.

Every game is built around a **growth mindset**: effort is praised instead of talent, mistakes are
"not yet" moments that teach something, games get a little harder with practice, and every finished
round grows a flower in the child's garden. After a few rounds she can choose the challenge herself
(🌱 easy, 🌿 medium, 🌳 tricky) – choosing the tricky one is praised as brave and grows a tree.

| Game | Learns | Mindset |
|------|--------|---------|
| 🎈 Farben / Colours | recognising and naming colours | mistakes are learning moments |
| 🔢 Zählen / Counting | counting to 5 (later 8) | strategy over guessing |
| 🐮 Tiere / Animals | animals and their sounds | curiosity |
| 😊 Gefühle / Feelings | naming feelings, coping strategies | all feelings are okay |
| 🃏 Memo / Memory | memory, concentration | persistence – it grows with practice |
| 🔺 Formen / Shapes | shapes and their features | look carefully |
| 🪥 Tagesablauf / My day | order of daily routines, hygiene | step by step |
| 🦕 Dino-Puzzle / Dino puzzle | jigsaw with 9, 12 or 24 pieces, dino facts | patience, piece by piece |
| ➕ Plus & Minus | adding and taking away up to 10 | strategies, asking for help |
| 🤖 Roboter / Robot | first coding: planning steps, directions | debugging is normal |

<p>
  <img src="docs/screenshots/home-tablet.png" width="48%" alt="Home screen on a tablet">
  <img src="docs/screenshots/counting-tablet.png" width="48%" alt="Counting game">
  <img src="docs/screenshots/colors-tablet.png" width="48%" alt="Colours game">
  <img src="docs/screenshots/celebrate-tablet.png" width="48%" alt="Celebration after a round">
  <img src="docs/screenshots/shapes-tablet.png" width="48%" alt="Shapes game">
  <img src="docs/screenshots/routines-tablet.png" width="48%" alt="My day: putting a routine in order">
  <img src="docs/screenshots/level-picker-tablet.png" width="48%" alt="Choose the challenge">
  <img src="docs/screenshots/robot-tablet.png" width="48%" alt="Robot: first coding">
  <img src="docs/screenshots/puzzle-tablet.png" width="48%" alt="Dino puzzle">
</p>

## Run it locally

Needs only [Node.js](https://nodejs.org) 20+ (no build step, no frameworks).

```bash
npm start          # → http://localhost:8080
npm install        # once, for the browser tests
npm test           # unit + end-to-end tests
```

To try it on a tablet in your home network, open `http://<your-computer-ip>:8080`.

## How we work (SDLC)

Idea → **Spec** → Build → **Test** → **Release** → Observe. See [docs/SDLC.md](docs/SDLC.md).

- Product & platform spec: [docs/specs/000-platform.md](docs/specs/000-platform.md)
- Game specs: [docs/specs/](docs/specs/) · idea collection: [docs/IDEAS.md](docs/IDEAS.md)
- Release notes: [CHANGELOG.md](CHANGELOG.md)

## Project layout

```
index.html, css/, assets/   app shell, styles, icon
js/app.js                   routing, home screen, garden, parents area, celebration
js/context.js               the API every game gets (praise, hints, timers, finish)
js/lib/choice.js            reusable "find the right one" game
js/games.js                 game registry
games/<id>/game.js          one folder per game
docs/                       SDLC, specs, backlog
tests/                      unit tests (Node) and end-to-end tests (Playwright)
```

## Privacy

No accounts, no ads, no tracking, no network calls. After the first visit it also works offline. Progress is stored only in the browser
(`localStorage`) of the device.
