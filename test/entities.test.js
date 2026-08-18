import test from 'node:test';
import assert from 'node:assert/strict';
import { stepEnemy, stepSpike } from '../src/entities.js';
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
