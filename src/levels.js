import { TILE } from './constants.js';

export { TOTAL_LEVELS } from './constants.js';

const G = 10 * TILE;

export const LEVELS = [
  {
    name: '第 1 关 · 出发',
    timeLimit: 60,
    grid: [
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      'P.o..H....o....I.B.E',
      '#####CCC############',
    ],
    enemies: [
      { x: 2 * TILE, y: G, w: TILE, h: TILE, minX: 2 * TILE, maxX: 4 * TILE, vx: 60, startX: 2 * TILE },
    ],
    spikes: [
      { x: 13 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 9 * TILE, maxY: 11 * TILE, vy: 80, startY: 10 * TILE },
    ],
  },
  {
    name: '第 2 关 · 警觉',
    timeLimit: 55,
    grid: [
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      'P.o.....H.....I...E.',
      '####C###########C###',
    ],
    enemies: [
      { x: 3 * TILE, y: G, w: TILE, h: TILE, minX: 3 * TILE, maxX: 6 * TILE, vx: 70, startX: 3 * TILE },
      { x: 12 * TILE, y: G, w: TILE, h: TILE, minX: 12 * TILE, maxX: 15 * TILE, vx: -70, startX: 12 * TILE },
    ],
    spikes: [
      { x: 8 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 8 * TILE, maxY: 11 * TILE, vy: 90, startY: 10 * TILE },
      { x: 16 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 9 * TILE, maxY: 11 * TILE, vy: 90, startY: 10 * TILE },
    ],
  },
  {
    name: '第 3 关 · 塌陷',
    timeLimit: 50,
    grid: [
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '........H...........',
      'P.o.....o....I...B.E',
      '##C####C####C####C##',
    ],
    enemies: [
      { x: 2 * TILE, y: G, w: TILE, h: TILE, minX: 2 * TILE, maxX: 5 * TILE, vx: 75, startX: 2 * TILE },
      { x: 10 * TILE, y: G, w: TILE, h: TILE, minX: 9 * TILE, maxX: 12 * TILE, vx: 75, startX: 10 * TILE },
      { x: 15 * TILE, y: G, w: TILE, h: TILE, minX: 15 * TILE, maxX: 18 * TILE, vx: 75, startX: 15 * TILE },
    ],
    spikes: [
      { x: 6 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 8 * TILE, maxY: 11 * TILE, vy: 95, startY: 10 * TILE },
      { x: 13 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 9 * TILE, maxY: 11 * TILE, vy: 95, startY: 10 * TILE },
    ],
  },
  {
    name: '第 4 关 · 疾行',
    timeLimit: 45,
    grid: [
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....H........I......',
      '....................',
      'P.o....o.....o....BE',
      '#C###C###C###C###C##',
    ],
    enemies: [
      { x: 2 * TILE, y: G, w: TILE, h: TILE, minX: 2 * TILE, maxX: 5 * TILE, vx: 85, startX: 2 * TILE },
      { x: 7 * TILE, y: G, w: TILE, h: TILE, minX: 7 * TILE, maxX: 10 * TILE, vx: 85, startX: 7 * TILE },
      { x: 13 * TILE, y: G, w: TILE, h: TILE, minX: 12 * TILE, maxX: 16 * TILE, vx: 85, startX: 13 * TILE },
    ],
    spikes: [
      { x: 5 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 8 * TILE, maxY: 11 * TILE, vy: 100, startY: 10 * TILE },
      { x: 10 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 9 * TILE, maxY: 11 * TILE, vy: 100, startY: 10 * TILE },
      { x: 16 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 8 * TILE, maxY: 11 * TILE, vy: 100, startY: 10 * TILE },
    ],
  },
  {
    name: '第 5 关 · 终局',
    timeLimit: 40,
    grid: [
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....................',
      '....H.......I....B..',
      '....................',
      'P.o...o...o...o...E.',
      '#C##C##C##C##C##C###',
    ],
    enemies: [
      { x: 2 * TILE, y: G, w: TILE, h: TILE, minX: 2 * TILE, maxX: 5 * TILE, vx: 95, startX: 2 * TILE },
      { x: 8 * TILE, y: G, w: TILE, h: TILE, minX: 8 * TILE, maxX: 11 * TILE, vx: 95, startX: 8 * TILE },
      { x: 14 * TILE, y: G, w: TILE, h: TILE, minX: 13 * TILE, maxX: 17 * TILE, vx: 95, startX: 14 * TILE },
    ],
    spikes: [
      { x: 5 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 7 * TILE, maxY: 11 * TILE, vy: 105, startY: 10 * TILE },
      { x: 9 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 8 * TILE, maxY: 11 * TILE, vy: 105, startY: 10 * TILE },
      { x: 14 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 7 * TILE, maxY: 11 * TILE, vy: 105, startY: 10 * TILE },
      { x: 17 * TILE, y: 10 * TILE, w: TILE, h: TILE, minY: 8 * TILE, maxY: 11 * TILE, vy: 105, startY: 10 * TILE },
    ],
  },
];
