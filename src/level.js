import { TILE } from './constants.js';

export const CELL = {
  EMPTY: 0,
  SOLID: 1,
  CRUMBLE: 2,
  COIN: 3,
  HEART: 4,
  INVINCIBLE: 5,
  BIG: 6,
  SPAWN: 7,
  EXIT: 8,
  BOUNCE: 9,
  TRAMPOLINE: 10,
  SHOE: 11,
  FAN: 12,
  BOOST: 13,
  ICE: 14,
  FLICKER: 15,
  SHIELD: 16,
  MAGNET: 17,
  DASH: 18,
  GEYSER: 19,
  ROLLER: 20,
  QUESTION: 21,
  BRICK: 22,
  COINBRICK: 23,
  HIDDEN: 24,
  PIPE: 25,
  USED: 26,
};

const CHAR_MAP = {
  '.': CELL.EMPTY,
  '#': CELL.SOLID,
  'C': CELL.CRUMBLE,
  'o': CELL.COIN,
  'H': CELL.HEART,
  'I': CELL.INVINCIBLE,
  'B': CELL.BIG,
  'P': CELL.SPAWN,
  'E': CELL.EXIT,
  'J': CELL.BOUNCE,
  'T': CELL.TRAMPOLINE,
  'S': CELL.SHOE,
  'F': CELL.FAN,
  '>': CELL.BOOST,
  '~': CELL.ICE,
  '!': CELL.FLICKER,
  'K': CELL.SHIELD,
  'M': CELL.MAGNET,
  'Z': CELL.DASH,
  'G': CELL.GEYSER,
  'R': CELL.ROLLER,
  '?': CELL.QUESTION,
  'X': CELL.BRICK,
  '$': CELL.COINBRICK,
  '_': CELL.HIDDEN,
  '|': CELL.PIPE,
};

export function charFor(cell) {
  for (const [ch, c] of Object.entries(CHAR_MAP)) {
    if (c === cell) return ch;
  }
  return '.';
}

export function parseLevel(def) {
  const grid = def.grid.map((row) => row.split('').map((ch) => {
    const c = CHAR_MAP[ch];
    if (c === undefined) throw new Error(`Unknown tile char: ${ch}`);
    return c;
  }));
  const height = grid.length;
  if (height === 0) throw new Error('Empty level grid');
  const width = grid[0].length;
  if (grid.some((row) => row.length !== width)) throw new Error('Level grid rows must have equal length');
  let spawn = { x: 0, y: 0 };
  let exit = { x: 0, y: 0 };
  for (let r = 0; r < height; r++) {
    for (let c = 0; c < width; c++) {
      if (grid[r][c] === CELL.SPAWN) spawn = { x: c * TILE, y: r * TILE };
      if (grid[r][c] === CELL.EXIT) exit = { x: c * TILE, y: r * TILE };
    }
  }
  const enemies = (def.enemies ?? []).map((e) => ({
    ...e,
    type: e.type ?? 'normal',
    baseY: e.baseY ?? e.y,
    t: 0,
    startX: e.startX ?? e.x,
    startVx: e.startVx ?? e.vx,
    dead: false,
    shell: false,
    kicked: false,
  }));
  const spikes = (def.spikes ?? []).map((s) => ({ ...s, startY: s.startY ?? s.y, startVy: s.startVy ?? s.vy }));
  const platforms = (def.platforms ?? []).map((p) => ({
    ax: p.ax ?? p.x, ay: p.ay ?? p.y,
    bx: p.bx ?? p.x, by: p.by ?? p.y,
    w: p.w ?? TILE, h: p.h ?? TILE,
    speed: p.speed ?? 60,
    x: p.ax ?? p.x, y: p.ay ?? p.y,
    t: 0, dir: 1, dx: 0, dy: 0,
    startAx: p.ax ?? p.x, startAy: p.ay ?? p.y,
  }));
  const portals = (def.portals ?? []).map((p) => ({
    ax: p.ax, ay: p.ay, bx: p.bx, by: p.by,
    w: p.w ?? TILE, h: p.h ?? TILE,
  }));
  const pendulums = (def.pendulums ?? []).map((p) => ({
    cx: p.cx, cy: p.cy, r: p.r,
    w: p.w ?? TILE, h: p.h ?? TILE,
    angle: p.startAngle ?? 0, speed: p.speed ?? 1.5,
    startAngle: p.startAngle ?? 0,
  }));
  const pipes = (def.pipes ?? []).map((p) => ({
    ax: p.ax, ay: p.ay, bx: p.bx, by: p.by,
    w: p.w ?? TILE, h: p.h ?? TILE * 2,
  }));
  return {
    grid,
    initialGrid: grid.map((row) => row.slice()),
    width, height, spawn, exit, enemies, spikes, platforms, portals, pendulums, pipes,
    theme: def.theme ?? 'desert',
  };
}
