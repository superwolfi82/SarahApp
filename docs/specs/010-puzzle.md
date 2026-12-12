# 010 – Dino puzzle / Dino-Puzzle (`puzzle`)

Status: Released
Version introduced: 0.5.0
Age: 3+ (24 pieces from about 4½)

## Goals
- **Learns:** doing a jigsaw – comparing shapes (tabs, straight edges) and picture parts, spatial thinking,
  fine motor skills (dragging). Ends with a short dinosaur fact (information / curiosity).
- **Mindset / behaviour:** patience and persistence – the picture grows piece by piece. On the tricky level
  the picture preview is help she can ask for, and asking is praised.

## Gameplay
A board with dashed piece outlines and a tray with a few pieces (6, or 8 on tricky – not overwhelming;
new pieces appear as she places them). Two ways to place a piece:
- **drag** it onto the board – it snaps in when it is close to its place;
- **tap** the piece, then **tap** its place.

Three original pictures (drawn as SVG, no image files), taken in turn: a long-neck dinosaur by a volcano,
a Tyrannosaurus with a nest of eggs at sunset, and a Triceratops at night.

## Feedback
- Piece placed: happy sound; every 3rd piece in a row "Great, keep going!".
- Wrong place: the piece wiggles and goes back – "It doesn't fit there yet. Look at the edges and the picture!"
- Finished: the outlines disappear, "You finished the puzzle! Roaaar!" + a dino fact
  (e.g. "The Triceratops had three horns. Its name means: three-horned face."), then the celebration.

## Levels
Rounds 1–3 easy, 4–5 medium, then she chooses (see platform spec).

| Level | Pieces | Help on the board |
|-------|--------|-------------------|
| 🌱 Easy | 9 (3×3) | faint picture + outlines |
| 🌿 Medium | 12 (4×3) | very faint picture + outlines |
| 🌳 Tricky | 24 (6×4) | outlines only; "👀 Preview" shows the picture for 3 seconds; tip: start with the corners |

## Technical notes
Piece shapes are generated each round: every inner edge gets a random tab direction, and both neighbours
use the same curve (checked by a unit test). Each piece is the picture clipped to its outline.

## Acceptance criteria
- [x] 9, 12 and 24 pieces; outer edges straight, inner edges with tabs (unit test)
- [x] Drag-and-drop and tap-tap both work; wrong places give a hint (end-to-end tests)
- [x] Every picture has a name and a fact in DE and EN

## Observations
–
