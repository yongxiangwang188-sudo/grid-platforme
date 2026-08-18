import test from 'node:test';
import assert from 'node:assert/strict';
import { loadBest, saveBest, BEST_KEY } from '../src/score.js';

function fakeStorage() {
  const m = new Map();
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
  };
}

test('空存储返回 0', () => {
  assert.equal(loadBest(fakeStorage()), 0);
});

test('保存并读取最高分', () => {
  const s = fakeStorage();
  saveBest(s, 120);
  assert.equal(loadBest(s), 120);
});

test('只保存更高分', () => {
  const s = fakeStorage();
  saveBest(s, 120);
  saveBest(s, 80);
  assert.equal(loadBest(s), 120);
});
