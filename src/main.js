import { parseLevel } from './level.js';
import { createGame, stepGame } from './game.js';
import { createInput } from './input.js';
import { render } from './renderer.js';
import { loadBest, saveBest } from './score.js';
import { TILE } from './constants.js';

const LEVEL = parseLevel({
  grid: [
    '....................',
    '....................',
    '...o............o...',
    '....................',
    '......HH............',
    '....................',
    '....CCC.....o.......',
    '....................',
    '...I............B...',
    '....................',
    'P.......CCC.......E.',
    '####################',
    '####################',
  ],
  enemies: [
    { x: 5 * TILE, y: 9 * TILE, w: TILE, h: TILE, minX: 4 * TILE, maxX: 8 * TILE, vx: 60, startX: 5 * TILE },
  ],
  spikes: [
    { x: 10 * TILE, y: 7 * TILE, w: TILE, h: TILE, minY: 6 * TILE, maxY: 10 * TILE, vy: 80, startY: 7 * TILE },
  ],
});

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const input = createInput(window);
const game = createGame(LEVEL);

let last = performance.now();
function loop(now) {
  const dt = Math.min((now - last) / 1000, 0.1);
  last = now;

  stepGame(game, input.state, dt);
  input.clearJump();

  render(ctx, game, canvas.width, canvas.height);

  if (game.status === 'won') {
    saveBest(window.localStorage, game.score);
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.font = '32px sans-serif';
    ctx.fillText('通关！', canvas.width / 2 - 60, canvas.height / 2 - 10);
    ctx.font = '20px sans-serif';
    ctx.fillText(`得分 ${game.score}（最高 ${loadBest(window.localStorage)}）`, canvas.width / 2 - 120, canvas.height / 2 + 30);
    input.destroy();
    return;
  }

  if (game.status === 'gameover') {
    saveBest(window.localStorage, game.score);
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.font = '32px sans-serif';
    ctx.fillText('游戏结束', canvas.width / 2 - 80, canvas.height / 2 - 10);
    input.destroy();
    return;
  }

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
