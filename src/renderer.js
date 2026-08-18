import { TILE, PLAYER_W } from './constants.js';
import { CELL } from './level.js';

const COLORS = {
  [CELL.SOLID]: '#8a6b3f',
  [CELL.CRUMBLE]: '#c19a5b',
  [CELL.COIN]: '#ffd24a',
  [CELL.HEART]: '#e84a5f',
  [CELL.INVINCIBLE]: '#7b68ee',
  [CELL.BIG]: '#2ecc71',
  [CELL.EXIT]: '#2d3436',
};

export function render(ctx, game, canvasW, canvasH) {
  ctx.fillStyle = '#d9b56a';
  ctx.fillRect(0, 0, canvasW, canvasH);

  const { level, player } = game;
  for (let r = 0; r < level.height; r++) {
    for (let c = 0; c < level.width; c++) {
      const cell = level.grid[r][c];
      if (cell === CELL.EMPTY || cell === CELL.SPAWN) continue;
      const x = c * TILE, y = r * TILE;
      if (cell === CELL.SOLID || cell === CELL.CRUMBLE) {
        ctx.fillStyle = COLORS[cell];
        ctx.fillRect(x, y, TILE, TILE);
        ctx.strokeStyle = '#6b4f2a';
        ctx.strokeRect(x, y, TILE, TILE);
      } else if (cell === CELL.COIN) {
        ctx.fillStyle = COLORS[cell];
        ctx.beginPath();
        ctx.arc(x + TILE / 2, y + TILE / 2, TILE / 3, 0, Math.PI * 2);
        ctx.fill();
      } else if (cell === CELL.HEART || cell === CELL.INVINCIBLE || cell === CELL.BIG) {
        ctx.fillStyle = COLORS[cell];
        ctx.fillRect(x + 6, y + 6, TILE - 12, TILE - 12);
      } else if (cell === CELL.EXIT) {
        ctx.fillStyle = COLORS[cell];
        ctx.fillRect(x, y, TILE, TILE);
        ctx.fillStyle = '#fff';
        ctx.font = '20px sans-serif';
        ctx.fillText('旗', x + 6, y + 24);
      }
    }
  }

  for (const s of level.spikes) {
    ctx.fillStyle = '#555';
    ctx.beginPath();
    ctx.moveTo(s.x, s.y + s.h);
    ctx.lineTo(s.x + s.w / 2, s.y);
    ctx.lineTo(s.x + s.w, s.y + s.h);
    ctx.closePath();
    ctx.fill();
  }

  for (const e of level.enemies) {
    if (e.dead) continue;
    ctx.fillStyle = '#c0392b';
    ctx.fillRect(e.x, e.y, e.w, e.h);
    ctx.fillStyle = '#fff';
    ctx.fillRect(e.x + 6, e.y + 6, 6, 6);
    ctx.fillRect(e.x + e.w - 12, e.y + 6, 6, 6);
  }

  const big = game.big > 0;
  const pw = big ? PLAYER_W * 1.5 : player.w;
  const ph = big ? player.h * 1.5 : player.h;
  const px = big ? player.x - (pw - player.w) / 2 : player.x;
  const py = big ? player.y - (ph - player.h) / 2 : player.y;
  ctx.fillStyle = game.invincible > 0 ? '#7b68ee' : '#2c3e50';
  ctx.fillRect(px, py, pw, ph);
  ctx.fillStyle = '#fff';
  ctx.fillRect(px + 4, py + 5, 5, 5);
  ctx.fillRect(px + pw - 9, py + 5, 5, 5);

  ctx.fillStyle = '#222';
  ctx.font = '16px monospace';
  ctx.fillText(`命:${game.lives}`, 8, 20);
  ctx.fillText(`金币:${game.coins}  分:${game.score}`, 8, 38);
  ctx.fillText(`时间:${Math.ceil(game.timeLeft)}s`, 8, 56);
}
