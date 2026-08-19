export function stepEnemy(e, dt) {
  if (e.type === 'flyer') {
    e.t = (e.t ?? 0) + dt * 3;
    e.x += e.vx * dt;
    e.y = e.baseY + Math.sin(e.t) * 24;
    if (e.x <= e.minX) { e.x = e.minX; e.vx = Math.abs(e.vx); }
    if (e.x + e.w >= e.maxX) { e.x = e.maxX - e.w; e.vx = -Math.abs(e.vx); }
    return;
  }
  if (e.type === 'turtle' && e.shell) {
    if (e.kicked) {
      e.x += e.vx * dt;
      if (e.x <= e.minX) { e.x = e.minX; e.vx = Math.abs(e.vx); }
      if (e.x + e.w >= e.maxX) { e.x = e.maxX - e.w; e.vx = -Math.abs(e.vx); }
    }
    return;
  }
  e.x += e.vx * dt;
  if (e.x <= e.minX) { e.x = e.minX; e.vx = Math.abs(e.vx); }
  if (e.x + e.w >= e.maxX) { e.x = e.maxX - e.w; e.vx = -Math.abs(e.vx); }
}

export function stepSpike(s, dt) {
  s.y += s.vy * dt;
  if (s.y <= s.minY) { s.y = s.minY; s.vy = Math.abs(s.vy); }
  if (s.y + s.h >= s.maxY) { s.y = s.maxY - s.h; s.vy = -Math.abs(s.vy); }
}

export function stepPlatform(p, dt) {
  const len = Math.hypot(p.bx - p.ax, p.by - p.ay) || 1;
  p.t += p.dir * (p.speed * dt / len);
  if (p.t >= 1) { p.t = 1; p.dir = -1; }
  if (p.t <= 0) { p.t = 0; p.dir = 1; }
  const nx = p.ax + (p.bx - p.ax) * p.t;
  const ny = p.ay + (p.by - p.ay) * p.t;
  p.dx = nx - p.x;
  p.dy = ny - p.y;
  p.x = nx;
  p.y = ny;
}

export function resetPlatform(p) {
  p.x = p.startAx;
  p.y = p.startAy;
  p.t = 0;
  p.dir = 1;
  p.dx = 0;
  p.dy = 0;
}

export function stepPendulum(p, dt) {
  p.angle += p.speed * dt;
  p.x = p.cx + Math.cos(p.angle) * p.r - p.w / 2;
  p.y = p.cy + Math.sin(p.angle) * p.r - p.h / 2;
}

export function resetPendulum(p) {
  p.angle = p.startAngle;
  p.x = p.cx + Math.cos(p.angle) * p.r - p.w / 2;
  p.y = p.cy + Math.sin(p.angle) * p.r - p.h / 2;
}
