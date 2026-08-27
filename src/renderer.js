import { TILE, GEYSER_CYCLE } from './constants.js';
import { CELL } from './level.js';
import {
  drawThemeBackground,
  drawBlock, drawCoin, drawHeart,
  drawPowerup, drawSpike, drawEnemy, drawPlayer, drawGate,
  drawBouncePad, drawTrampoline, drawPlatform, drawPortal,
  drawShoe, drawFan, drawBoost, drawIce, drawFlicker,
  drawShieldIcon, drawMagnetIcon, drawDashIcon, drawPendulum,
  drawRoller, drawGeyser,
  drawQuestionBlock, drawUsedBlock, drawBrick, drawCoinBrick, drawHiddenBlock, drawPipe,
} from './sprites.js';
import { drawParticles } from './particles.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function render(ctx, game, canvasW, canvasH, t, camX = 0, particles = null) {
  drawThemeBackground(ctx, canvasW, canvasH, t, game.level.theme);

  const { level, player } = game;

  for (let r = 0; r < level.height; r++) {
    for (let c = 0; c < level.width; c++) {
      const cell = level.grid[r][c];
      if (cell === CELL.EMPTY || cell === CELL.SPAWN) continue;
      const x = c * TILE - camX, y = r * TILE;
      if (cell === CELL.SOLID || cell === CELL.CRUMBLE) {
        drawBlock(ctx, x, y, TILE, cell === CELL.CRUMBLE, t, game.level.theme);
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
      } else if (cell === CELL.QUESTION) {
        drawQuestionBlock(ctx, x, y, TILE, t);
      } else if (cell === CELL.USED) {
        drawUsedBlock(ctx, x, y, TILE);
      } else if (cell === CELL.BRICK) {
        drawBrick(ctx, x, y, TILE);
      } else if (cell === CELL.COINBRICK) {
        drawCoinBrick(ctx, x, y, TILE, t);
      } else if (cell === CELL.HIDDEN) {
        drawHiddenBlock(ctx, x, y, TILE, t);
      } else if (cell === CELL.PIPE) {
        drawPipe(ctx, x, y, TILE, TILE);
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

  for (const p of level.pipes) {
    drawPipe(ctx, p.ax - camX, p.ay, p.w, p.h);
    drawPipe(ctx, p.bx - camX, p.by, p.w, p.h);
  }

  for (const p of level.pendulums) {
    drawPendulum(ctx, p.x - camX, p.y, p.w, p.h, t, p.cx - camX, p.cy);
  }

  for (const s of level.spikes) {
    drawSpike(ctx, s.x - camX, s.y, s.w, s.h);
  }

  for (const e of level.enemies) {
    if (e.dead) continue;
    drawEnemy(ctx, e.x - camX, e.y, e.w, e.h, t, e.type, game.level.theme, { shell: e.shell, kicked: e.kicked });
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
    crouching: player.crouching,
    dashing: game.dash > 0,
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

  ctx.fillStyle = 'rgba(40,25,10,0.55)';
  roundRect(ctx, 4, 4, 150, 66, 8);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,150,0.3)';
  ctx.lineWidth = 1;
  roundRect(ctx, 4, 4, 150, 66, 8);
  ctx.stroke();

  ctx.fillStyle = '#e84a5f';
  ctx.font = 'bold 15px monospace';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('♥', 12, 24);
  ctx.fillStyle = '#f5e6c8';
  ctx.fillText(`×${Math.max(0, game.lives)}`, 28, 24);
  ctx.fillStyle = '#ffd24a';
  ctx.beginPath();
  ctx.arc(17, 42, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f5e6c8';
  ctx.fillText(`×${game.coins}`, 28, 46);
  ctx.fillStyle = '#ffd24a';
  ctx.fillText(`分 ${game.score}`, 12, 62);

  ctx.fillStyle = '#f5e6c8';
  ctx.textAlign = 'right';
  ctx.fillText(`⏱ ${Math.ceil(game.timeLeft)}s`, canvasW - 12, 24);
  ctx.textAlign = 'left';

  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('王青杨 制作', canvasW - 12, canvasH - 8);
  ctx.textAlign = 'left';
}
