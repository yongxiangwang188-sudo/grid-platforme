export function stepEnemy(e, dt) {
  e.x += e.vx * dt;
  if (e.x <= e.minX) { e.x = e.minX; e.vx = Math.abs(e.vx); }
  if (e.x + e.w >= e.maxX) { e.x = e.maxX - e.w; e.vx = -Math.abs(e.vx); }
}

export function stepSpike(s, dt) {
  s.y += s.vy * dt;
  if (s.y <= s.minY) { s.y = s.minY; s.vy = Math.abs(s.vy); }
  if (s.y + s.h >= s.maxY) { s.y = s.maxY - s.h; s.vy = -Math.abs(s.vy); }
}
