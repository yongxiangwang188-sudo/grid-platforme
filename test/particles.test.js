import test from 'node:test';
import assert from 'node:assert/strict';
import { createParticleSystem, burst, updateParticles } from '../src/particles.js';

test('burst 生成指定数量粒子', () => {
  const ps = createParticleSystem();
  burst(ps, 100, 200, { count: 10 });
  assert.equal(ps.list.length, 10);
});

test('粒子从爆发点向四周扩散', () => {
  const ps = createParticleSystem();
  burst(ps, 100, 100, { count: 20, speed: 100 });
  updateParticles(ps, 0.1);
  const spread = ps.list.some((p) => p.x !== 100 || p.y !== 100);
  assert.ok(spread);
});

test('updateParticles 递减生命并移除死亡粒子', () => {
  const ps = createParticleSystem();
  burst(ps, 0, 0, { count: 5, life: 1.0 });
  updateParticles(ps, 0.4);
  assert.equal(ps.list.length, 5);
  updateParticles(ps, 1.0);
  assert.equal(ps.list.length, 0);
});

test('重力影响粒子垂直速度', () => {
  const ps = createParticleSystem();
  burst(ps, 0, 0, { count: 1, speed: 0, gravity: 300 });
  const before = ps.list[0].vy;
  updateParticles(ps, 0.1);
  assert.ok(ps.list[0].vy > before);
});
