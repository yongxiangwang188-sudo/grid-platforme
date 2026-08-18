export function createParticleSystem() {
  return { list: [] };
}

export function burst(ps, x, y, opts = {}) {
  const {
    count = 10,
    speed = 120,
    life = 0.6,
    size = 4,
    gravity = 0,
    colors = ['#ffd24a', '#fff3b0'],
  } = opts;
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const sp = speed * (0.4 + Math.random() * 0.8);
    ps.list.push({
      x, y,
      vx: Math.cos(angle) * sp,
      vy: Math.sin(angle) * sp - speed * 0.3,
      life: life * (0.6 + Math.random() * 0.7),
      maxLife: life,
      size: size * (0.6 + Math.random() * 0.8),
      gravity,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }
}

export function updateParticles(ps, dt) {
  for (let i = ps.list.length - 1; i >= 0; i--) {
    const p = ps.list[i];
    p.life -= dt;
    if (p.life <= 0) {
      ps.list.splice(i, 1);
      continue;
    }
    p.vy += p.gravity * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
  }
}

export function drawParticles(ctx, ps, camX) {
  for (const p of ps.list) {
    const alpha = Math.max(0, p.life / p.maxLife);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x - camX, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
