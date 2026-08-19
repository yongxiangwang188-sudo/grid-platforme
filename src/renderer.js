import { TILE, GEYSER_CYCLE } from './constants.js';
import { CELL } from './level.js';
import {
  drawSky, drawSandDune, drawMountains, drawCacti, drawDust,
  drawBlock, drawCoin, drawHeart,
  drawPowerup, drawSpike, drawEnemy, drawPlayer, drawGate,
  drawBouncePad, drawTrampoline, drawPlatform, drawPortal,
  drawShoe, drawFan, drawBoost, drawIce, drawFlicker,
  drawShieldIcon, drawMagnetIcon, drawDashIcon, drawPendulum,
  drawRoller, drawGeyser,
} from './sprites.js';
import { drawParticles } from './particles.js';

export function render(ctx, game, canvasW, canvasH, t, camX = 0, particles = null) {
  drawSky(ctx, canvasW, canvasH, t);
  drawMountains(ctx, canvasW, canvasH, canvasH * 0.58, 'rgba(196,140,80,0.4)', t);
  drawCacti(ctx, canvasW, canvasH, canvasH * 0.68, 'rgba(160,110,60,0.5)', t);
  drawSandDune(ctx, canvasW, canvasH, canvasH * 0.74, 10, 'rgba(168,112,58,0.6)', t);
  drawDust(ctx, canvasW, canvasH, t);

  const { level, player } = game;

  for (let r = 0; r < level.height; r++) {
    for (let c = 0; c < level.width; c++) {
      const cell = level.grid[r][c];
      if (cell === CELL.EMPTY || cell === CELL.SPAWN) continue;
      const x = c * TILE - camX, y = r * TILE;
      if (cell === CELL.SOLID || cell === CELL.CRUMBLE) {
        drawBlock(ctx, x, y, TILE, cell === CELL.CRUMBLE, t);
      } else if (cell === CELL.COIN) {
        drawCoin(ctx, x, y, TILE, t);
      } else if (cell === CELL.HEART) {
        drawHeart(ctx, x, y, TILE, t);
      } else if (cell === CELL.INVINCIBLE) {
        drawPowerup(ctx, x, y, TILE, 'invincible', t);
      } else if (cell === CELL.BIG) {
        drawPowerup(ctx, x, y, TILE, 'big', t);
      } else if (cell === CELL.EXIT) {
        drawGate(ctx, x, y, TILE, t);
      } else if (cell === CELL.BOUNCE) {
        drawBouncePad(ctx, x, y, TILE, t);
      } else if (cell === CELL.TRAMPOLINE) {
        drawTrampoline(ctx, x, y, TILE, t);
      } else if (cell === CELL.SHOE) {
        drawShoe(ctx, x, y, TILE, t);
      } else if (cell === CELL.FAN) {
        drawFan(ctx, x, y, TILE, t);
      } else if (cell === CELL.BOOST) {
        drawBoost(ctx, x, y, TILE, t);
      } else if (cell === CELL.ICE) {
        drawIce(ctx, x, y, TILE, t);
      } else if (cell === CELL.FLICKER) {
        drawFlicker(ctx, x, y, TILE, t);
      } else if (cell === CELL.SHIELD) {
        drawShieldIcon(ctx, x, y, TILE, t);
      } else if (cell === CELL.MAGNET) {
        drawMagnetIcon(ctx, x, y, TILE, t);
      } else if (cell === CELL.DASH) {
        drawDashIcon(ctx, x, y, TILE, t);
      } else if (cell === CELL.ROLLER) {
        drawRoller(ctx, x, y, TILE, t);
      } else if (cell === CELL.GEYSER) {
        const erupting = ((game.geyserClock ?? 0) % GEYSER_CYCLE) < GEYSER_CYCLE * 0.6;
        drawGeyser(ctx, x, y, TILE, t, erupting);
      }
    }
  }

  for (const p of level.platforms) {
    drawPlatform(ctx, p.x - camX, p.y, p.w, p.h);
  }

  for (const pt of level.portals) {
    drawPortal(ctx, pt.ax - camX, pt.ay, TILE, t, '#8a5cf6');
    drawPortal(ctx, pt.bx - camX, pt.by, TILE, t, '#f65ca8');
  }

  for (const p of level.pendulums) {
    drawPendulum(ctx, p.x - camX, p.y, p.w, p.h, t, p.cx - camX, p.cy);
  }

  for (const s of level.spikes) {
    drawSpike(ctx, s.x - camX, s.y, s.w, s.h);
  }

  for (const e of level.enemies) {
    if (e.dead) continue;
    drawEnemy(ctx, e.x - camX, e.y, e.w, e.h, t, e.type);
  }

  const big = game.big > 0;
  const pw = big ? player.w * 1.6 : player.w;
  const ph = big ? player.h * 1.6 : player.h;
  const px = player.x - (pw - player.w) / 2 - camX;
  const py = player.y - (ph - player.h) / 2;
  drawPlayer(ctx, px, py, pw, ph, t, {
    big,
    invincible: game.invincible > 0,
    moving: player.vx !== 0,
    vy: player.vy,
    onGround: player.onGround,
  });

  if (game.shield) {
    ctx.save();
    ctx.strokeStyle = '#5bc0ff';
    ctx.lineWidth = 2;
    ctx.shadowColor = '#5bc0ff';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(px + pw / 2, py + ph / 2, ph * 0.7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  if (particles) drawParticles(ctx, particles, camX);

  ctx.fillStyle = '#3a2412';
  ctx.font = 'bold 16px monospace';
  ctx.fillText(`命:${'♥'.repeat(Math.max(0, game.lives))}`, 8, 20);
  ctx.fillText(`金币:${game.coins}  分:${game.score}`, 8, 38);
  ctx.fillText(`时间:${Math.ceil(game.timeLeft)}s`, 8, 56);
}
