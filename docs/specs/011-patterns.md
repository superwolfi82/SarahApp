# 011 – Patterns / Muster (`patterns`)

Status: Released
Version introduced: 0.6.0
Age: 3+ (tricky level from about 4½)

## Goals
- **Learns:** spotting and continuing patterns (AB, AAB, ABC …) – early maths and a basis for coding.
- **Mindset / behaviour:** looking closely and saying it out loud helps. After a mistake the pattern is
  spoken while each picture lights up ("apple, banana, apple, banana …").

## Gameplay
A row of pictures with a ❓ at the end (or, on tricky, sometimes in the middle). She taps the picture that
belongs in the ❓. 5 tasks per round. Each task uses one theme: fruit, sky, animals or coloured dots.

## Feedback
- Right: the picture fills the gap, praise + "Banana fits!"
- Not yet: "Listen: apple, banana, apple, banana, …" while the pictures light up one after another.
- End of round: celebration + flower (platform).

## Levels
| Level | Patterns | Gap | Options |
|-------|----------|-----|---------|
| 🌱 Easy | AB | at the end | 3 |
| 🌿 Medium | AAB, ABB, ABC | at the end | 3 |
| 🌳 Tricky | ABC, AABB, ABAC, ABCD, AAB | at the end or in the middle | 4 |

At least two full repeats of the pattern are always shown (unit test).

## Acceptance criteria
- [x] Can be played without reading
- [x] Every wrong tap speaks the pattern
- [x] Generated patterns are consistent and the answer is among the options (unit test)

## Observations
–
