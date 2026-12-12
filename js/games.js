// Game registry: the order here is the order of tiles on the home screen.
// To add a game: write its spec (docs/specs), create games/<id>/game.js, import it here.
import colors from '../games/colors/game.js';
import counting from '../games/counting/game.js';
import animals from '../games/animals/game.js';
import feelings from '../games/feelings/game.js';
import breathe from '../games/breathe/game.js';
import memory from '../games/memory/game.js';
import shapes from '../games/shapes/game.js';
import patterns from '../games/patterns/game.js';
import weather from '../games/weather/game.js';
import routines from '../games/routines/game.js';
import teeth from '../games/teeth/game.js';
import puzzle from '../games/puzzle/game.js';
import orchestra from '../games/orchestra/game.js';
import math from '../games/math/game.js';
import robot from '../games/robot/game.js';

export const GAMES = [colors, counting, animals, feelings, breathe, memory, shapes, patterns, weather, routines, teeth, puzzle, orchestra, math, robot];
