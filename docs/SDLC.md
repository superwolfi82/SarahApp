# Development process (SDLC)

A deliberately small process: every game starts as a short spec, is checked by automated tests,
and is released by merging to `main`.

```
 1 Idea ──▶ 2 Spec ──▶ 3 Build ──▶ 4 Test ──▶ 5 Release ──▶ 6 Observe
   ▲                                                            │
   └──────────────────── learnings go back to the backlog ◀─────┘
```

## 1. Idea
Add an idea card to [IDEAS.md](IDEAS.md): what she would learn, which mindset/behaviour it supports,
a short sketch of the gameplay. Pick the next game where the coverage table shows a gap and mark it ⭐.

## 2. Spec
1. Copy [specs/TEMPLATE.md](specs/TEMPLATE.md) to `specs/NNN-<game-id>.md` (next free number).
2. Fill in goals, gameplay, feedback, difficulty and acceptance criteria. Keep it to one page.
3. Status: `Draft` → `Approved` once you are happy with it. Only approved specs get built.
4. In [IDEAS.md](IDEAS.md), set the idea to 📝 and link the spec.

The platform rules every game must follow live in [specs/000-platform.md](specs/000-platform.md).

## 3. Build
1. Work on a branch (`game/<id>` or `fix/<topic>`).
2. Create `games/<id>/game.js` (export `id`, `icon`, `color`, `title`, `skills`, `mindset`, `start(root, ctx)`).
   For "find the right one" games, reuse `choiceGame` from `js/lib/choice.js`.
3. Register it in `js/games.js` and add its file to `PRECACHE` in `sw.js` (for offline mode).
4. Use `ctx.correct()`, `ctx.wrong()`, `ctx.finish()` for feedback, never your own scoring or failure screens.

## 4. Test
- `npm test` must be green: unit tests (contract, translations, spec ↔ game, version) and
  end-to-end tests (every game played to the end on an iPad- and an iPhone-sized screen).
- Manual check on a real tablet (see checklist below). CI runs `npm test` on every push.

## 5. Release
1. Set the spec status to `Released` and move the idea to *Already built* in [IDEAS.md](IDEAS.md).
2. Bump the version in `package.json`, `js/version.js` **and** `sw.js`, add a `CHANGELOG.md` entry
   (tests check they agree).
3. Merge to `main` → GitHub Actions tests and deploys to GitHub Pages automatically.

## 6. Observe
Play together. Note in the spec's *Observations* section what worked, what was too hard or too easy,
and turn it into new idea cards.

## Definition of Done
- [ ] Spec approved, acceptance criteria met
- [ ] German and English text and speech
- [ ] Playable without reading (spoken prompt, pictures)
- [ ] No "game over", no red crosses, no timers that pressure
- [ ] Mistakes give a helpful hint; the round always ends with praise for effort
- [ ] Touch targets ≥ 64 px; works in portrait and landscape
- [ ] `npm test` green; manually tried on a tablet
- [ ] Version bumped, CHANGELOG updated, spec set to `Released`

## Manual tablet checklist
- [ ] Prompts are spoken (first tap may be needed to unlock audio on iOS)
- [ ] Sound toggle mutes speech and sounds
- [ ] Nothing zooms or selects text when tapping fast or double-tapping
- [ ] Rotating the device keeps everything usable
- [ ] 🏠 always brings her back home; the parents area does not open on a short tap
