# 010 – Puzzle (`puzzle`)

Status: Released
Version introduced: 0.5.0
Age: 3+ (24 pieces from about 4½, 35/48 pieces for 6+)
Changed: 0.6.0 – more pictures, picture and piece-count choice, 35 and 48 pieces

## Goals
- **Learns:** doing a jigsaw – comparing shapes (tabs, straight edges) and picture parts, spatial thinking,
  fine motor skills (dragging). Ends with a short fact about the picture (information / curiosity).
- **Mindset / behaviour:** patience and persistence – the picture grows piece by piece. On the tricky level
  the picture preview is help she can ask for, and asking is praised.

## Gameplay
A board with dashed piece outlines and a tray with a few pieces (6, or 8 on tricky – not overwhelming;
new pieces appear as she places them). Two ways to place a piece:
- **drag** it onto the board – it snaps in when it is close to its place;
- **tap** the piece, then **tap** its place.

First she chooses a picture and, with the buttons above it, how many pieces (choosing is part of the game).
Six original pictures (drawn as SVG, no image files): a long-neck dinosaur by a volcano, a Tyrannosaurus with
a nest of eggs at sunset, a Triceratops at night, a whale in the sea, a rocket in space with Saturn, and a farm
with a cow, a hen and chicks.

## Feedback
- Piece placed: happy sound; every 3rd piece in a row "Great, keep going!".
- Wrong place: the piece wiggles and goes back – "It doesn't fit there yet. Look at the edges and the picture!"
- Finished: the outlines disappear, "You finished the puzzle!" + a cheer (Roaaar! / Splash! / Moooo!) + a fact
  (e.g. "Whales are not fish. They breathe air like us."), then the celebration.

## Levels
Rounds 1–3 easy, 4–5 medium, then she chooses (see platform spec).

| Level | Pieces to choose from (first is preselected) | Help on the board |
|-------|--------|-------------------|
| 🌱 Easy | 9 (3×3) or 12 (4×3) | faint picture + outlines |
| 🌿 Medium | 12 or 24 (6×4) | very faint picture + outlines |
| 🌳 Tricky | 24, 35 (7×5) or 48 (8×6) | outlines only; "👀 Preview" shows the picture for 3 seconds; tip: start with the corners |

## Technical notes
Piece shapes are generated each round: every inner edge gets a random tab direction, and both neighbours
use the same curve (checked by a unit test). Each piece is the picture clipped to its outline.

## Acceptance criteria
- [x] 9, 12, 24, 35 and 48 pieces; outer edges straight, inner edges with tabs (unit test)
- [x] She picks the picture and the piece count (end-to-end test for 48 pieces)
- [x] Drag-and-drop and tap-tap both work; wrong places give a hint (end-to-end tests)
- [x] Every picture has a name and a fact in DE and EN

## Observations
–
