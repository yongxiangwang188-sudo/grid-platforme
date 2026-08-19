import { TILE } from './constants.js';

export { TOTAL_LEVELS } from './constants.js';

const G = 10 * TILE;

export const LEVELS = [
  {
    name: '第 1 关 · 出发',
    timeLimit: 60,
    grid: [
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '......####....####......................',
      'P..o..o..o..H...S...o...K...o....o..B..E',
      '###########CCC#######J##CCC####R#####G##',
    ],
    enemies: [
      { x: 5 * TILE, y: G, w: TILE, h: TILE, minX: 4 * TILE, maxX: 8 * TILE, vx: 60, startX: 5 * TILE },
      { x: 28 * TILE, y: G, w: TILE, h: TILE, minX: 28 * TILE, maxX: 32 * TILE, vx: -60, startX: 28 * TILE },
      { type: 'flyer', x: 7 * TILE, y: 7 * TILE, baseY: 7 * TILE, w: TILE, h: TILE, minX: 6 * TILE, maxX: 16 * TILE, vx: 50, startX: 7 * TILE },
    ],
    spikes: [
      { x: 16 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 9 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
      { x: 35 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 9 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
    ],
    portals: [
      { ax: 14 * TILE, ay: G, bx: 27 * TILE, by: G, w: TILE, h: TILE },
    ],
  },
  {
    name: '第 2 关 · 高台',
    timeLimit: 55,
    grid: [
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '......###...........###.................',
      '...###......###............###..........',
      '.........###....###....###.......###....',
      'P..o....o....o....M....o....o....o..B..E',
      '#########>###T####CCC#####JT###CCC##R###',
    ],
    enemies: [
      { x: 3 * TILE, y: G, w: TILE, h: TILE, minX: 2 * TILE, maxX: 6 * TILE, vx: 60, startX: 3 * TILE },
      { x: 13 * TILE, y: G, w: TILE, h: TILE, minX: 12 * TILE, maxX: 16 * TILE, vx: 60, startX: 13 * TILE },
      { type: 'runner', x: 30 * TILE, y: G, w: TILE, h: TILE, minX: 28 * TILE, maxX: 33 * TILE, vx: 90, startX: 30 * TILE },
      { type: 'flyer', x: 6 * TILE, y: 7 * TILE, baseY: 7 * TILE, w: TILE, h: TILE, minX: 5 * TILE, maxX: 9 * TILE, vx: 55, startX: 6 * TILE },
    ],
    spikes: [
      { x: 9 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 8 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
      { x: 19 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 9 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
      { x: 35 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 8 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
    ],
    platforms: [
      { ax: 9 * TILE, ay: 9 * TILE, bx: 16 * TILE, by: 9 * TILE, w: TILE, h: 10, speed: 55 },
      { ax: 25 * TILE, ay: 8 * TILE, bx: 32 * TILE, by: 8 * TILE, w: TILE, h: 10, speed: 55 },
    ],
    pendulums: [
      { cx: 21 * TILE, cy: 5 * TILE, r: 2 * TILE, w: TILE, h: TILE, speed: 1.5 },
    ],
  },
  {
    name: '第 3 关 · 浮台',
    timeLimit: 50,
    grid: [
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '.....###.........###.........###........',
      '.........###.........###................',
      '...###.......###.........###.......###..',
      'P..o...o.....o.....H...o....o....I..o..E',
      '###########CCC###FT#CCCC#JT###CCC####G##',
    ],
    enemies: [
      { x: 3 * TILE, y: G, w: TILE, h: TILE, minX: 2 * TILE, maxX: 5 * TILE, vx: 60, startX: 3 * TILE },
      { x: 16 * TILE, y: G, w: TILE, h: TILE, minX: 15 * TILE, maxX: 19 * TILE, vx: 60, startX: 16 * TILE },
      { type: 'runner', x: 30 * TILE, y: G, w: TILE, h: TILE, minX: 29 * TILE, maxX: 33 * TILE, vx: 95, startX: 30 * TILE },
      { type: 'flyer', x: 10 * TILE, y: 7 * TILE, baseY: 7 * TILE, w: TILE, h: TILE, minX: 8 * TILE, maxX: 13 * TILE, vx: 60, startX: 10 * TILE },
    ],
    spikes: [
      { x: 7 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 8 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
      { x: 22 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 9 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
      { x: 34 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 8 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
    ],
    platforms: [
      { ax: 9 * TILE, ay: 9 * TILE, bx: 14 * TILE, by: 9 * TILE, w: TILE, h: 10, speed: 55 },
      { ax: 17 * TILE, ay: 9 * TILE, bx: 22 * TILE, by: 9 * TILE, w: TILE, h: 10, speed: 55 },
      { ax: 27 * TILE, ay: 7 * TILE, bx: 34 * TILE, by: 7 * TILE, w: TILE, h: 10, speed: 55 },
    ],
    portals: [
      { ax: 5 * TILE, ay: 8 * TILE, bx: 24 * TILE, by: 8 * TILE, w: TILE, h: TILE },
    ],
  },
  {
    name: '第 4 关 · 弹跳',
    timeLimit: 45,
    grid: [
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '..........###.........###.......###.....',
      '..###..........###.........###..........',
      '.......###.........###........###.......',
      'P...o....o....o...Z....o....H....o..B..E',
      '############CCC##T####~###CCC####T##R###',
    ],
    enemies: [
      { x: 3 * TILE, y: G, w: TILE, h: TILE, minX: 2 * TILE, maxX: 5 * TILE, vx: 60, startX: 3 * TILE },
      { x: 20 * TILE, y: G, w: TILE, h: TILE, minX: 19 * TILE, maxX: 23 * TILE, vx: 60, startX: 20 * TILE },
      { type: 'runner', x: 32 * TILE, y: G, w: TILE, h: TILE, minX: 31 * TILE, maxX: 35 * TILE, vx: 100, startX: 32 * TILE },
      { type: 'flyer', x: 12 * TILE, y: 6 * TILE, baseY: 6 * TILE, w: TILE, h: TILE, minX: 10 * TILE, maxX: 21 * TILE, vx: 65, startX: 12 * TILE },
    ],
    spikes: [
      { x: 8 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 8 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
      { x: 16 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 9 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
      { x: 25 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 8 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
      { x: 36 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 9 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
    ],
    portals: [
      { ax: 11 * TILE, ay: G, bx: 26 * TILE, by: G, w: TILE, h: TILE },
    ],
    platforms: [
      { ax: 5 * TILE, ay: 7 * TILE, bx: 11 * TILE, by: 7 * TILE, w: TILE, h: 10, speed: 55 },
      { ax: 20 * TILE, ay: 8 * TILE, bx: 26 * TILE, by: 8 * TILE, w: TILE, h: 10, speed: 55 },
    ],
    pendulums: [
      { cx: 16 * TILE, cy: 4 * TILE, r: 3 * TILE, w: TILE, h: TILE, speed: 1.6 },
    ],
  },
  {
    name: '第 5 关 · 终局',
    timeLimit: 40,
    grid: [
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '........................................',
      '....###.....###.....###.....###.........',
      '........###..!!!###...###.....###.....##',
      '..............###.....###.....###.......',
      'P..o...oM....o....o.K..H....o....o.B.o.E',
      '##########CCC#J######CCC###T######CCC#G#',
    ],
    enemies: [
      { x: 3 * TILE, y: G, w: TILE, h: TILE, minX: 2 * TILE, maxX: 5 * TILE, vx: 60, startX: 3 * TILE },
      { x: 13 * TILE, y: G, w: TILE, h: TILE, minX: 12 * TILE, maxX: 16 * TILE, vx: 60, startX: 13 * TILE },
      { type: 'runner', x: 22 * TILE, y: G, w: TILE, h: TILE, minX: 21 * TILE, maxX: 25 * TILE, vx: 105, startX: 22 * TILE },
      { type: 'runner', x: 33 * TILE, y: G, w: TILE, h: TILE, minX: 32 * TILE, maxX: 36 * TILE, vx: 105, startX: 33 * TILE },
      { type: 'flyer', x: 9 * TILE, y: 6 * TILE, baseY: 6 * TILE, w: TILE, h: TILE, minX: 6 * TILE, maxX: 16 * TILE, vx: 70, startX: 9 * TILE },
    ],
    spikes: [
      { x: 7 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 7 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
      { x: 18 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 8 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
      { x: 28 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 7 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
      { x: 37 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 8 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
    ],
    platforms: [
      { ax: 9 * TILE, ay: 8 * TILE, bx: 16 * TILE, by: 8 * TILE, w: TILE, h: 10, speed: 60 },
    ],
    portals: [
      { ax: 12 * TILE, ay: G, bx: 29 * TILE, by: G, w: TILE, h: TILE },
    ],
    pendulums: [
      { cx: 23 * TILE, cy: 5 * TILE, r: 3 * TILE, w: TILE, h: TILE, speed: 1.5 },
    ],
  },
];
