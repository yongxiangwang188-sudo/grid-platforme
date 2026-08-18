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
      '###########CCC#######J##CCC#############',
    ],
    enemies: [
      { x: 5 * TILE, y: G, w: TILE, h: TILE, minX: 4 * TILE, maxX: 8 * TILE, vx: 60, startX: 5 * TILE },
      { x: 28 * TILE, y: G, w: TILE, h: TILE, minX: 28 * TILE, maxX: 32 * TILE, vx: -60, startX: 28 * TILE },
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
      '.....####...####...####...####..........',
      'P..o....o....o....M....o....o....o..B..E',
      '#########>####CCC########J##CCC#########',
    ],
    enemies: [
      { x: 3 * TILE, y: G, w: TILE, h: TILE, minX: 2 * TILE, maxX: 6 * TILE, vx: 60, startX: 3 * TILE },
      { x: 13 * TILE, y: G, w: TILE, h: TILE, minX: 12 * TILE, maxX: 16 * TILE, vx: 60, startX: 13 * TILE },
      { x: 30 * TILE, y: G, w: TILE, h: TILE, minX: 28 * TILE, maxX: 33 * TILE, vx: -60, startX: 30 * TILE },
    ],
    spikes: [
      { x: 9 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 8 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
      { x: 19 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 9 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
      { x: 35 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 8 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
    ],
    platforms: [
      { ax: 9 * TILE, ay: 9 * TILE, bx: 16 * TILE, by: 9 * TILE, w: TILE, h: 10, speed: 55 },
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
      '........####....####......####..........',
      'P..o...o.....o.....H...o....o....I..o..E',
      '###########CCC###F##CCCC#J###CCC########',
    ],
    enemies: [
      { x: 3 * TILE, y: G, w: TILE, h: TILE, minX: 2 * TILE, maxX: 5 * TILE, vx: 60, startX: 3 * TILE },
      { x: 16 * TILE, y: G, w: TILE, h: TILE, minX: 15 * TILE, maxX: 19 * TILE, vx: 60, startX: 16 * TILE },
      { x: 30 * TILE, y: G, w: TILE, h: TILE, minX: 29 * TILE, maxX: 33 * TILE, vx: -60, startX: 30 * TILE },
    ],
    spikes: [
      { x: 7 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 8 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
      { x: 22 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 9 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
      { x: 34 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 8 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
    ],
    platforms: [
      { ax: 9 * TILE, ay: 9 * TILE, bx: 14 * TILE, by: 9 * TILE, w: TILE, h: 10, speed: 55 },
      { ax: 17 * TILE, ay: 9 * TILE, bx: 22 * TILE, by: 9 * TILE, w: TILE, h: 10, speed: 55 },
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
      '..........####......####......####......',
      'P...o....o....o...Z....o....H....o..B..E',
      '############CCC##T####~###CCC####T######',
    ],
    enemies: [
      { x: 3 * TILE, y: G, w: TILE, h: TILE, minX: 2 * TILE, maxX: 5 * TILE, vx: 60, startX: 3 * TILE },
      { x: 20 * TILE, y: G, w: TILE, h: TILE, minX: 19 * TILE, maxX: 23 * TILE, vx: 60, startX: 20 * TILE },
      { x: 32 * TILE, y: G, w: TILE, h: TILE, minX: 31 * TILE, maxX: 35 * TILE, vx: -60, startX: 32 * TILE },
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
      '......####.####...####..!!!!..####......',
      'P..o...oM....o....o.K..H....o....o.B.o.E',
      '##########CCC#J######CCC###T######CCC###',
    ],
    enemies: [
      { x: 3 * TILE, y: G, w: TILE, h: TILE, minX: 2 * TILE, maxX: 5 * TILE, vx: 60, startX: 3 * TILE },
      { x: 13 * TILE, y: G, w: TILE, h: TILE, minX: 12 * TILE, maxX: 16 * TILE, vx: 60, startX: 13 * TILE },
      { x: 22 * TILE, y: G, w: TILE, h: TILE, minX: 21 * TILE, maxX: 25 * TILE, vx: -60, startX: 22 * TILE },
      { x: 33 * TILE, y: G, w: TILE, h: TILE, minX: 32 * TILE, maxX: 36 * TILE, vx: 60, startX: 33 * TILE },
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
