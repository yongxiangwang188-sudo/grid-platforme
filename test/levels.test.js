import test from 'node:test';
import assert from 'node:assert/strict';
import { parseLevel } from '../src/level.js';
import { LEVELS } from '../src/levels.js';
import { TOTAL_LEVELS } from '../src/constants.js';

test('有 5 个关卡', () => {
  assert.equal(LEVELS.length, TOTAL_LEVELS);
  assert.equal(LEVELS.length, 5);
});

test('每关都有出生点和出口', () => {
  for (const def of LEVELS) {
    const lv = parseLevel(def);
    assert.ok(lv.spawn, '缺少出生点');
    assert.ok(lv.exit, '缺少出口');
  }
});

test('每关时限随关卡递减', () => {
  for (let i = 1; i < LEVELS.length; i++) {
    assert.ok(LEVELS[i].timeLimit <= LEVELS[i - 1].timeLimit);
  }
});

test('每关敌怪与尖刺数量随关卡递增', () => {
  for (let i = 1; i < LEVELS.length; i++) {
    const a = LEVELS[i - 1];
    const b = LEVELS[i];
    assert.ok(b.enemies.length >= a.enemies.length);
    assert.ok(b.spikes.length >= a.spikes.length);
  }
});

test('每关敌怪与尖刺速度随关卡递增', () => {
  for (let i = 1; i < LEVELS.length; i++) {
    const a = LEVELS[i - 1];
    const b = LEVELS[i];
    const aMaxV = Math.max(...a.enemies.map((e) => Math.abs(e.vx)));
    const bMaxV = Math.max(...b.enemies.map((e) => Math.abs(e.vx)));
    assert.ok(bMaxV >= aMaxV);
    const aMaxS = Math.max(...a.spikes.map((s) => Math.abs(s.vy)));
    const bMaxS = Math.max(...b.spikes.map((s) => Math.abs(s.vy)));
    assert.ok(bMaxS >= aMaxS);
  }
});
