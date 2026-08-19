import test from 'node:test';
import assert from 'node:assert/strict';
import { stepEnemy, stepSpike, stepPlatform, resetPlatform, stepPendulum, resetPendulum } from '../src/entities.js';
import { ENEMY_SPEED, SPIKE_SPEED } from '../src/constants.js';

test('怪物左右巡逻并在边界折返', () => {
  const e = { x: 10, w: 32, minX: 0, maxX: 64, vx: ENEMY_SPEED };
  stepEnemy(e, 1);
  assert.ok(e.x > 10);
  for (let i = 0; i < 10; i++) stepEnemy(e, 1);
  assert.equal(e.x, 64 - 32);
  assert.equal(e.vx, -ENEMY_SPEED);
});

test('尖刺上下巡逻并在边界折返', () => {
  const s = { y: 10, h: 32, minY: 0, maxY: 64, vy: SPIKE_SPEED };
  stepSpike(s, 1);
  assert.ok(s.y > 10);
  for (let i = 0; i < 10; i++) stepSpike(s, 1);
  assert.equal(s.y, 64 - 32);
  assert.equal(s.vy, -SPIKE_SPEED);
});

test('移动平台向 B 端移动', () => {
  const p = { ax: 0, ay: 0, bx: 100, by: 0, w: 32, h: 8, speed: 50, x: 0, y: 0, t: 0, dir: 1, dx: 0, dy: 0 };
  stepPlatform(p, 1);
  assert.ok(p.x > 0);
  assert.ok(p.dx > 0);
});

test('移动平台到 B 端后反向', () => {
  const p = { ax: 0, ay: 0, bx: 100, by: 0, w: 32, h: 8, speed: 50, x: 0, y: 0, t: 0, dir: 1, dx: 0, dy: 0 };
  for (let i = 0; i < 10; i++) stepPlatform(p, 1);
  assert.equal(p.x, 100);
  assert.equal(p.dir, -1);
});

test('移动平台斜向直线移动', () => {
  const p = { ax: 0, ay: 0, bx: 80, by: 80, w: 32, h: 8, speed: 50, x: 0, y: 0, t: 0, dir: 1, dx: 0, dy: 0 };
  stepPlatform(p, 0.1);
  assert.ok(p.x > 0);
  assert.ok(p.y > 0);
});

test('resetPlatform 恢复起点', () => {
  const p = { ax: 0, ay: 0, bx: 100, by: 0, w: 32, h: 8, speed: 50, x: 0, y: 0, t: 0, dir: 1, dx: 0, dy: 0, startAx: 0, startAy: 0 };
  for (let i = 0; i < 3; i++) stepPlatform(p, 1);
  resetPlatform(p);
  assert.equal(p.x, 0);
  assert.equal(p.t, 0);
});

test('摆锤绕中心旋转', () => {
  const p = { cx: 0, cy: 0, r: 100, w: 32, h: 32, angle: 0, speed: 1, startAngle: 0, x: 0, y: 0 };
  stepPendulum(p, 0.1);
  assert.ok(p.x > 0);
});

test('飞行怪上下浮动并左右巡逻', () => {
  const e = { type: 'flyer', x: 10, y: 20, baseY: 20, w: 32, h: 32, minX: 0, maxX: 100, vx: 60, t: 0 };
  stepEnemy(e, 0.5);
  assert.ok(e.x > 10);
  assert.notEqual(e.y, 20);
});

test('resetPendulum 恢复初始角度', () => {
  const p = { cx: 0, cy: 0, r: 100, w: 32, h: 32, angle: 0, speed: 1, startAngle: 0, x: 0, y: 0 };
  stepPendulum(p, 1);
  resetPendulum(p);
  assert.equal(p.angle, 0);
});
