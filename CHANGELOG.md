# Changelog

All notable changes. Versions follow `MAJOR.MINOR.PATCH`:
a new game = MINOR, a fix = PATCH, a big redesign = MAJOR.

## [0.6.0] – 2026-12-12

### Added
- Game: Patterns (011) – continue AB / AAB / ABC patterns; tricky: longer patterns and gaps in the middle.
- Game: Weather & clothes (012) – animated weather, choose what fits; tricky: the other way round.
- Game: Calm breathing (013) – breathe with a balloon and blow out the candles; no right or wrong.
- Game: Brushing teeth (014) – a 1–2 minute brushing timer, area by area, germs disappear.
- Game: Animal orchestra (015) – play tunes back on five singing animals, then make up a song.
- `choiceGame`: optional `scene` picture and `exclude` rule for wrong options.

### Changed
- Dino puzzle is now **Puzzle** 🧩: six pictures (new: whale in the sea, rocket in space, farm), she
  picks the picture and the number of pieces; the tricky level offers 24, 35 or 48 pieces.

## [0.5.0] – 2026-12-12

### Added
- Game: Dino puzzle (010) – real jigsaw pieces, 9 / 12 / 24 pieces by level, three original dinosaur
  pictures, drag or tap to place, a dino fact at the end, preview on request on the tricky level.

## [0.4.0] – 2026-12-12

### Added
- **Choose the challenge:** after 5 rounds of a game she picks 🌱 easy, 🌿 medium or 🌳 tricky.
  Choosing tricky is praised as brave, and a tricky round grows a big tree 🌳 in the garden.
- **Three levels in every game:** colour shades, counting to 12, animal sounds only, feelings in
  situations, memory pairs that belong together, shape riddles, 5-step routines (pizza, birthday cake).
- Game: Plus & Minus (008) – adding and taking away with pictures, up to 10.
- Game: Robot (009) – first coding with arrow cards, rocks on the tricky level, 💡 hints.

## [0.3.0] – 2026-12-12

### Added
- Game: Shapes (006) – circle, square, triangle; later star, heart, rectangle.
- Game: My day (007) – put daily routines in order (morning, bedtime, washing hands, going outside,
  a flower grows, tidying up).

## [0.2.0] – 2026-12-12

### Added
- Offline mode: a service worker caches the whole app on the first visit, so it works without
  internet afterwards (e.g. in the car or on a plane). Updates load in the background.

## [0.1.0] – 2026-12-12

### Added
- Platform: home screen with game tiles, growth garden, celebration screen, German/English switch,
  sound toggle, parents area behind a long press, spoken prompts, progress stored on the device.
- Games: Colours (001), Counting (002), Animals (003), Feelings (004), Memory (005).
- SDLC: process, platform spec, game spec template, backlog, unit + end-to-end tests,
  GitHub Actions pipeline that deploys `main` to GitHub Pages.
