// Game registry: the order here is the order of tiles on the home screen.
// To add a game: write its spec (docs/specs), create games/<id>/game.js, import it here.
import colors from '../games/colors/game.js';
import counting from '../games/counting/game.js';
import animals from '../games/animals/game.js';
import feelings from '../games/feelings/game.js';
import memory from '../games/memory/game.js';
import shapes from '../games/shapes/game.js';
import routines from '../games/routines/game.js';
import robot from '../games/robot/game.js';
import math from '../games/math/game.js';
import puzzle from '../games/puzzle/game.js';

export const GAMES = [colors, counting, animals, feelings, memory, shapes, routines, puzzle, math, robot];
