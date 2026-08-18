import test from 'node:test';
import assert from 'node:assert/strict';
import { createPlayer, stepPlayer, isSolid } from '../src/physics.js';
import { parseLevel, CELL } from '../src/level.js';
import { TILE, GRAVITY, MOVE_SPEED, JUMP_SPEED, PLAYER_W, PLAYER_H, PLAYER_H_CROUCH } from '../src/constants.js';

function flatLevel() {
  return parseLevel({ grid: ['............', '............', '############'], enemies: [], spikes: [] });
}

test('向右移动增加 x', () => {
  const lv = flatLevel();
  const p = createPlayer(0, 0);
  stepPlayer(p, { left: false, right: true, down: false, jump: false }, 1 / 60, lv);
  assert.ok(p.x > 0);
  assert.equal(p.vx, MOVE_SPEED);
});

test('重力向下加速', () => {
  const lv = flatLevel();
  const p = createPlayer(0, 0);
  const before = p.vy;
  stepPlayer(p, { left: false, right: false, down: false, jump: false }, 1 / 60, lv);
  assert.ok(p.vy > before);
});

test('跳跃设置向上速度', () => {
  const lv = flatLevel();
  const p = createPlayer(0, TILE * 2 - PLAYER_H);
  p.onGround = true;
  stepPlayer(p, { left: false, right: false, down: false, jump: true }, 1 / 60, lv);
  assert.ok(p.vy < 0);
  assert.equal(p.onGround, false);
});

test('落在地面 onGround 为真', () => {
  const lv = flatLevel();
  const p = createPlayer(0, TILE * 2 - PLAYER_H - 5);
  stepPlayer(p, { left: false, right: false, down: false, jump: false }, 0.1, lv);
  assert.equal(p.onGround, true);
  assert.equal(p.vy, 0);
});

test('左侧地图边界钳制', () => {
  const lv = parseLevel({ grid: ['...', '...', '###'], enemies: [], spikes: [] });
  const p = createPlayer(0, 0);
  stepPlayer(p, { left: true, right: false, down: false, jump: false }, 1 / 60, lv);
  assert.equal(p.x, 0);
});

test('右侧地图边界钳制', () => {
  const lv = parseLevel({ grid: ['...', '...', '###'], enemies: [], spikes: [] });
  const p = createPlayer(lv.width * TILE - PLAYER_W, 0);
  stepPlayer(p, { left: false, right: true, down: false, jump: false }, 1 / 60, lv);
  assert.equal(p.x, lv.width * TILE - PLAYER_W);
});

test('下蹲降低高度并保持脚底', () => {
  const lv = flatLevel();
  const p = createPlayer(0, TILE * 2 - PLAYER_H);
  p.onGround = true;
  const bottom = p.y + p.h;
  stepPlayer(p, { left: false, right: false, down: true, jump: false }, 1 / 60, lv);
  assert.equal(p.h, PLAYER_H_CROUCH);
  assert.equal(p.y + p.h, bottom);
});

test('掉出地图触发 fall 事件', () => {
  const lv = parseLevel({ grid: ['.', '.', '.'], enemies: [], spikes: [] });
  const p = createPlayer(0, 0);
  const events = stepPlayer(p, { left: false, right: false, down: false, jump: false }, 1, lv);
  assert.ok(events.some((e) => e.type === 'fall'));
});

test('isSolid 对实心和崩塌地板为真', () => {
  assert.equal(isSolid(CELL.SOLID), true);
  assert.equal(isSolid(CELL.CRUMBLE), true);
  assert.equal(isSolid(CELL.EMPTY), false);
});
