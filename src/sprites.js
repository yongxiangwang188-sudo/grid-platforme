export function drawSky(ctx, w, h, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#8fb8d8');
  sky.addColorStop(0.35, '#d8b88a');
  sky.addColorStop(0.65, '#e8b868');
  sky.addColorStop(0.85, '#e0a050');
  sky.addColorStop(1, '#d08838');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  const sunX = w * 0.8, sunY = h * 0.28;
  const glow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 140);
  glow.addColorStop(0, 'rgba(255,250,230,0.95)');
  glow.addColorStop(0.25, 'rgba(255,235,190,0.5)');
  glow.addColorStop(0.6, 'rgba(255,220,160,0.2)');
  glow.addColorStop(1, 'rgba(255,220,160,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 140, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fff8e8';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,245,215,0.7)';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 22, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 20; i++) {
    const sx = (i * 97 + 13) % w;
    const sy = (i * 53 + 7) % (h * 0.4);
    const tw = 0.3 + Math.abs(Math.sin(t * 2 + i)) * 0.6;
    ctx.fillStyle = `rgba(255,255,240,${0.25 * tw})`;
    ctx.beginPath();
    ctx.arc(sx, sy, 0.8 + (i % 3) * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  const cloud = (cx, cy, s, a) => {
    ctx.fillStyle = `rgba(255,240,220,${a})`;
    ctx.beginPath();
    ctx.arc(cx, cy, 16 * s, 0, Math.PI * 2);
    ctx.arc(cx + 18 * s, cy - 6 * s, 13 * s, 0, Math.PI * 2);
    ctx.arc(cx + 34 * s, cy, 15 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(220,170,130,${a * 0.4})`;
    ctx.beginPath();
    ctx.arc(cx + 8 * s, cy + 4 * s, 15 * s, 0, Math.PI * 2);
    ctx.arc(cx + 24 * s, cy + 5 * s, 13 * s, 0, Math.PI * 2);
    ctx.fill();
  };
  cloud(60, h * 0.12, 1, 0.65);
  cloud(200, h * 0.1, 0.6, 0.45);
  cloud(320, h * 0.26, 0.8, 0.4);
  cloud(500, h * 0.16, 0.55, 0.35);

  ctx.strokeStyle = 'rgba(60,45,30,0.55)';
  ctx.lineWidth = 1.5;
  const drawGoose = (bx, by, s, flap) => {
    ctx.save();
    ctx.translate(bx, by);
    ctx.scale(s, s);
    ctx.fillStyle = 'rgba(60,46,32,0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 5, 16, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    const u = flap * 8;
    ctx.fillStyle = 'rgba(78,60,42,0.95)';
    ctx.beginPath();
    ctx.moveTo(2, -3);
    ctx.quadraticCurveTo(-6, -8 - u, -18, -5 - u * 1.5);
    ctx.quadraticCurveTo(-9, -2, 1, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(98,76,54,0.9)';
    ctx.beginPath();
    ctx.moveTo(-2, -4);
    ctx.quadraticCurveTo(-12, -6 - u, -18, -5 - u * 1.5);
    ctx.quadraticCurveTo(-14, -3, -3, -1);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(60,46,32,0.95)';
    ctx.beginPath();
    ctx.moveTo(2, 3);
    ctx.quadraticCurveTo(-6, 8 + u, -18, 5 + u * 1.5);
    ctx.quadraticCurveTo(-9, 2, 1, 0);
    ctx.closePath();
    ctx.fill();
    const bodyG = ctx.createLinearGradient(-6, -3, 14, 3);
    bodyG.addColorStop(0, '#8a6a48');
    bodyG.addColorStop(0.5, '#6e5438');
    bodyG.addColorStop(1, '#4e3a26');
    ctx.fillStyle = bodyG;
    ctx.beginPath();
    ctx.ellipse(0, 0, 10, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4e3a26';
    ctx.beginPath();
    ctx.ellipse(-9, -1, 3.5, 1.8, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8a848';
    ctx.beginPath();
    ctx.moveTo(-12, -1);
    ctx.lineTo(-15, -0.5);
    ctx.lineTo(-12, 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.beginPath();
    ctx.ellipse(-2, -2, 4, 1.5, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  const geese = [
    { off: 0, y: 0, s: 1.5 },
    { off: -52, y: 14, s: 1.25 },
    { off: -100, y: 26, s: 1.1 },
    { off: 52, y: 14, s: 1.25 },
    { off: 100, y: 26, s: 1.1 },
  ];
  const gx = ((t * 16) % (w + 260)) - 130;
  const gy = h * 0.13;
  for (const gs of geese) {
    const flap = Math.sin(t * 5 + gs.off * 0.04) * 0.6;
    drawGoose(gx + gs.off, gy + gs.y + Math.sin(t * 2 + gs.off * 0.08) * 4, gs.s, flap);
  }
}

export function drawPyramids(ctx, w, h, base, color, t) {
  const pyr = [
    { x: 40, s: 1.0 }, { x: 160, s: 0.6 }, { x: 420, s: 0.9 }, { x: 540, s: 0.5 },
  ];
  for (const p of pyr) {
    const x = (p.x + t * 2) % (w + 160) - 80;
    const s = p.s;
    const apexX = x + 40 * s, apexY = base - 52 * s;
    const grad = ctx.createLinearGradient(x, base, x + 80 * s, base);
    grad.addColorStop(0, 'rgba(210,160,100,0.6)');
    grad.addColorStop(0.5, 'rgba(185,135,80,0.55)');
    grad.addColorStop(1, 'rgba(150,105,60,0.6)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(apexX, apexY);
    ctx.lineTo(x + 80 * s, base);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,240,200,0.35)';
    ctx.beginPath();
    ctx.moveTo(apexX, apexY);
    ctx.lineTo(x + 40 * s, base);
    ctx.lineTo(x, base);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(120,85,45,0.35)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 5; i++) {
      const yy = base - i * 10 * s;
      const half = (base - yy) / (base - apexY) * 40 * s;
      ctx.beginPath();
      ctx.moveTo(apexX - half, yy);
      ctx.lineTo(apexX + half, yy);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(120,85,45,0.4)';
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(apexX, apexY);
    ctx.lineTo(x + 80 * s, base);
    ctx.closePath();
    ctx.stroke();
  }
}

export function drawMountains(ctx, w, h, base, color, t) {
  const peak = (x) => {
    const a = Math.abs(Math.sin(x * 0.006 + 1.3));
    const b = Math.abs(Math.sin(x * 0.014 + 3.1));
    const c = Math.abs(Math.sin(x * 0.027 + 5.2));
    const d = Math.abs(Math.sin(x * 0.055 + 7.7));
    return base - (a * 88 + b * 32 + c * 15 + d * 6);
  };
  const g = ctx.createLinearGradient(0, base - 130, 0, h);
  g.addColorStop(0, 'rgba(178,116,84,0.6)');
  g.addColorStop(0.4, 'rgba(196,134,96,0.56)');
  g.addColorStop(0.75, 'rgba(210,150,106,0.52)');
  g.addColorStop(1, 'rgba(222,164,118,0.48)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 5) {
    ctx.lineTo(x, peak(x));
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(120,70,45,0.22)';
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 5) {
    ctx.lineTo(x, peak(x) + 16);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(160,90,55,0.28)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 7; i++) {
    const ly = base - 20 - i * 14;
    ctx.beginPath();
    let started = false;
    for (let x = 0; x <= w; x += 8) {
      if (peak(x) < ly) {
        if (!started) { ctx.moveTo(x, ly); started = true; }
        else ctx.lineTo(x, ly);
      } else {
        started = false;
      }
    }
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,220,170,0.3)';
  ctx.beginPath();
  ctx.moveTo(0, h);
  let ridgeStart = false;
  for (let x = 0; x <= w; x += 5) {
    const y = peak(x);
    const capY = base - 86 - Math.sin(x * 0.02 + 2) * 8;
    if (y < capY) {
      if (!ridgeStart) { ctx.moveTo(x, capY); ridgeStart = true; }
      ctx.lineTo(x, y);
    } else {
      if (ridgeStart) { ctx.lineTo(x, capY); ridgeStart = false; }
      ctx.lineTo(x, capY);
    }
  }
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,210,160,0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 5) {
    const y = peak(x);
    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(120,70,45,0.3)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 9; i++) {
    const sx = (i * (w / 9) + 40 + Math.sin(i * 3) * 20);
    ctx.beginPath();
    const ry = peak(sx) + 12;
    for (let k = 0; k <= 3; k++) {
      const yy = ry + k * 26 + Math.sin(sx * 0.05 + k) * 10;
      const xx = sx + Math.sin(sx * 0.04 + k * 2) * 18;
      if (k === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
    }
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(130,80,50,0.2)';
  for (let i = 0; i < 14; i++) {
    const mx = (i * 79 + 25) % w;
    const my = base - 14 - ((i * 37) % 70);
    ctx.beginPath();
    ctx.ellipse(mx, my, 12 + (i % 4) * 7, 3.5, 0.15 * (i % 2 ? 1 : -1), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,200,150,0.18)';
  for (let i = 0; i < 6; i++) {
    const lx = (i * 107 + 40) % w;
    const ly = base - 40 - ((i * 61) % 70);
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(lx + 40, ly + 30);
    ctx.lineTo(lx + 26, ly + 34);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(150,90,55,0.15)';
  for (let i = 0; i < 40; i++) {
    const px = (i * 67 + 15) % w;
    const py = base - 8 - ((i * 41 + 9) % 110);
    if (peak(px) >= py) {
      ctx.fillRect(px, py, 1.5 + (i % 3), 1.5 + (i % 2));
    }
  }
  ctx.fillStyle = 'rgba(200,220,235,0.14)';
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 12) {
    const fy = base - 20 + Math.sin(x * 0.015 + 2) * 10;
    ctx.lineTo(x, fy);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();
}

export function drawSandDune(ctx, w, h, base, amp, light, dark, t, phase = 0) {
  const g = ctx.createLinearGradient(0, base - amp, 0, h);
  g.addColorStop(0, light);
  g.addColorStop(0.4, dark);
  g.addColorStop(1, dark);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, base);
  for (let x = 0; x <= w; x += 16) {
    const ripple = Math.sin(x * 0.02 + t * 0.6 + phase) * amp;
    const ripple2 = Math.sin(x * 0.05 - t * 0.4 + phase) * amp * 0.25;
    ctx.lineTo(x, base + ripple + ripple2);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();
  const lgrad = ctx.createLinearGradient(0, 0, w, 0);
  lgrad.addColorStop(0, 'rgba(120,70,30,0.16)');
  lgrad.addColorStop(0.45, 'rgba(0,0,0,0)');
  lgrad.addColorStop(1, 'rgba(255,235,190,0.16)');
  ctx.fillStyle = lgrad;
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, base);
  for (let x = 0; x <= w; x += 16) {
    const ripple = Math.sin(x * 0.02 + t * 0.6 + phase) * amp;
    const ripple2 = Math.sin(x * 0.05 - t * 0.4 + phase) * amp * 0.25;
    ctx.lineTo(x, base + ripple + ripple2);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,235,190,0.28)';
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, base);
  for (let x = 0; x <= w; x += 16) {
    const ripple = Math.sin(x * 0.02 + t * 0.6 + phase) * amp;
    const ripple2 = Math.sin(x * 0.05 - t * 0.4 + phase) * amp * 0.25;
    const y = base + ripple + ripple2;
    ctx.lineTo(x, y);
    if (Math.sin(x * 0.02 + t * 0.6 + phase) > 0) ctx.lineTo(x, y + 3);
    else ctx.lineTo(x, y - 1);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,225,170,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 16) {
    const y = base + Math.sin(x * 0.02 + t * 0.6 + phase) * amp + Math.sin(x * 0.05 - t * 0.4 + phase) * amp * 0.25;
    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(150,100,50,0.2)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    for (let x = 0; x <= w; x += 12) {
      const yy = base + 6 + i * 9 + Math.sin(x * 0.035 + t * 0.8 + i * 2) * 4;
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(90,60,30,0.12)';
  for (let i = 0; i < 14; i++) {
    const dx = (i * 89 + 30) % w;
    const dy = base + 8 + ((i * 53) % 20);
    ctx.beginPath();
    ctx.arc(dx, dy + Math.sin(dx * 0.05 + phase) * 3, 1.5 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawDunes3D(ctx, w, h, t) {
  drawSandDune(ctx, w, h, h * 0.58, 18, '#e8c08a', '#c89650', t, 0);
  drawSandDune(ctx, w, h, h * 0.68, 22, '#dcb078', '#b8833f', t, 1.5);
  drawSandDune(ctx, w, h, h * 0.78, 26, '#cda05e', '#a06f30', t, 3);
  drawSandDune(ctx, w, h, h * 0.88, 30, '#bd9050', '#8a5c24', t, 4.5);
}

export function drawAtmosphericMist(ctx, w, h, base, height, alpha, t) {
  const g = ctx.createLinearGradient(0, base - height, 0, base);
  g.addColorStop(0, 'rgba(220,200,180,0)');
  g.addColorStop(0.6, `rgba(210,190,175,${alpha * 0.5})`);
  g.addColorStop(1, `rgba(200,185,170,${alpha})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, base - height, w, height);
}

export function drawDeadTrees(ctx, w, h, base, t) {
  ctx.strokeStyle = 'rgba(90,60,35,0.6)';
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const tx = ((t * 3 + i * 200) % (w + 80)) - 40;
    const s = 0.7 + (i % 3) * 0.3;
    ctx.lineWidth = 4 * s;
    ctx.beginPath();
    ctx.moveTo(tx, base);
    ctx.lineTo(tx + 4 * s, base - 24 * s);
    ctx.stroke();
    ctx.lineWidth = 2 * s;
    ctx.beginPath();
    ctx.moveTo(tx + 2 * s, base - 14 * s);
    ctx.lineTo(tx - 8 * s, base - 20 * s);
    ctx.moveTo(tx + 4 * s, base - 18 * s);
    ctx.lineTo(tx + 12 * s, base - 24 * s);
    ctx.stroke();
  }
}

export function drawCamels(ctx, w, h, base, t) {
  for (let i = 0; i < 2; i++) {
    const cx = ((t * 6 + i * 300) % (w + 180)) - 90;
    const s = 1 + i * 0.25;
    const y = base - 20 * s;
    const walk = Math.sin(t * 8 + i * 2);

    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.beginPath();
    ctx.ellipse(cx, y + 19 * s, 28 * s, 4 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    const legColors = ['#8a6a3c', '#7a5a30'];
    for (let j = 0; j < 4; j++) {
      const side = j < 2 ? 1 : -1;
      const lx = cx - 16 * s + (j % 2) * 30 * s + side * 5 * s;
      const swing = walk * 5 * s * (j % 2 === 0 ? 1 : -1);
      ctx.strokeStyle = legColors[j % 2];
      ctx.lineCap = 'round';
      ctx.lineWidth = 3 * s;
      ctx.beginPath();
      ctx.moveTo(lx, y - 2 * s);
      ctx.lineTo(lx + swing * 0.3, y + 10 * s);
      ctx.lineTo(lx + swing, y + 20 * s);
      ctx.stroke();
      ctx.fillStyle = '#5a3a20';
      ctx.beginPath();
      ctx.ellipse(lx + swing, y + 21 * s, 4 * s, 2.2 * s, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    const bodyG = ctx.createLinearGradient(0, y - 28 * s, 0, y);
    bodyG.addColorStop(0, '#e8c288');
    bodyG.addColorStop(0.45, '#c89a58');
    bodyG.addColorStop(1, '#9a7438');
    ctx.fillStyle = bodyG;
    ctx.beginPath();
    ctx.moveTo(cx - 24 * s, y);
    ctx.quadraticCurveTo(cx - 22 * s, y - 18 * s, cx - 12 * s, y - 22 * s);
    ctx.quadraticCurveTo(cx - 6 * s, y - 31 * s, cx - 2 * s, y - 18 * s);
    ctx.quadraticCurveTo(cx + 4 * s, y - 29 * s, cx + 10 * s, y - 16 * s);
    ctx.quadraticCurveTo(cx + 18 * s, y - 23 * s, cx + 24 * s, y - 12 * s);
    ctx.quadraticCurveTo(cx + 26 * s, y - 4 * s, cx + 24 * s, y);
    ctx.lineTo(cx - 24 * s, y);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,60,30,0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,238,205,0.32)';
    ctx.beginPath();
    ctx.moveTo(cx - 10 * s, y - 20 * s);
    ctx.quadraticCurveTo(cx - 4 * s, y - 27 * s, cx - 2 * s, y - 18 * s);
    ctx.quadraticCurveTo(cx + 4 * s, y - 25 * s, cx + 10 * s, y - 14 * s);
    ctx.lineTo(cx + 2 * s, y - 11 * s);
    ctx.quadraticCurveTo(cx - 6 * s, y - 16 * s, cx - 10 * s, y - 16 * s);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(110,80,45,0.3)';
    ctx.lineWidth = 1;
    for (let k = 0; k < 6; k++) {
      const fx = cx - 18 * s + k * 7 * s;
      const fy = y - 6 * s - Math.sin(k * 1.2) * 4 * s;
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.lineTo(fx + 3 * s, fy + 2 * s);
      ctx.stroke();
    }

    ctx.strokeStyle = '#a88040';
    ctx.lineWidth = 4 * s;
    ctx.beginPath();
    ctx.moveTo(cx + 22 * s, y - 8 * s);
    ctx.quadraticCurveTo(cx + 33 * s, y - 12 * s, cx + 39 * s, y - 18 * s);
    ctx.quadraticCurveTo(cx + 43 * s, y - 21 * s, cx + 44 * s, y - 26 * s);
    ctx.stroke();
    ctx.fillStyle = '#c89a58';
    ctx.beginPath();
    ctx.ellipse(cx + 43 * s, y - 27 * s, 6 * s, 4 * s, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,60,30,0.3)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#7a4a20';
    ctx.beginPath();
    ctx.ellipse(cx + 40 * s, y - 31 * s, 1.8 * s, 2.6 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1a1008';
    ctx.beginPath();
    ctx.arc(cx + 46 * s, y - 26 * s, 1.2 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(cx + 46.5 * s, y - 26.5 * s, 0.4 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#7a5a30';
    ctx.lineWidth = 1.5 * s;
    ctx.beginPath();
    ctx.moveTo(cx + 45 * s, y - 24 * s);
    ctx.lineTo(cx + 50 * s, y - 25 * s);
    ctx.stroke();
    ctx.fillStyle = '#4e3a20';
    ctx.beginPath();
    ctx.arc(cx + 50 * s, y - 25 * s, 1.5 * s, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#8a6a3c';
    ctx.lineWidth = 2 * s;
    ctx.beginPath();
    ctx.moveTo(cx - 23 * s, y - 8 * s);
    ctx.quadraticCurveTo(cx - 31 * s, y - 6 * s + walk * 2 * s, cx - 33 * s, y + 2 * s);
    ctx.stroke();
    ctx.fillStyle = '#5a3c20';
    ctx.beginPath();
    ctx.arc(cx - 33 * s, y + 2 * s, 2 * s, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawOasis(ctx, w, h, base, t) {
  const ox = w * 0.62, oy = base;
  ctx.fillStyle = 'rgba(214,180,120,0.4)';
  ctx.beginPath();
  ctx.ellipse(ox, oy, 44, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  const waterG = ctx.createRadialGradient(ox, oy - 2, 4, ox, oy, 34);
  waterG.addColorStop(0, '#6ac0e8');
  waterG.addColorStop(0.5, '#3a8ab0');
  waterG.addColorStop(1, '#2a6a8a');
  ctx.fillStyle = waterG;
  ctx.beginPath();
  ctx.ellipse(ox, oy, 34, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 5; i++) {
    const wy = oy - 3 + i * 3;
    ctx.beginPath();
    for (let x = -20; x <= 20; x += 4) {
      const yy = wy + Math.sin(x * 0.4 + t * 2 + i) * 1.2;
      if (x === -20) ctx.moveTo(ox + x, yy); else ctx.lineTo(ox + x, yy);
    }
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(180,230,250,0.5)';
  ctx.beginPath();
  ctx.ellipse(ox + 6, oy - 4, 10, 2.5, 0.2, 0, Math.PI * 2);
  ctx.fill();

  const drawPalm = (px, py, s, lean) => {
    ctx.strokeStyle = '#7a5a30';
    ctx.lineCap = 'round';
    ctx.lineWidth = 4 * s;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.quadraticCurveTo(px + lean * 8 * s, py - 16 * s, px + lean * 12 * s, py - 30 * s);
    ctx.stroke();
    for (let k = 0; k < 6; k++) {
      const a = -Math.PI * 0.8 + k * 0.5;
      const lx = px + lean * 12 * s + Math.cos(a) * 12 * s;
      const ly = py - 30 * s + Math.sin(a) * 12 * s;
      ctx.strokeStyle = '#4a8a30';
      ctx.lineWidth = 2 * s;
      ctx.beginPath();
      ctx.moveTo(px + lean * 12 * s, py - 30 * s);
      ctx.quadraticCurveTo(lx + Math.sin(t * 2 + k) * 2, ly + 2, lx, ly + 8 * s);
      ctx.stroke();
      ctx.fillStyle = '#5aa838';
      ctx.beginPath();
      ctx.ellipse(lx, ly + 6 * s, 4 * s, 2 * s, a * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  drawPalm(ox + 20, oy, 1.1, 0.6);
  drawPalm(ox - 22, oy + 2, 0.9, -0.4);
  drawPalm(ox - 2, oy + 4, 0.7, 0.2);

  ctx.fillStyle = 'rgba(70,130,50,0.6)';
  for (let i = 0; i < 7; i++) {
    const gx = ox - 34 + i * 10;
    const sway = Math.sin(t * 2 + i) * 2;
    ctx.beginPath();
    ctx.moveTo(gx, oy + 4);
    ctx.quadraticCurveTo(gx + sway, oy - 2, gx + sway * 1.5, oy - 6);
    ctx.strokeStyle = 'rgba(70,130,50,0.7)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(160,130,100,0.6)';
  for (let i = 0; i < 8; i++) {
    const rx = ox - 36 + i * 10 + (i % 2) * 4;
    const ry = oy + 6 - (i % 3) * 2;
    ctx.beginPath();
    ctx.ellipse(rx, ry, 3 + (i % 3) * 1.5, 2 + (i % 2), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(230,215,190,0.5)';
    ctx.beginPath();
    ctx.ellipse(rx - 1, ry - 1, 1.5, 1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(160,130,100,0.6)';
  }
  ctx.save();
  ctx.globalAlpha = 0.35;
  ctx.strokeStyle = '#4a8a30';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(ox + 20, oy + 2);
  ctx.quadraticCurveTo(ox + 24, oy + 8, ox + 26, oy + 14);
  ctx.moveTo(ox - 22, oy + 3);
  ctx.quadraticCurveTo(ox - 20, oy + 8, ox - 18, oy + 13);
  ctx.stroke();
  ctx.restore();
  for (let i = 0; i < 2; i++) {
    const bx = ox - 6 + i * 16;
    const by = oy - 3 - (i % 2) * 2;
    const bob = Math.sin(t * 3 + i * 2) * 1.5;
    ctx.fillStyle = '#e8e0d0';
    ctx.beginPath();
    ctx.ellipse(bx, by + bob, 4, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d0c8b8';
    ctx.beginPath();
    ctx.arc(bx + 3, by + bob, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8a048';
    ctx.beginPath();
    ctx.moveTo(bx + 4, by + bob - 1);
    ctx.lineTo(bx + 6, by + bob);
    ctx.lineTo(bx + 4, by + bob + 1);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(70,50,30,0.6)';
    ctx.beginPath();
    ctx.arc(bx + 1, by + 1 + bob, 0.8, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawHeatHaze(ctx, w, h, t) {
  for (let i = 0; i < 6; i++) {
    const y = h * 0.5 + i * h * 0.05;
    const a = 0.05 + (i % 3) * 0.02;
    ctx.fillStyle = `rgba(255,240,200,${a})`;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 16) {
      const yy = y + Math.sin(x * 0.04 + t * 1.5 + i * 1.7) * 6;
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    for (let x = w; x >= 0; x -= 16) {
      const yy = y + 14 + Math.sin(x * 0.04 + t * 1.5 + i * 1.7) * 6;
      ctx.lineTo(x, yy);
    }
    ctx.closePath();
    ctx.fill();
  }
}

export function drawSandstorm(ctx, w, h, t) {
  for (let i = 0; i < 5; i++) {
    const cx = ((t * 40 + i * 260) % (w + 300)) - 150;
    const cy = h * 0.5 - (i % 3) * 30;
    const s = 0.8 + (i % 3) * 0.5;
    const grad = ctx.createRadialGradient(cx, cy, s * 10, cx, cy, s * 90);
    grad.addColorStop(0, `rgba(214,160,95,${0.25 - i * 0.03})`);
    grad.addColorStop(1, 'rgba(214,160,95,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, s * 90, 0, Math.PI * 2);
    ctx.fill();
    for (let j = 0; j < 8; j++) {
      const px = cx + Math.sin(t * 5 + j * 0.9 + i) * s * 50;
      const py = cy + Math.cos(t * 4 + j * 1.1 + i) * s * 30;
      ctx.fillStyle = `rgba(214,160,95,${0.3 - j * 0.03})`;
      ctx.beginPath();
      ctx.arc(px, py, s * (4 + (j % 4) * 2), 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function drawRocks(ctx, w, h, base, color, t) {
  ctx.fillStyle = color;
  const rocks = [
    { x: 30, s: 1.0 }, { x: 250, s: 0.7 }, { x: 460, s: 0.9 }, { x: 600, s: 0.6 },
  ];
  for (const r of rocks) {
    const x = (r.x + t * 4) % (w + 100) - 50;
    const s = r.s;
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(x + 14 * s, base - 22 * s);
    ctx.lineTo(x + 30 * s, base - 10 * s);
    ctx.lineTo(x + 44 * s, base - 20 * s);
    ctx.lineTo(x + 58 * s, base);
    ctx.closePath();
    ctx.fill();
  }
}

export function drawCacti(ctx, w, h, base, color, t) {
  ctx.fillStyle = color;
  const cacti = [
    { x: 60, s: 1.0 }, { x: 200, s: 0.7 }, { x: 340, s: 1.2 }, { x: 500, s: 0.8 },
  ];
  for (const c of cacti) {
    const x = (c.x + t * 3) % (w + 120) - 60;
    const s = c.s;
    ctx.fillRect(x, base - 34 * s, 10 * s, 34 * s);
    ctx.fillRect(x - 12 * s, base - 26 * s, 10 * s, 16 * s);
    ctx.fillRect(x + 12 * s, base - 22 * s, 10 * s, 14 * s);
    ctx.fillRect(x - 20 * s, base - 18 * s, 8 * s, 10 * s);
  }
}

export function drawDust(ctx, w, h, t) {
  for (let i = 0; i < 24; i++) {
    const x = (i * 137 + t * (12 + (i % 3) * 6)) % w;
    const y = h * 0.4 + ((i * 53 + t * (14 + (i % 4) * 4)) % (h * 0.55));
    const a = 0.1 + (i % 5) * 0.035;
    const r = 1 + (i % 4) * 0.7;
    ctx.fillStyle = `rgba(255,232,185,${a})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    if (i % 3 === 0) {
      ctx.fillStyle = `rgba(255,245,215,${a * 0.6})`;
      ctx.beginPath();
      ctx.arc(x - r * 2, y - r, r * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.strokeStyle = 'rgba(214,160,95,0.25)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    const baseY = h * 0.72 + i * h * 0.05;
    for (let x = 0; x <= w; x += 16) {
      const y = baseY + Math.sin(x * 0.03 + t * 2.5 + i * 1.8) * 5;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

function skyGradient(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [p, c] of stops) g.addColorStop(p, c);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

function sun(ctx, x, y, r, t) {
  const glow = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 2.6);
  glow.addColorStop(0, 'rgba(255,250,220,0.9)');
  glow.addColorStop(0.4, 'rgba(255,240,180,0.35)');
  glow.addColorStop(1, 'rgba(255,240,180,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff6d8';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,245,200,0.5)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + t * 0.1;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * r * 1.2, y + Math.sin(a) * r * 1.2);
    ctx.lineTo(x + Math.cos(a) * r * 1.8, y + Math.sin(a) * r * 1.8);
    ctx.stroke();
  }
}

function clouds(ctx, w, h, t, color = '255,255,255', n = 4) {
  const cloud = (cx, cy, s, a) => {
    ctx.fillStyle = `rgba(${color},${a})`;
    ctx.beginPath();
    ctx.arc(cx, cy, 16 * s, 0, Math.PI * 2);
    ctx.arc(cx + 18 * s, cy - 6 * s, 13 * s, 0, Math.PI * 2);
    ctx.arc(cx + 34 * s, cy, 15 * s, 0, Math.PI * 2);
    ctx.fill();
  };
  for (let i = 0; i < n; i++) {
    const cx = ((t * (6 + i * 2) + i * 160) % (w + 120)) - 60;
    const cy = h * 0.1 + (i % 3) * h * 0.09;
    const s = 0.5 + (i % 3) * 0.25;
    const a = 0.35 + (i % 4) * 0.12;
    cloud(cx, cy, s, a);
  }
}

function hills(ctx, w, h, base, amp, light, dark) {
  const g = ctx.createLinearGradient(0, base - amp, 0, h);
  g.addColorStop(0, light);
  g.addColorStop(0.5, dark);
  g.addColorStop(1, dark);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 16) {
    const a = Math.abs(Math.sin(x * 0.01));
    const b = Math.abs(Math.sin(x * 0.023 + 2));
    ctx.lineTo(x, base - (a * amp + b * amp * 0.3));
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 16) {
    const y = base - (Math.abs(Math.sin(x * 0.01)) * amp + Math.abs(Math.sin(x * 0.023 + 2)) * amp * 0.3);
    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(30,60,20,0.2)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 2; i++) {
    ctx.beginPath();
    for (let x = 0; x <= w; x += 24) {
      const y = base + 6 + i * 12 + Math.sin(x * 0.02 + i * 2) * 5;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

export function drawGrassBackground(ctx, w, h, t) {
  skyGradient(ctx, w, h, [[0, '#7ec8f0'], [0.45, '#bfe6f8'], [0.7, '#e8f4e0'], [1, '#d0e8c0']]);
  sun(ctx, w * 0.85, h * 0.2, 26, t);
  clouds(ctx, w, h, t);
  hills(ctx, w, h, h * 0.52, 42, '#a8d890', '#6a9a4a');
  hills(ctx, w, h, h * 0.64, 34, '#8cc070', '#558a38');
  hills(ctx, w, h, h * 0.76, 26, '#74b060', '#4a7a30');
  const g = ctx.createLinearGradient(0, h * 0.8, 0, h);
  g.addColorStop(0, '#6aa84f');
  g.addColorStop(1, '#4a7a30');
  ctx.fillStyle = g;
  ctx.fillRect(0, h * 0.8, w, h * 0.2);
  ctx.fillStyle = 'rgba(60,110,40,0.6)';
  for (let i = 0; i < 14; i++) {
    const x = ((t * 5 + i * 80) % (w + 60)) - 30;
    const y = h * 0.82 + (i % 4) * 4;
    const s = 0.7 + (i % 4) * 0.3;
    ctx.fillRect(x, y - 22 * s, 6 * s, 22 * s);
    ctx.beginPath();
    ctx.arc(x + 3 * s, y - 22 * s, 11 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  const flowerColors = ['#e85a7a', '#f0a040', '#e8e050', '#c080e0'];
  for (let i = 0; i < 16; i++) {
    const x = (i * 71 + t * 8) % w;
    const y = h * 0.84 + ((i * 43) % (h * 0.14));
    const sway = Math.sin(t * 2 + i) * 2;
    ctx.fillStyle = flowerColors[i % 4];
    ctx.beginPath();
    ctx.arc(x, y - 6 + sway, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff8d0';
    ctx.beginPath();
    ctx.arc(x, y - 6 + sway, 1, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 60; i++) {
    const x = (i * 57 + t * 12) % w;
    const y = h * 0.82 + ((i * 31) % (h * 0.18));
    const sway = Math.sin(t * 3 + i * 0.5) * 3;
    ctx.strokeStyle = `rgba(${70 + (i % 3) * 20},${130 + (i % 4) * 10},50,0.5)`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x - 1 + sway * 0.3, y - 4, x - 2 + sway, y - 7);
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 1 + sway * 0.3, y - 3, x + 2 + sway, y - 6);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.15)';
  for (let i = 0; i < 5; i++) {
    const bx = ((t * 20 + i * 130) % (w + 60)) - 30;
    const by = h * 0.4 + i * 18;
    ctx.beginPath();
    ctx.ellipse(bx, by, 18 + i * 4, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 4; i++) {
    const bx = ((t * 40 + i * 160) % (w + 40)) - 20;
    const by = h * 0.45 + Math.sin(t * 2 + i) * 10 + (i % 2) * 30;
    const flap = Math.sin(t * 12 + i) * 3;
    ctx.fillStyle = ['#f080c0', '#f0c050', '#80c0f0', '#c080f0'][i];
    ctx.beginPath();
    ctx.ellipse(bx - 3, by, 3, 2, flap, 0, Math.PI * 2);
    ctx.ellipse(bx + 3, by, 3, 2, -flap, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5a3a20';
    ctx.fillRect(bx - 1, by - 2, 2, 4);
  }
  ctx.fillStyle = '#e8d8c0';
  ctx.fillRect(w * 0.72, h * 0.5, 34, 26);
  ctx.fillStyle = '#c0603a';
  ctx.beginPath();
  ctx.moveTo(w * 0.72 - 4, h * 0.5);
  ctx.lineTo(w * 0.72 + 17, h * 0.4);
  ctx.lineTo(w * 0.72 + 38, h * 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7a4a2a';
  ctx.fillRect(w * 0.72 + 13, h * 0.56, 8, 20);
  ctx.fillStyle = '#c89050';
  ctx.beginPath();
  ctx.arc(w * 0.72 + 17, h * 0.5, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a5a30';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const a = t * 2 + i * Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(w * 0.72 + 17, h * 0.5);
    ctx.lineTo(w * 0.72 + 17 + Math.cos(a) * 14, h * 0.5 + Math.sin(a) * 14);
    ctx.stroke();
  }
  for (let i = 0; i < 3; i++) {
    const rx = ((t * 20 + i * 210) % (w + 60)) - 30;
    const ry = h * 0.86;
    const hop = Math.abs(Math.sin(t * 6 + i * 2)) * 4;
    ctx.fillStyle = '#d8d0c0';
    ctx.beginPath();
    ctx.arc(rx, ry - 6 - hop, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8e0d0';
    ctx.beginPath();
    ctx.arc(rx, ry - 8 - hop, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8a0a0';
    ctx.beginPath();
    ctx.ellipse(rx - 4, ry - 12 - hop, 4, 2, -0.5, 0, Math.PI * 2);
    ctx.ellipse(rx + 4, ry - 12 - hop, 4, 2, 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#333';
    ctx.beginPath();
    ctx.arc(rx + 2, ry - 6 - hop, 1, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 2; i++) {
    const cx = ((t * 6 + i * 320) % (w + 100)) - 50;
    const cy = h * 0.78;
    const walk = Math.sin(t * 4 + i * 2) * 2;
    ctx.fillStyle = '#f0e8e0';
    ctx.beginPath();
    ctx.ellipse(cx, cy - 12, 16, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d8d0c8';
    ctx.beginPath();
    ctx.arc(cx - 12, cy - 10, 4, 0, Math.PI * 2);
    ctx.arc(cx + 12, cy - 10, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8a0a0';
    ctx.beginPath();
    ctx.ellipse(cx - 2, cy - 12, 4, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c89050';
    ctx.fillRect(cx - 8, cy - 20, 4, 8);
    ctx.fillRect(cx + 4, cy - 20, 4, 8);
    ctx.fillStyle = '#333';
    ctx.beginPath();
    ctx.arc(cx - 10, cy - 8, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(cx - 2, cy - 2, 4, 2);
    for (let j = 0; j < 4; j++) {
      ctx.fillStyle = '#8a6b3f';
      ctx.fillRect(cx - 8 + j * 6, cy - 2 + walk, 3, 12);
    }
  }
}

export function drawFireBackground(ctx, w, h, t) {
  skyGradient(ctx, w, h, [[0, '#2a0505'], [0.35, '#6a1508'], [0.7, '#b84015'], [1, '#e8741a']]);
  const vg = ctx.createLinearGradient(0, h * 0.5, 0, h);
  vg.addColorStop(0, '#3a0a05');
  vg.addColorStop(1, '#1a0302');
  ctx.fillStyle = vg;
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 12) {
    ctx.lineTo(x, h * 0.52 - Math.abs(Math.sin(x * 0.012 + 2)) * 70);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 3; i++) {
    const vx = w * (0.12 + i * 0.36);
    const s = 1 + (i % 2) * 0.4;
    const vgrad = ctx.createLinearGradient(0, h * 0.1, 0, h * 0.5);
    vgrad.addColorStop(0, 'rgba(230,120,30,0.8)');
    vgrad.addColorStop(1, 'rgba(120,30,10,0.9)');
    ctx.fillStyle = vgrad;
    ctx.beginPath();
    ctx.moveTo(vx, h * 0.5);
    ctx.lineTo(vx + 28 * s, h * 0.2 - i * 6);
    ctx.lineTo(vx + 56 * s, h * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,160,50,0.7)';
    ctx.beginPath();
    ctx.moveTo(vx + 24 * s, h * 0.26 - i * 6);
    ctx.lineTo(vx + 28 * s, h * 0.2 - i * 6);
    ctx.lineTo(vx + 32 * s, h * 0.26 - i * 6);
    ctx.closePath();
    ctx.fill();
  }
  for (let i = 0; i < 28; i++) {
    const x = (i * 61 + t * 30) % w;
    const y = h * 0.6 + ((i * 37 + t * 60) % (h * 0.35));
    const a = 0.3 + (i % 5) * 0.08;
    ctx.fillStyle = `rgba(255,${140 + (i % 4) * 20},40,${a})`;
    ctx.beginPath();
    ctx.arc(x, y, 1.5 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255,160,50,0.5)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    const lx = ((t * 40 + i * 180) % (w + 100)) - 50;
    const ly = h * 0.66 + (i % 2) * 12;
    ctx.beginPath();
    for (let x = 0; x <= 60; x += 10) {
      const yy = ly + Math.sin(x * 0.1 + t * 5 + i) * 4;
      if (x === 0) ctx.moveTo(lx + x, yy); else ctx.lineTo(lx + x, yy);
    }
    ctx.stroke();
  }
  ctx.strokeStyle = '#2a1a10';
  ctx.lineWidth = 4;
  for (let i = 0; i < 5; i++) {
    const tx = (i * 130 + 40) % w;
    const ty = h * 0.62 + (i % 2) * 10;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(tx + 16, ty - 26 - (i % 3) * 8);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(90,50,30,0.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(tx + 8, ty - 14);
    ctx.lineTo(tx + 20, ty - 20);
    ctx.stroke();
    ctx.strokeStyle = '#2a1a10';
    ctx.lineWidth = 4;
  }
  ctx.fillStyle = 'rgba(255,80,20,0.6)';
  for (let i = 0; i < 6; i++) {
    const ex = (i * 97 + t * 15) % w;
    const ey = h * 0.72 + (i % 3) * 10;
    ctx.beginPath();
    ctx.ellipse(ex, ey, 8, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 5; i++) {
    const bx = (i * 130 + 60 + t * 25) % w;
    const by = h * 0.6 + ((i * 41 + t * 80) % (h * 0.3));
    const r = 4 + (i % 3) * 2;
    const grad = ctx.createRadialGradient(bx - r * 0.3, by - r * 0.3, r * 0.2, bx, by, r);
    grad.addColorStop(0, '#ffd060');
    grad.addColorStop(0.6, '#ff8020');
    grad.addColorStop(1, '#b03010');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(bx, by, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,180,60,0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(bx, by - r - 4 - Math.sin(t * 8 + i) * 2);
    ctx.lineTo(bx, by - r - 10 - Math.sin(t * 8 + i) * 3);
    ctx.stroke();
  }
  for (let i = 0; i < 3; i++) {
    const phase = (t * 0.5 + i * 0.7) % 1;
    const px = w * (0.2 + i * 0.3);
    const py = h * 0.5 - Math.sin(phase * Math.PI) * h * 0.3;
    const spread = Math.sin(phase * Math.PI);
    for (let j = 0; j < 12; j++) {
      const a = (j / 12) * Math.PI * 2;
      const dist = spread * (14 + (j % 3) * 8);
      const dx = px + Math.cos(a) * dist;
      const dy = py + Math.sin(a) * dist * 0.6 - (1 - spread) * 30;
      ctx.fillStyle = `rgba(255,${140 + (j % 4) * 20},30,${0.5 * spread})`;
      ctx.beginPath();
      ctx.arc(dx, dy, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    if (spread > 0.1) {
      ctx.fillStyle = 'rgba(255,220,80,0.7)';
      ctx.beginPath();
      ctx.arc(px, py - 4, 5 * spread, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function drawIceBackground(ctx, w, h, t) {
  skyGradient(ctx, w, h, [[0, '#12203a'], [0.5, '#3a5a8a'], [1, '#a0c8e8']]);
  ctx.fillStyle = '#e8f4ff';
  ctx.beginPath();
  ctx.arc(w * 0.2, h * 0.2, 22, 0, Math.PI * 2);
  ctx.fill();
  const ig = ctx.createLinearGradient(0, h * 0.5, 0, h);
  ig.addColorStop(0, '#dce8f8');
  ig.addColorStop(1, '#b0c8e0');
  ctx.fillStyle = ig;
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = 0; x <= w; x += 10) {
    ctx.lineTo(x, h * 0.56 - Math.abs(Math.sin(x * 0.015)) * 55);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(150,190,220,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = 0; x <= w; x += 10) {
    const y = h * 0.56 - Math.abs(Math.sin(x * 0.015)) * 55;
    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const ix = w * (0.06 + i * 0.2);
    const s = 1 + (i % 3) * 0.45;
    const peakX = ix + 40 * s;
    const peakY = h * 0.16 - (i % 2) * 26;
    const baseY = h * 0.54;
    const berg = ctx.createLinearGradient(ix, peakY, ix + 80 * s, baseY);
    berg.addColorStop(0, '#ffffff');
    berg.addColorStop(0.45, '#d8ecfa');
    berg.addColorStop(0.75, '#a8d0e8');
    berg.addColorStop(1, '#7ab0d0');
    ctx.fillStyle = berg;
    ctx.beginPath();
    ctx.moveTo(ix, baseY);
    ctx.lineTo(ix + 12 * s, baseY - 30 * s);
    ctx.lineTo(ix + 24 * s, baseY - 52 * s);
    ctx.lineTo(ix + 34 * s, baseY - 38 * s);
    ctx.lineTo(peakX, peakY);
    ctx.lineTo(ix + 52 * s, baseY - 44 * s);
    ctx.lineTo(ix + 66 * s, baseY - 20 * s);
    ctx.lineTo(ix + 80 * s, baseY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(130,170,210,0.5)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath();
    ctx.moveTo(peakX, peakY);
    ctx.lineTo(ix + 34 * s, baseY - 38 * s);
    ctx.lineTo(ix + 46 * s, baseY - 24 * s);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(120,180,225,0.35)';
    ctx.beginPath();
    ctx.moveTo(ix + 12 * s, baseY - 30 * s);
    ctx.lineTo(ix + 24 * s, baseY - 52 * s);
    ctx.lineTo(ix + 34 * s, baseY - 38 * s);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(150,200,235,0.3)';
    ctx.beginPath();
    ctx.moveTo(ix + 52 * s, baseY - 44 * s);
    ctx.lineTo(ix + 66 * s, baseY - 20 * s);
    ctx.lineTo(ix + 56 * s, baseY - 14 * s);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(140,190,225,0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(peakX, peakY);
    ctx.lineTo(ix + 24 * s, baseY - 52 * s);
    ctx.moveTo(ix + 24 * s, baseY - 52 * s);
    ctx.lineTo(ix + 52 * s, baseY - 44 * s);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(160,200,235,0.3)';
    for (let k = 1; k < 3; k++) {
      const yy = baseY - k * 16 * s;
      ctx.beginPath();
      ctx.moveTo(ix + 6 * s, yy);
      ctx.lineTo(ix + 74 * s, yy - 4);
      ctx.stroke();
    }
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    for (let x = 0; x <= w; x += 20) {
      const y = h * 0.62 + i * 14 + Math.sin(x * 0.025 + i) * 5;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  for (let i = 0; i < 30; i++) {
    const x = (i * 83 + t * 12) % w;
    const y = (i * 47 + t * 35) % h;
    const a = 0.4 + (i % 4) * 0.1;
    ctx.fillStyle = `rgba(255,255,255,${a})`;
    ctx.beginPath();
    ctx.arc(x, y, 1.5 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 3; i++) {
    const ax = w * (0.15 + i * 0.35);
    const sway = Math.sin(t * 0.6 + i * 2);
    const grad = ctx.createLinearGradient(ax, 0, ax + 120, h * 0.4);
    grad.addColorStop(0, 'rgba(120,255,180,0)');
    grad.addColorStop(0.5, `rgba(${100 + i * 40},255,180,${0.18 + i * 0.03})`);
    grad.addColorStop(1, 'rgba(120,255,180,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(ax, h * 0.4);
    ctx.quadraticCurveTo(ax + 40 + sway * 30, h * 0.12, ax + 80, h * 0.28);
    ctx.quadraticCurveTo(ax + 120, h * 0.4, ax + 140, h * 0.32);
    ctx.lineTo(ax + 140, h * 0.45);
    ctx.quadraticCurveTo(ax + 80, h * 0.5, ax, h * 0.45);
    ctx.closePath();
    ctx.fill();
  }
  for (let i = 0; i < 5; i++) {
    const tx = (i * 90 + 30) % w;
    const ty = h * 0.68 + (i % 2) * 8;
    const s = 0.8 + (i % 3) * 0.4;
    ctx.fillStyle = '#1a5a30';
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(tx + 10 * s, ty - 28 * s);
    ctx.lineTo(tx + 20 * s, ty);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath();
    ctx.moveTo(tx + 10 * s, ty - 28 * s);
    ctx.lineTo(tx + 15 * s, ty - 10 * s);
    ctx.lineTo(tx + 5 * s, ty - 12 * s);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(200,230,255,0.5)';
  for (let i = 0; i < 8; i++) {
    const ix = (i * 110 + 20) % w;
    const iy = h * 0.66 + (i % 3) * 8;
    ctx.beginPath();
    ctx.moveTo(ix, iy);
    ctx.lineTo(ix + 3, iy - 12 - (i % 2) * 6);
    ctx.lineTo(ix + 6, iy);
    ctx.closePath();
    ctx.fill();
  }
}

export function drawOceanBackground(ctx, w, h, t) {
  skyGradient(ctx, w, h, [[0, '#2a7ad0'], [0.5, '#6ab0e8'], [1, '#a8d8f0']]);
  sun(ctx, w * 0.85, h * 0.18, 24, t);
  clouds(ctx, w, h, t, '255,255,255', 3);
  ctx.fillStyle = '#1a5a9a';
  ctx.fillRect(0, h * 0.62, w, h * 0.38);
  const og = ctx.createLinearGradient(0, h * 0.62, 0, h);
  og.addColorStop(0, '#2a6aa8');
  og.addColorStop(1, '#123a68');
  ctx.fillStyle = og;
  ctx.fillRect(0, h * 0.62, w, h * 0.38);
  for (let i = 0; i < 5; i++) {
    const wy = h * 0.62 + i * 10;
    const phase = t * (1.5 + i * 0.4);
    ctx.fillStyle = `rgba(255,255,255,${0.28 - i * 0.05})`;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 10) {
      const yy = wy + Math.sin(x * 0.03 + phase + i) * 5;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
  }
  for (let i = 0; i < 30; i++) {
    const x = (i * 89 + t * 20) % w;
    const y = h * 0.66 + ((i * 47 + t * 10) % (h * 0.3));
    const a = 0.15 + (i % 5) * 0.04;
    const tw = Math.sin(t * 3 + i) * 3;
    ctx.fillStyle = `rgba(200,235,255,${a})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 5 + (i % 3) * 2, 1.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#f0d8a0';
  ctx.beginPath();
  ctx.ellipse(w * 0.2, h * 0.58, 60, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a6b3f';
  ctx.beginPath();
  ctx.moveTo(w * 0.2 - 14, h * 0.56);
  ctx.lineTo(w * 0.2 + 2, h * 0.36);
  ctx.lineTo(w * 0.2 + 16, h * 0.56);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const bx = ((t * (30 + (i % 3) * 5) + i * 120) % (w + 80)) - 40;
    const by = h * 0.08 + (i % 4) * 12 + Math.sin(t * 3 + i) * 4;
    const flap = Math.sin(t * 10 + i) * 3;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx - 5, by - 4 - flap, bx - 10, by);
    ctx.quadraticCurveTo(bx - 5, by + 4 + flap, bx, by);
    ctx.quadraticCurveTo(bx + 5, by - 4 - flap, bx + 10, by);
    ctx.quadraticCurveTo(bx + 5, by + 4 + flap, bx, by);
    ctx.stroke();
  }
  const sx = ((t * 12) % (w + 160)) - 80;
  const sy = h * 0.66;
  ctx.fillStyle = '#7a4a2a';
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.lineTo(sx + 40, sy);
  ctx.lineTo(sx + 34, sy + 8);
  ctx.lineTo(sx + 6, sy + 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8e0d0';
  ctx.beginPath();
  ctx.moveTo(sx + 20, sy - 30);
  ctx.lineTo(sx + 20, sy);
  ctx.lineTo(sx + 26, sy - 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f0e8d8';
  ctx.beginPath();
  ctx.moveTo(sx + 6, sy - 6);
  ctx.lineTo(sx + 20, sy - 20);
  ctx.lineTo(sx + 34, sy - 6);
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 3; i++) {
    const dx = ((t * 25 + i * 220) % (w + 100)) - 50;
    const dy = h * 0.7 + Math.sin(t * 3 + i) * 8;
    ctx.fillStyle = '#3a7ab0';
    ctx.beginPath();
    ctx.arc(dx, dy, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(dx + 4, dy);
    ctx.lineTo(dx + 10, dy - 5);
    ctx.lineTo(dx + 10, dy + 5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.beginPath();
    ctx.arc(dx - 2, dy - 2, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 2; i++) {
    const phase = (t * 0.4 + i * 0.5) % 1;
    const jump = Math.sin(phase * Math.PI);
    const dx = w * (0.25 + i * 0.4);
    const dy = h * 0.72 - jump * h * 0.12;
    const rot = (1 - jump) * 0.5 * (i === 0 ? 1 : -1);
    ctx.save();
    ctx.translate(dx, dy);
    ctx.rotate(rot);
    ctx.fillStyle = '#3a8ac0';
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(12, -2);
    ctx.lineTo(20, -6);
    ctx.lineTo(20, 3);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath();
    ctx.ellipse(0, -2, 9, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1a3a5a';
    ctx.beginPath();
    ctx.arc(10, 0, 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function drawThemeBackground(ctx, w, h, t, theme) {
  if (theme === 'grass') { drawGrassBackground(ctx, w, h, t); return; }
  if (theme === 'fire') { drawFireBackground(ctx, w, h, t); return; }
  if (theme === 'ice') { drawIceBackground(ctx, w, h, t); return; }
  if (theme === 'ocean') { drawOceanBackground(ctx, w, h, t); return; }
  drawSky(ctx, w, h, t);
  drawMountains(ctx, w, h, h * 0.5, 'rgba(214,160,105,0.4)', t);
  drawAtmosphericMist(ctx, w, h, h * 0.52, h * 0.08, 0.35, t);
  drawPyramids(ctx, w, h, h * 0.58, 'rgba(200,145,85,0.5)', t);
  drawAtmosphericMist(ctx, w, h, h * 0.6, h * 0.06, 0.28, t);
  drawRocks(ctx, w, h, h * 0.66, 'rgba(175,122,65,0.55)', t);
  drawCacti(ctx, w, h, h * 0.7, 'rgba(155,108,58,0.6)', t);
  drawDeadTrees(ctx, w, h, h * 0.72, t);
  drawDunes3D(ctx, w, h, t);
  drawOasis(ctx, w, h, h * 0.72, t);
  drawCamels(ctx, w, h, h * 0.74, t);
  drawHeatHaze(ctx, w, h, t);
  drawSandstorm(ctx, w, h, t);
  drawDust(ctx, w, h, t);
  const sunset = ctx.createRadialGradient(w * 0.8, h * 0.28, 40, w * 0.8, h * 0.28, w * 0.9);
  sunset.addColorStop(0, 'rgba(255,190,110,0)');
  sunset.addColorStop(0.5, 'rgba(255,170,90,0.06)');
  sunset.addColorStop(1, 'rgba(255,150,70,0.14)');
  ctx.fillStyle = sunset;
  ctx.fillRect(0, 0, w, h);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

const BLOCK_COLORS = {
  desert: { top: '#c89a5c', side: '#a3763f', crumbleTop: '#a87d43', crumbleSide: '#8a5f32', speck: 'rgba(90,60,25,0.18)' },
  grass: { top: '#7ac85a', side: '#4e8a38', crumbleTop: '#5aa83f', crumbleSide: '#3e6e2a', speck: 'rgba(40,80,25,0.2)' },
  fire: { top: '#8a4a3a', side: '#5a2a20', crumbleTop: '#6a3a2a', crumbleSide: '#4a2018', speck: 'rgba(40,10,5,0.25)' },
  ice: { top: '#a8d8f0', side: '#6a9ac0', crumbleTop: '#88c0e0', crumbleSide: '#5a88a8', speck: 'rgba(40,70,100,0.2)' },
  ocean: { top: '#c0b080', side: '#8a7a50', crumbleTop: '#a09060', crumbleSide: '#706040', speck: 'rgba(50,50,30,0.2)' },
};

export function drawBlock(ctx, x, y, size, crumble, t, theme = 'desert') {
  const c = BLOCK_COLORS[theme] ?? BLOCK_COLORS.desert;
  const top = crumble ? c.crumbleTop : c.top;
  const side = crumble ? c.crumbleSide : c.side;
  const g = ctx.createLinearGradient(0, y, 0, y + size);
  g.addColorStop(0, top);
  g.addColorStop(1, side);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, size, size);
  ctx.fillStyle = crumble ? 'rgba(0,0,0,0.25)' : 'rgba(255,255,255,0.28)';
  ctx.fillRect(x, y, size, 3);
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.fillRect(x, y + size - 3, size, 3);
  ctx.strokeStyle = 'rgba(0,0,0,0.15)';
  ctx.strokeRect(x + 0.5, y + 0.5, size - 1, size - 1);
  if (!crumble) {
    ctx.fillStyle = c.speck;
    ctx.fillRect(x + 6, y + 10, 3, 3);
    ctx.fillRect(x + size - 12, y + 16, 3, 3);
    ctx.fillRect(x + 14, y + size - 10, 3, 3);
    ctx.strokeStyle = 'rgba(120,85,40,0.25)';
    ctx.beginPath();
    ctx.moveTo(x + 3, y + 14);
    ctx.lineTo(x + 10, y + 18);
    ctx.lineTo(x + 6, y + 24);
    ctx.stroke();
  } else {
    ctx.strokeStyle = 'rgba(60,40,20,0.5)';
    ctx.beginPath();
    ctx.moveTo(x + 6, y + 6);
    ctx.lineTo(x + 14, y + 12);
    ctx.lineTo(x + 10, y + 20);
    ctx.lineTo(x + 18, y + 26);
    ctx.stroke();
  }
}

export function drawCoin(ctx, x, y, size, t) {
  const cx = x + size / 2, cy = y + size / 2;
  const r = size * 0.32;
  const wobble = Math.sin(t * 4) * r * 0.4;
  ctx.save();
  ctx.translate(cx + wobble, cy);
  ctx.scale(0.5 + Math.abs(Math.cos(t * 4)) * 0.5, 1);
  ctx.shadowColor = '#ffd24a';
  ctx.shadowBlur = 8;
  const g = ctx.createRadialGradient(0, -r * 0.4, r * 0.2, 0, 0, r);
  g.addColorStop(0, '#fff8d0');
  g.addColorStop(0.55, '#ffd24a');
  g.addColorStop(1, '#d99a1b');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#c89018';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(-r * 0.3, -r * 0.35, r * 0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawHeart(ctx, x, y, size, t) {
  const cx = x + size / 2, cy = y + size / 2;
  const s = size * 0.28;
  const beat = 1 + Math.sin(t * 6) * 0.08;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(beat, beat);
  ctx.shadowColor = '#ff5a72';
  ctx.shadowBlur = 10;
  const g = ctx.createRadialGradient(0, -s * 0.3, s * 0.1, 0, 0, s * 1.4);
  g.addColorStop(0, '#ff9db0');
  g.addColorStop(1, '#d32f45');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, s);
  ctx.bezierCurveTo(-s * 1.4, -s * 0.2, -s * 0.7, -s * 1.4, 0, -s * 0.5);
  ctx.bezierCurveTo(s * 0.7, -s * 1.4, s * 1.4, -s * 0.2, 0, s);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.beginPath();
  ctx.arc(-s * 0.4, -s * 0.45, s * 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(160,20,40,0.4)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
}

export function drawPowerup(ctx, x, y, size, kind, t) {
  const cx = x + size / 2, cy = y + size / 2;
  const glow = 0.5 + Math.sin(t * 5) * 0.2;
  const r = size * 0.3;
  const colors = {
    invincible: ['#b3a4ff', '#5b4bc4'],
    big: ['#8cf0b0', '#1f8f4d'],
  };
  const [c1, c2] = colors[kind];
  ctx.save();
  ctx.shadowColor = c1;
  ctx.shadowBlur = 10 * glow;
  const g = ctx.createRadialGradient(cx, cy - r * 0.3, r * 0.1, cx, cy, r);
  g.addColorStop(0, c1);
  g.addColorStop(1, c2);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#fff';
  ctx.font = `bold ${r}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(kind === 'invincible' ? '★' : '▲', cx, cy + 1);
  ctx.restore();
}

export function drawSpike(ctx, x, y, w, h) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#9aa3ad');
  g.addColorStop(1, '#4a525b');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x + 2, y + h);
  ctx.lineTo(x + w / 2, y);
  ctx.lineTo(x + w - 2, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2 + 3, y + h * 0.4);
  ctx.lineTo(x + w / 2 - 3, y + h * 0.4);
  ctx.closePath();
  ctx.fill();
}

const ENEMY_COLORS = {
  desert: { normal: ['#ff8a7a', '#b02618'], runner: ['#f9a825', '#c17900'], flyer: ['#8e44ad', '#c39bd3'] },
  grass: { normal: ['#6ab04c', '#3e7a28'], runner: ['#e8823a', '#b05a1e'], flyer: ['#3aa0a0', '#8ad0c8'] },
  fire: { normal: ['#ff6b35', '#b02a10'], runner: ['#ffa500', '#c47000'], flyer: ['#d04030', '#f0a080'] },
  ice: { normal: ['#6aa8e8', '#3068a8'], runner: ['#8ac8f0', '#4a80b0'], flyer: ['#c080f0', '#e0b8f8'] },
  ocean: { normal: ['#4ab8d8', '#1e6a88'], runner: ['#e8b050', '#a87820'], flyer: ['#50b0e0', '#a0d8f0'] },
};

export function drawEnemy(ctx, x, y, w, h, t, type = 'normal', theme = 'desert', opts = {}) {
  const cx = x + w / 2, cy = y + h / 2;
  const colors = ENEMY_COLORS[theme] ?? ENEMY_COLORS.desert;

  if (type === 'turtle') {
    const { shell = false, kicked = false } = opts;
    ctx.save();
    ctx.translate(cx, cy);
    if (shell) {
      ctx.fillStyle = '#3a8a30';
      ctx.beginPath();
      ctx.ellipse(0, 0, h * 0.4, h * 0.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1e4a18';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.strokeStyle = '#5aba48';
      ctx.lineWidth = 2;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 4, -h * 0.24);
        ctx.lineTo(i * 4, h * 0.24);
        ctx.stroke();
      }
      if (kicked) {
        ctx.fillStyle = 'rgba(255,255,255,0.4)';
        ctx.beginPath();
        ctx.arc(-h * 0.1, -h * 0.1, h * 0.1, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.fillStyle = '#4ac840';
      ctx.beginPath();
      ctx.ellipse(0, 0, h * 0.4, h * 0.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#2e6e24';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#2e6e24';
      ctx.beginPath();
      ctx.arc(-h * 0.12, 0, h * 0.28, Math.PI * 0.6, Math.PI * 1.4);
      ctx.fill();
      ctx.fillStyle = '#f0d060';
      ctx.beginPath();
      ctx.arc(h * 0.12, 0, h * 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#222';
      ctx.beginPath();
      ctx.arc(h * 0.16, -h * 0.04, h * 0.04, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(h * 0.17, -h * 0.05, h * 0.015, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f8e0a0';
      ctx.beginPath();
      ctx.ellipse(-h * 0.12, h * 0.1, h * 0.16, h * 0.1, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (type === 'flyer') {
    const flap = Math.sin(t * 14) * 0.5;
    const [fc, fw] = colors.flyer;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = fc;
    ctx.beginPath();
    ctx.ellipse(0, 0, h * 0.34, h * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = fw;
    ctx.beginPath();
    ctx.ellipse(-h * 0.34, -h * 0.08, h * 0.22, h * 0.12, flap, 0, Math.PI * 2);
    ctx.ellipse(h * 0.34, -h * 0.08, h * 0.22, h * 0.12, -flap, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(-h * 0.12, -h * 0.06, h * 0.09, 0, Math.PI * 2);
    ctx.arc(h * 0.12, -h * 0.06, h * 0.09, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#222';
    ctx.beginPath();
    ctx.arc(-h * 0.12, -h * 0.06, h * 0.04, 0, Math.PI * 2);
    ctx.arc(h * 0.12, -h * 0.06, h * 0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  const bodyColor = type === 'runner' ? colors.runner : colors.normal;
  const squish = 1 + Math.sin(t * 8) * 0.06;
  ctx.save();
  ctx.translate(cx, cy + h * 0.1);
  ctx.scale(1 / squish, squish);
  const tailWag = Math.sin(t * 6) * 0.3;
  const tailColor = type === 'runner' ? colors.runner[1] : colors.normal[1];
  ctx.strokeStyle = tailColor;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(h * 0.32, h * 0.2);
  ctx.quadraticCurveTo(h * 0.52, h * 0.3 + tailWag * 10, h * 0.5, h * 0.12 + tailWag * 6);
  ctx.stroke();
  ctx.fillStyle = tailColor;
  ctx.beginPath();
  ctx.moveTo(h * 0.5, h * 0.12 + tailWag * 6);
  ctx.lineTo(h * 0.6, h * 0.08 + tailWag * 6);
  ctx.lineTo(h * 0.5, h * 0.02 + tailWag * 6);
  ctx.closePath();
  ctx.fill();

  const body = ctx.createRadialGradient(-h * 0.1, -h * 0.25, h * 0.1, 0, 0, h * 0.7);
  body.addColorStop(0, bodyColor[0]);
  body.addColorStop(1, bodyColor[1]);
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(-h * 0.42, h * 0.12);
  ctx.quadraticCurveTo(-h * 0.45, -h * 0.3, 0, -h * 0.42);
  ctx.quadraticCurveTo(h * 0.45, -h * 0.3, h * 0.42, h * 0.12);
  ctx.quadraticCurveTo(h * 0.36, h * 0.42, 0, h * 0.42);
  ctx.quadraticCurveTo(-h * 0.36, h * 0.42, -h * 0.42, h * 0.12);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = bodyColor[0];
  ctx.beginPath();
  ctx.moveTo(-h * 0.3, -h * 0.32);
  ctx.lineTo(-h * 0.42, -h * 0.5);
  ctx.lineTo(-h * 0.18, -h * 0.38);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(h * 0.3, -h * 0.32);
  ctx.lineTo(h * 0.42, -h * 0.5);
  ctx.lineTo(h * 0.18, -h * 0.38);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  ctx.beginPath();
  ctx.ellipse(-h * 0.16, -h * 0.28, h * 0.12, h * 0.06, -0.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(-h * 0.16, -h * 0.04, h * 0.13, 0, Math.PI * 2);
  ctx.arc(h * 0.16, -h * 0.04, h * 0.13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(-h * 0.16, -h * 0.03, h * 0.06, 0, Math.PI * 2);
  ctx.arc(h * 0.16, -h * 0.03, h * 0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(-h * 0.18, -h * 0.06, h * 0.02, 0, Math.PI * 2);
  ctx.arc(h * 0.14, -h * 0.06, h * 0.02, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.moveTo(-h * 0.08, h * 0.22);
  ctx.lineTo(-h * 0.05, h * 0.3);
  ctx.lineTo(-h * 0.02, h * 0.22);
  ctx.lineTo(h * 0.0, h * 0.3);
  ctx.lineTo(h * 0.04, h * 0.22);
  ctx.lineTo(h * 0.07, h * 0.3);
  ctx.lineTo(h * 0.1, h * 0.22);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#7a1408';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = bodyColor[1];
  ctx.beginPath();
  ctx.ellipse(-h * 0.2, h * 0.44, h * 0.1, h * 0.1, 0, 0, Math.PI * 2);
  ctx.ellipse(h * 0.2, h * 0.44, h * 0.1, h * 0.1, 0, 0, Math.PI * 2);
  ctx.fill();
  if (type === 'runner') {
    const run = Math.sin(t * 16) * 3;
    ctx.fillStyle = bodyColor[1];
    ctx.fillRect(-h * 0.32, h * 0.44 + run, h * 0.1, h * 0.14);
    ctx.fillRect(h * 0.2, h * 0.44 - run, h * 0.1, h * 0.14);
  }
  ctx.restore();
}

export function drawPlayer(ctx, x, y, w, h, t, opts = {}) {
  const { big = false, invincible = false, moving = false, vy = 0, onGround = false, crouching = false, dashing = false } = opts;
  const cx = x + w / 2;
  const top = y;
  const bottom = y + h;
  const walk = moving && onGround ? Math.sin(t * 14) : 0;
  const rising = !onGround && vy < -50;
  const falling = !onGround && vy > 50;

  if (invincible) {
    ctx.save();
    ctx.shadowColor = '#b3a4ff';
    ctx.shadowBlur = 14 + Math.sin(t * 8) * 6;
  }

  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath();
  ctx.ellipse(cx, bottom - 1, w * (crouching ? 0.6 : 0.55), 4, 0, 0, Math.PI * 2);
  ctx.fill();

  const legSwing = walk * 6;
  if (crouching) {
    ctx.fillStyle = '#4a90d9';
    ctx.beginPath();
    ctx.ellipse(cx - w * 0.26, bottom - 2, w * 0.2, 6, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + w * 0.26, bottom - 2, w * 0.2, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#4a90d9';
    ctx.beginPath();
    ctx.ellipse(cx - w * 0.18, bottom - 2, w * 0.2, 6, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + w * 0.18 + legSwing, bottom - 2, w * 0.2, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2f5d8a';
    ctx.beginPath();
    ctx.ellipse(cx - w * 0.18, bottom - 1, w * 0.2, 5, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + w * 0.18 + legSwing, bottom - 1, w * 0.2, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const bodyTop = top + h * (crouching ? 0.5 : 0.3);
  const bodyH = h * (crouching ? 0.35 : 0.55);
  const bodyG = ctx.createLinearGradient(0, bodyTop, 0, bodyTop + bodyH);
  bodyG.addColorStop(0, '#f2b45c');
  bodyG.addColorStop(1, '#d98a30');
  ctx.fillStyle = bodyG;
  roundRect(ctx, cx - w * 0.32, bodyTop, w * 0.64, bodyH, 5);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.2)';
  ctx.stroke();
  ctx.fillStyle = '#c0601a';
  ctx.fillRect(cx - w * 0.32, bodyTop + bodyH * 0.55, w * 0.64, h * 0.08);

  const faceY = bodyTop + h * 0.02;
  ctx.fillStyle = '#f2d8a0';
  ctx.beginPath();
  ctx.arc(cx, faceY, w * 0.28, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#e8897a';
  ctx.beginPath();
  ctx.arc(cx - w * 0.2, faceY + h * 0.02, w * 0.06, 0, Math.PI * 2);
  ctx.arc(cx + w * 0.2, faceY + h * 0.02, w * 0.06, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#5b3a1e';
  ctx.beginPath();
  ctx.arc(cx - w * 0.1, faceY - h * 0.02, w * 0.06, 0, Math.PI * 2);
  ctx.arc(cx + w * 0.1, faceY - h * 0.02, w * 0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(cx - w * 0.12, faceY - h * 0.04, w * 0.02, 0, Math.PI * 2);
  ctx.arc(cx + w * 0.08, faceY - h * 0.04, w * 0.02, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#d17a3a';
  ctx.beginPath();
  ctx.arc(cx, faceY - h * 0.1, w * 0.05, 0, Math.PI * 2);
  ctx.fill();

  const hatTop = top + h * (crouching ? 0.36 : 0.22);
  const hatG = ctx.createLinearGradient(0, top, 0, hatTop + h * 0.1);
  hatG.addColorStop(0, '#e74c3c');
  hatG.addColorStop(1, '#a93226');
  ctx.fillStyle = hatG;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.44, hatTop + h * 0.06);
  ctx.lineTo(cx + w * 0.44, hatTop + h * 0.06);
  ctx.lineTo(cx, top - h * 0.04);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c0392b';
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.34, hatTop + h * 0.04);
  ctx.lineTo(cx + w * 0.34, hatTop + h * 0.04);
  ctx.lineTo(cx, top + h * 0.02);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(cx, top + h * 0.02, w * 0.07, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e74c3c';
  ctx.font = `bold ${w * 0.08}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('M', cx, top + h * 0.025);

  const armSwing = walk * 0.5;
  ctx.strokeStyle = '#e8a040';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  if (rising) {
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.28, bodyTop + h * 0.14);
    ctx.lineTo(cx - w * 0.5, bodyTop - h * 0.02);
    ctx.moveTo(cx + w * 0.28, bodyTop + h * 0.14);
    ctx.lineTo(cx + w * 0.5, bodyTop - h * 0.02);
    ctx.stroke();
  } else if (falling) {
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.28, bodyTop + h * 0.14);
    ctx.lineTo(cx - w * 0.52, bodyTop + h * 0.08);
    ctx.moveTo(cx + w * 0.28, bodyTop + h * 0.14);
    ctx.lineTo(cx + w * 0.52, bodyTop + h * 0.08);
    ctx.stroke();
  } else if (dashing) {
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.28, bodyTop + h * 0.14);
    ctx.lineTo(cx - w * 0.5, bodyTop + h * 0.3);
    ctx.moveTo(cx + w * 0.28, bodyTop + h * 0.14);
    ctx.lineTo(cx + w * 0.5, bodyTop + h * 0.3);
    ctx.stroke();
  } else if (crouching) {
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.28, bodyTop + h * 0.1);
    ctx.lineTo(cx - w * 0.4, bodyTop + h * 0.22);
    ctx.moveTo(cx + w * 0.28, bodyTop + h * 0.1);
    ctx.lineTo(cx + w * 0.4, bodyTop + h * 0.22);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.28, bodyTop + h * 0.14);
    ctx.lineTo(cx - w * 0.44, bodyTop + h * 0.28 + armSwing * 6);
    ctx.moveTo(cx + w * 0.28, bodyTop + h * 0.14);
    ctx.lineTo(cx + w * 0.44, bodyTop + h * 0.28 - armSwing * 6);
    ctx.stroke();
  }
  ctx.fillStyle = '#f2d8a0';
  ctx.beginPath();
  ctx.arc(cx - w * 0.44, bodyTop + h * 0.28 + armSwing * 6, 3, 0, Math.PI * 2);
  ctx.arc(cx + w * 0.44, bodyTop + h * 0.28 - armSwing * 6, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(cx - w * 0.44, bodyTop + h * 0.28 + armSwing * 6, 4, 0, Math.PI * 2);
  ctx.arc(cx + w * 0.44, bodyTop + h * 0.28 - armSwing * 6, 4, 0, Math.PI * 2);
  ctx.fill();

  if (invincible) ctx.restore();
}

export function drawGate(ctx, x, y, size, t) {
  const cx = x + size / 2;
  const topY = y;
  const glow = 0.5 + Math.sin(t * 4) * 0.3;

  ctx.fillStyle = '#7a5c34';
  ctx.fillRect(x + 2, topY + size * 0.3, size * 0.14, size * 0.7);
  ctx.fillRect(x + size - 2 - size * 0.14, topY + size * 0.3, size * 0.14, size * 0.7);

  ctx.fillStyle = '#9a7a48';
  ctx.fillRect(x + size * 0.14, topY + size * 0.22, size * 0.72, size * 0.16);

  ctx.save();
  ctx.shadowColor = '#ffd24a';
  ctx.shadowBlur = 14 * glow;
  const g = ctx.createLinearGradient(0, topY + size * 0.38, 0, topY + size);
  g.addColorStop(0, '#fff3b0');
  g.addColorStop(1, '#ffb52e');
  ctx.fillStyle = g;
  ctx.fillRect(x + size * 0.14, topY + size * 0.38, size * 0.72, size * 0.62);
  ctx.restore();

  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + size * 0.2, topY + size * 0.44, size * 0.6, size * 0.5);

  const p = (t * 40) % size;
  for (let i = 0; i < 3; i++) {
    const py = topY + size * 0.4 + ((p + i * size * 0.3) % size);
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.beginPath();
    ctx.arc(cx, py, 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawBouncePad(ctx, x, y, size, t) {
  const cx = x + size / 2;
  const base = y + size * 0.75;
  const bounce = Math.sin(t * 6) * 3;
  const g = ctx.createLinearGradient(0, base - 6, 0, base + 6);
  g.addColorStop(0, '#5dce6b');
  g.addColorStop(1, '#1e7a33');
  ctx.fillStyle = g;
  ctx.fillRect(x + size * 0.12, base - 4 + bounce, size * 0.76, 8);
  ctx.fillStyle = '#2f9e44';
  ctx.fillRect(x + size * 0.2, base - 10 + bounce, size * 0.6, 6);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 10px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('⬆', cx, base - 12 + bounce);
}

export function drawTrampoline(ctx, x, y, size, t) {
  const cx = x + size / 2;
  const base = y + size * 0.8;
  const stretch = Math.sin(t * 5) * 4;
  ctx.fillStyle = '#2b6cb0';
  ctx.fillRect(x + size * 0.08, base - 2, size * 0.84, 10);
  ctx.strokeStyle = '#1a4a80';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(x + size * 0.14 + i * size * 0.28, base - 2);
    ctx.lineTo(x + size * 0.14 + i * size * 0.28, base + 8);
    ctx.stroke();
  }
  ctx.fillStyle = '#63b3ed';
  ctx.beginPath();
  ctx.ellipse(cx, base - 4 + stretch, size * 0.36, 5, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function drawPlatform(ctx, x, y, w, h) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#c89a5c');
  g.addColorStop(1, '#8a5f32');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  ctx.fillRect(x, y, w, 3);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
}

export function drawPortal(ctx, x, y, size, t, color) {
  const cx = x + size / 2, cy = y + size / 2;
  const r = size * 0.4;
  const pulse = 1 + Math.sin(t * 4) * 0.1;
  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = 14;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, r * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = color + '55';
  ctx.beginPath();
  ctx.arc(cx, cy, r * pulse * 0.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawShoe(ctx, x, y, size, t) {
  const cx = x + size / 2, cy = y + size / 2;
  ctx.save();
  ctx.shadowColor = '#ffd24a';
  ctx.shadowBlur = 8;
  ctx.fillStyle = '#ffb52e';
  ctx.beginPath();
  ctx.ellipse(cx, cy, size * 0.3, size * 0.16, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(cx - size * 0.1, cy - size * 0.1, size * 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#7a5c1e';
  ctx.font = 'bold 9px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('跳', cx, cy + size * 0.28);
}

export function drawFan(ctx, x, y, size, t) {
  const cx = x + size / 2, cy = y + size / 2;
  const spin = t * 12;
  ctx.fillStyle = '#5a6b7a';
  ctx.fillRect(x + size * 0.12, cy, size * 0.76, size * 0.2);
  ctx.strokeStyle = '#aab';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.28, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#cde';
  for (let i = 0; i < 3; i++) {
    const a = spin + i * Math.PI * 2 / 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * size * 0.25, cy + Math.sin(a) * size * 0.25);
    ctx.lineTo(cx + Math.cos(a + 0.5) * size * 0.25, cy + Math.sin(a + 0.5) * size * 0.25);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(200,230,255,0.5)';
  for (let i = 0; i < 3; i++) {
    const bx = cx - size * 0.2 + i * size * 0.2;
    const by = cy - size * 0.3 - ((t * 30 + i * 10) % (size * 0.4));
    ctx.beginPath();
    ctx.arc(bx, by, 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawBoost(ctx, x, y, size, t) {
  const cx = x + size / 2, cy = y + size / 2;
  ctx.fillStyle = '#2ecc71';
  ctx.fillRect(x, y + size * 0.3, size, size * 0.4);
  ctx.fillStyle = '#fff';
  for (let i = 0; i < 3; i++) {
    const bx = x + size * 0.2 + ((t * 60 + i * size * 0.25) % (size * 0.6));
    ctx.beginPath();
    ctx.moveTo(bx, cy);
    ctx.lineTo(bx - 6, cy - 4);
    ctx.lineTo(bx - 6, cy + 4);
    ctx.closePath();
    ctx.fill();
  }
}

export function drawIce(ctx, x, y, size, t) {
  const g = ctx.createLinearGradient(0, y, 0, y + size);
  g.addColorStop(0, '#e8f7ff');
  g.addColorStop(1, '#a8d8f0');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, size, size);
  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x + size * 0.2, y + size * 0.3);
  ctx.lineTo(x + size * 0.6, y + size * 0.7);
  ctx.moveTo(x + size * 0.5, y + size * 0.2);
  ctx.lineTo(x + size * 0.75, y + size * 0.4);
  ctx.stroke();
}

export function drawFlicker(ctx, x, y, size, t) {
  const alpha = 0.4 + Math.abs(Math.sin(t * 6)) * 0.5;
  ctx.fillStyle = `rgba(150,120,200,${alpha})`;
  ctx.fillRect(x, y, size, size);
  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.strokeRect(x + 1, y + 1, size - 2, size - 2);
}

export function drawShieldIcon(ctx, x, y, size, t) {
  const cx = x + size / 2, cy = y + size / 2;
  ctx.save();
  ctx.shadowColor = '#5bc0ff';
  ctx.shadowBlur = 8;
  ctx.fillStyle = '#3aa5e0';
  ctx.beginPath();
  ctx.moveTo(cx, cy - size * 0.28);
  ctx.lineTo(cx + size * 0.24, cy - size * 0.14);
  ctx.lineTo(cx + size * 0.24, cy + size * 0.06);
  ctx.quadraticCurveTo(cx + size * 0.24, cy + size * 0.3, cx, cy + size * 0.34);
  ctx.quadraticCurveTo(cx - size * 0.24, cy + size * 0.3, cx - size * 0.24, cy + size * 0.06);
  ctx.lineTo(cx - size * 0.24, cy - size * 0.14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawMagnetIcon(ctx, x, y, size, t) {
  const cx = x + size / 2, cy = y + size / 2;
  ctx.save();
  ctx.shadowColor = '#ff6b6b';
  ctx.shadowBlur = 8;
  ctx.strokeStyle = '#e04a4a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx - size * 0.14, cy - size * 0.05, size * 0.18, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx + size * 0.14, cy - size * 0.05, size * 0.18, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#e04a4a';
  ctx.fillRect(cx - size * 0.18, cy - size * 0.1, size * 0.36, size * 0.18);
  ctx.restore();
}

export function drawDashIcon(ctx, x, y, size, t) {
  const cx = x + size / 2, cy = y + size / 2;
  ctx.save();
  ctx.shadowColor = '#ffd24a';
  ctx.shadowBlur = 10;
  ctx.fillStyle = '#ffb52e';
  ctx.beginPath();
  ctx.moveTo(cx - size * 0.3, cy - size * 0.15);
  ctx.lineTo(cx + size * 0.3, cy - size * 0.15);
  ctx.lineTo(cx, cy - size * 0.3);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('>', cx + size * 0.06, cy + size * 0.14);
  ctx.restore();
}

export function drawPendulum(ctx, x, y, w, h, t, cx, cy) {
  ctx.strokeStyle = 'rgba(120,90,50,0.8)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(x + w / 2, y + h / 2);
  ctx.stroke();
  const g = ctx.createRadialGradient(x + w / 2, y + h / 2, 2, x + w / 2, y + h / 2, w * 0.6);
  g.addColorStop(0, '#8a6b3f');
  g.addColorStop(1, '#4a3520');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x + w / 2, y + h / 2, w * 0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3a2412';
  ctx.lineWidth = 2;
  ctx.stroke();
}

export function drawRoller(ctx, x, y, size, t) {
  const cx = x + size / 2, cy = y + size / 2;
  const rot = t * 4;
  const R = size * 0.4;
  const g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.2, cx, cy, R);
  g.addColorStop(0, '#d9a860');
  g.addColorStop(1, '#7a4f22');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#4a3014';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const a = rot + i * Math.PI * 2 / 5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
    ctx.stroke();
  }
  ctx.fillStyle = '#3a2412';
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.28, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2d8a0';
  ctx.beginPath();
  ctx.arc(cx, cy, R * 0.12, 0, Math.PI * 2);
  ctx.fill();
}

export function drawQuestionBlock(ctx, x, y, size, t) {
  const g = ctx.createLinearGradient(0, y, 0, y + size);
  g.addColorStop(0, '#f8c848');
  g.addColorStop(1, '#d89820');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, size, size);
  ctx.strokeStyle = '#8a5a10';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, size - 2, size - 2);
  ctx.fillStyle = '#8a5a10';
  ctx.fillRect(x + 2, y + 2, size - 4, 3);
  ctx.fillRect(x + 2, y + size - 5, size - 4, 3);
  ctx.fillRect(x + 2, y + 2, 3, size - 4);
  ctx.fillRect(x + size - 5, y + 2, 3, size - 4);
  const bounce = Math.sin(t * 4) * 2;
  ctx.fillStyle = '#fff';
  ctx.font = `bold ${size * 0.6}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('?', x + size / 2, y + size / 2 + bounce);
}

export function drawUsedBlock(ctx, x, y, size) {
  ctx.fillStyle = '#9a8a6a';
  ctx.fillRect(x, y, size, size);
  ctx.strokeStyle = '#6a5a40';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, size - 2, size - 2);
  ctx.fillStyle = '#7a6a4a';
  ctx.fillRect(x + 4, y + 4, 4, 4);
  ctx.fillRect(x + size - 8, y + size - 8, 4, 4);
}

export function drawBrick(ctx, x, y, size) {
  ctx.fillStyle = '#c07030';
  ctx.fillRect(x, y, size, size);
  ctx.strokeStyle = '#8a4a20';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + 0.5, y + 0.5, size - 1, size - 1);
  ctx.strokeStyle = '#8a4a20';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y + size / 2);
  ctx.lineTo(x + size, y + size / 2);
  ctx.moveTo(x + size / 2, y);
  ctx.lineTo(x + size / 2, y + size / 2);
  ctx.moveTo(x + size / 4, y + size / 2);
  ctx.lineTo(x + size / 4, y + size);
  ctx.moveTo(x + size * 3 / 4, y + size / 2);
  ctx.lineTo(x + size * 3 / 4, y + size);
  ctx.stroke();
}

export function drawCoinBrick(ctx, x, y, size, t) {
  const g = ctx.createLinearGradient(0, y, 0, y + size);
  g.addColorStop(0, '#f0d060');
  g.addColorStop(1, '#c89828');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, size, size);
  ctx.strokeStyle = '#8a6a10';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, size - 2, size - 2);
  const r = size * 0.22;
  const cx = x + size / 2, cy = y + size / 2;
  ctx.fillStyle = '#ffd24a';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(cx - r * 0.3, cy - r * 0.3, r * 0.3, 0, Math.PI * 2);
  ctx.fill();
}

export function drawHiddenBlock(ctx, x, y, size, t) {
  const a = 0.25 + Math.abs(Math.sin(t * 3)) * 0.2;
  ctx.strokeStyle = `rgba(200,200,200,${a})`;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + 2, y + 2, size - 4, size - 4);
}

export function drawPipe(ctx, x, y, w, h) {
  const g = ctx.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, '#3a8a30');
  g.addColorStop(0.4, '#5aba48');
  g.addColorStop(0.6, '#2e6e24');
  g.addColorStop(1, '#1e4a18');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#1e4a18';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.fillStyle = '#4ac840';
  ctx.fillRect(x, y, w, h * 0.28);
  ctx.strokeStyle = '#2e6e24';
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h * 0.28);
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h * 0.14, w * 0.3, 3, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function drawGeyser(ctx, x, y, size, t, erupting) {
  const cx = x + size / 2;
  const base = y + size;
  ctx.fillStyle = '#8a6b3f';
  ctx.fillRect(x + size * 0.25, base - size * 0.2, size * 0.5, size * 0.2);
  if (erupting) {
    const h = size * 1.6 + Math.sin(t * 20) * size * 0.15;
    const g = ctx.createLinearGradient(0, base - h, 0, base);
    g.addColorStop(0, 'rgba(230,180,110,0.0)');
    g.addColorStop(1, 'rgba(214,160,90,0.9)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(cx - size * 0.3, base);
    ctx.lineTo(cx - size * 0.15, base - h);
    ctx.lineTo(cx + size * 0.15, base - h);
    ctx.lineTo(cx + size * 0.3, base);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(240,200,130,0.7)';
    for (let i = 0; i < 5; i++) {
      const py = base - ((t * 120 + i * 20) % h);
      ctx.beginPath();
      ctx.arc(cx + Math.sin(t * 10 + i) * 4, py, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.fillStyle = 'rgba(180,140,90,0.4)';
    ctx.beginPath();
    ctx.arc(cx, base - 3, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}
