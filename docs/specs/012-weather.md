# 012 – Weather & clothes / Wetter & Kleidung (`weather`)

Status: Released
Version introduced: 0.6.0
Age: 3+

## Goals
- **Learns:** recognising weather (rain, sunshine, snow, wind) and choosing what fits – everyday knowledge,
  independence when getting dressed.
- **Mindset / behaviour:** thinking it through instead of guessing: every answer explains what a thing is for.

## Gameplay
An animated weather picture (rain drops fall, snowflakes fall, leaves blow by, the sun turns) and the
question "It's raining. What do we need?". She taps one of the things. Only one option fits the weather.
5 tasks per round.

Things: ☂️ umbrella, 🥾 wellies (rain) · 🧢 cap, 🕶️ sunglasses, 🩱 swimsuit (sun) · 🧤 gloves, 🧣 scarf (snow) · 🪁 kite (wind).

## Feedback
- Right: praise + what it is for ("The umbrella keeps us dry.").
- Not yet: "We need the sunglasses when the sun is shining."
- End of round: celebration + flower (platform).

## Levels
| Level | Weather | Options | Direction |
|-------|---------|---------|-----------|
| 🌱 Easy | rain, sun, snow | 3 | weather → thing |
| 🌿 Medium | + wind | 4 | weather → thing |
| 🌳 Tricky | all four | 4 | reverse: thing → weather ("When do we need the cap?") |

## Technical notes
`choiceGame` got two optional settings for this game: `scene(target)` (a picture above the options) and
`exclude(item, target)` (things of the same weather are never offered as wrong options).

## Acceptance criteria
- [x] Can be played without reading
- [x] Exactly one option fits the weather
- [x] Every thing has a sentence about what it is for, in DE and EN

## Observations
–
