# 009 – Robot path / Roboter (`robot`)

Status: Released
Version introduced: 0.4.0
Age: 4½+ (easy level from 4)

## Goals
- **Learns:** first coding – planning a sequence of steps, directions (up, down, left, right),
  finding and fixing a mistake ("debugging").
- **Mindset / behaviour:** mistakes are part of the process – the wrong arrow is shown and she changes
  only that one. Asking for a 💡 hint is praised as smart.

## Gameplay
A grid with a robot 🤖 and a flower 🌷. She taps arrow buttons to build a program (shown as a row of
arrow chips; the empty chips show how many steps are needed), then presses ▶️ Go. The robot walks
step by step. 3 puzzles per round. Tapping a chip removes it.

## Feedback
- Reached the flower: praise + "The robot found the flower!"
- Bumped into the edge or a rock: that arrow turns red, "Bump! Tap the red arrow to take it away." The robot goes back to the start.
- Program too short: "Almost! The robot needs 2 more steps."
- 💡 Hint: names the first wrong step or the next arrow, and flashes that arrow button. The first hint is praised ("Asking for help is smart!").

## Levels
| Level | Board | Steps | Obstacles |
|-------|-------|-------|-----------|
| 🌱 Easy | 4×4 | 2–3 | – |
| 🌿 Medium | 5×5 | 4–5 | – |
| 🌳 Tricky | 5×5 | 5–8 | 5 rocks |

Puzzles are generated randomly and checked with a shortest-path search, so every puzzle is solvable.

## Acceptance criteria
- [x] Every puzzle is solvable with the intended number of steps (unit test, 300 puzzles)
- [x] A wrong arrow is marked and can be removed by tapping it (end-to-end test)
- [x] Directions are spoken when an arrow is tapped

## Observations
Idea to try together: play "robot" in the living room – she gives the arrows, a parent walks them.
