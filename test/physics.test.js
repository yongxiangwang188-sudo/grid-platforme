import test from 'node:test';
import assert from 'node:assert/strict';
import { createPlayer, stepPlayer, isSolid, rectsOverlap } from '../src/physics.js';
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
  stepPlayer(p, { left: false, right: false, down: false, jump: false, jumpPressed: true }, 1 / 60, lv);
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

test('rectsOverlap 相交为真', () => {
  assert.equal(rectsOverlap({ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 5, w: 10, h: 10 }), true);
});

test('rectsOverlap 相离为假', () => {
  assert.equal(rectsOverlap({ x: 0, y: 0, w: 10, h: 10 }, { x: 20, y: 20, w: 10, h: 10 }), false);
});

test('rectsOverlap 仅贴边不相交', () => {
  assert.equal(rectsOverlap({ x: 0, y: 0, w: 10, h: 10 }, { x: 10, y: 0, w: 10, h: 10 }), false);
});

test('水平撞右墙被推出', () => {
  const lv = parseLevel({ grid: ['.#', '.#'], enemies: [], spikes: [] });
  const p = createPlayer(0, 0);
  stepPlayer(p, { left: false, right: true, down: false, jump: false }, 1, lv);
  assert.equal(p.vx, 0);
  assert.equal(p.x, TILE - 24);
});

test('头顶撞天花板被挡下', () => {
  const lv = parseLevel({ grid: ['###', '...', '###'], enemies: [], spikes: [] });
  const p = createPlayer(0, TILE * 2 - 32);
  p.vy = -500;
  stepPlayer(p, { left: false, right: false, down: false, jump: false }, 1 / 60, lv);
  assert.equal(p.vy, 0);
  assert.equal(p.y, TILE);
});

test('落地后更新 lastSafe', () => {
  const lv = parseLevel({ grid: ['............', '............', '############'], enemies: [], spikes: [] });
  const p = createPlayer(0, TILE * 2 - 32 - 5);
  stepPlayer(p, { left: false, right: false, down: false, jump: false }, 0.1, lv);
  assert.ok(p.lastSafe);
  assert.equal(p.lastSafe.x, p.x);
});

test('空中可二段跳一次', () => {
  const lv = parseLevel({ grid: ['............', '............', '############'], enemies: [], spikes: [] });
  const p = createPlayer(0, TILE * 2 - 32);
  p.onGround = false;
  p.vy = 0;
  stepPlayer(p, { left: false, right: false, down: false, jump: false, jumpPressed: true }, 1 / 60, lv);
  assert.ok(p.vy < 0);
  assert.equal(p.airJumps, 1);
});

test('二段跳仅一次，第二次不再跳', () => {
  const lv = parseLevel({ grid: ['............', '............', '############'], enemies: [], spikes: [] });
  const p = createPlayer(0, 0);
  p.onGround = false;
  p.vy = 0;
  p.airJumps = 1;
  stepPlayer(p, { left: false, right: false, down: false, jump: false, jumpPressed: true }, 1 / 60, lv);
  assert.ok(p.vy >= 0);
});

test('落地重置二段跳', () => {
  const lv = parseLevel({ grid: ['............', '............', '############'], enemies: [], spikes: [] });
  const p = createPlayer(0, TILE * 2 - 32 - 1);
  p.airJumps = 1;
  stepPlayer(p, { left: false, right: false, down: false, jump: false }, 0.1, lv);
  assert.equal(p.onGround, true);
  assert.equal(p.airJumps, 0);
});

test('弹簧鞋提高跳跃力', () => {
  const lv = parseLevel({ grid: ['............', '............', '############'], enemies: [], spikes: [] });
  const p = createPlayer(0, TILE * 2 - 32);
  p.onGround = true;
  p.jumpMul = 1.5;
  stepPlayer(p, { left: false, right: false, down: false, jump: false, jumpPressed: true }, 1 / 60, lv);
  assert.ok(p.vy < -JUMP_SPEED);
});

test('冰面上松键后保持惯性滑动', () => {
  const lv = parseLevel({ grid: ['............', '............', '~~~~~~~~~~~~'], enemies: [], spikes: [] });
  const p = createPlayer(0, TILE * 2 - 32);
  p.onGround = true;
  p.onIce = true;
  p.vx = 200;
  stepPlayer(p, { left: false, right: false, down: false, jump: false }, 1 / 60, lv);
  assert.ok(p.vx > 0);
  assert.ok(p.vx < 200);
});
