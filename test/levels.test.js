import test from 'node:test';
import assert from 'node:assert/strict';
import { parseLevel } from '../src/level.js';
import { LEVELS } from '../src/levels.js';
import { TOTAL_LEVELS } from '../src/constants.js';

test('有 5 个关卡', () => {
  assert.equal(LEVELS.length, TOTAL_LEVELS);
  assert.equal(LEVELS.length, 5);
});

test('每关主题正确传递', () => {
  const expected = ['desert', 'grass', 'fire', 'ice', 'ocean'];
  for (let i = 0; i < LEVELS.length; i++) {
    const lv = parseLevel(LEVELS[i]);
    assert.equal(lv.theme, expected[i]);
  }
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

test('所有关卡尖刺速度一致，普通怪速度一致', () => {
  for (const def of LEVELS) {
    for (const e of def.enemies) {
      if (e.type === 'runner') {
        assert.ok(Math.abs(e.vx) >= 90, '奔跑怪应更快');
      } else {
        assert.ok(Math.abs(e.vx) <= 70, '普通/飞行怪速度应稳定');
      }
    }
    for (const s of def.spikes) assert.equal(Math.abs(s.vy), 80);
  }
});
