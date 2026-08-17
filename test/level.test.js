import test from 'node:test';
import assert from 'node:assert/strict';
import { parseLevel, CELL, charFor } from '../src/level.js';
import { TILE } from '../src/constants.js';

test('解析所有单元格类型', () => {
  const def = {
    grid: ['#CoHIP', 'BE....'],
    enemies: [], spikes: [],
  };
  const lv = parseLevel(def);
  assert.equal(lv.width, 6);
  assert.equal(lv.height, 2);
  assert.equal(lv.grid[0][0], CELL.SOLID);
  assert.equal(lv.grid[0][1], CELL.CRUMBLE);
  assert.equal(lv.grid[0][2], CELL.COIN);
  assert.equal(lv.grid[0][3], CELL.HEART);
  assert.equal(lv.grid[0][4], CELL.INVINCIBLE);
  assert.equal(lv.grid[0][5], CELL.SPAWN);
  assert.equal(lv.grid[1][0], CELL.BIG);
  assert.equal(lv.grid[1][1], CELL.EXIT);
});

test('定位出生点与出口', () => {
  const def = { grid: ['..P..', '...E.'], enemies: [], spikes: [] };
  const lv = parseLevel(def);
  assert.deepEqual(lv.spawn, { x: 2 * TILE, y: 0 });
  assert.deepEqual(lv.exit, { x: 3 * TILE, y: TILE });
});

test('未知字符抛错', () => {
  assert.throws(() => parseLevel({ grid: ['?'], enemies: [], spikes: [] }));
});

test('enemies 保留原始坐标与巡逻范围', () => {
  const def = {
    grid: ['...'],
    enemies: [{ x: 10, y: 20, w: 32, h: 32, minX: 0, maxX: 100, vx: 1, startX: 10 }],
    spikes: [],
  };
  const lv = parseLevel(def);
  assert.equal(lv.enemies.length, 1);
  assert.equal(lv.enemies[0].startX, 10);
});
