import { ENEMY_SPEED, SPIKE_SPEED } from './constants.js';

export function stepEnemy(e, dt) {
  e.x += e.vx * dt;
  if (e.x <= e.minX) { e.x = e.minX; e.vx = ENEMY_SPEED; }
  if (e.x + e.w >= e.maxX) { e.x = e.maxX - e.w; e.vx = -ENEMY_SPEED; }
}

export function stepSpike(s, dt) {
  s.y += s.vy * dt;
  if (s.y <= s.minY) { s.y = s.minY; s.vy = SPIKE_SPEED; }
  if (s.y + s.h >= s.maxY) { s.y = s.maxY - s.h; s.vy = -SPIKE_SPEED; }
}
