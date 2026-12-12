# Changelog

All notable changes. Versions follow `MAJOR.MINOR.PATCH`:
a new game = MINOR, a fix = PATCH, a big redesign = MAJOR.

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
