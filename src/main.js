import { parseLevel } from './level.js';
import { createGame, stepGame } from './game.js';
import { createInput } from './input.js';
import { render } from './renderer.js';
import { loadBest, saveBest } from './score.js';
import { LEVELS, TOTAL_LEVELS } from './levels.js';
import { INITIAL_LIVES } from './constants.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const input = createInput(window);

const run = { levelIndex: 0, lives: INITIAL_LIVES, score: 0, coins: 0 };
let phase = 'playing';
let game = null;

function startLevel(index) {
  game = createGame(parseLevel(LEVELS[index]), {
    lives: run.lives,
    score: run.score,
    coins: run.coins,
    timeLimit: LEVELS[index].timeLimit,
  });
  phase = 'playing';
}

function resetRun() {
  run.levelIndex = 0;
  run.lives = INITIAL_LIVES;
  run.score = 0;
  run.coins = 0;
}

startLevel(0);

function overlay(title, lines, keyHint) {
  ctx.fillStyle = 'rgba(0,0,0,0.62)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 40px sans-serif';
  ctx.fillText(title, canvas.width / 2, canvas.height / 2 - 40);
  ctx.font = '20px sans-serif';
  lines.forEach((line, i) => ctx.fillText(line, canvas.width / 2, canvas.height / 2 + i * 26));
  if (keyHint) {
    ctx.font = '16px sans-serif';
    ctx.fillText(keyHint, canvas.width / 2, canvas.height / 2 + lines.length * 26 + 24);
  }
}

function handleSpace() {
  if (input.state.jump) {
    input.clearJump();
    return true;
  }
  return false;
}

let last = performance.now();
function loop(now) {
  const dt = Math.min((now - last) / 1000, 0.1);
  last = now;
  const t = now / 1000;

  if (phase === 'playing') {
    stepGame(game, input.state, dt);
    input.clearJump();
    render(ctx, game, canvas.width, canvas.height, t);

    if (game.status === 'won') {
      run.lives = game.lives;
      run.score = game.score;
      run.coins = game.coins;
      saveBest(window.localStorage, game.score);
      if (run.levelIndex + 1 >= TOTAL_LEVELS) {
        phase = 'victory';
      } else {
        phase = 'levelClear';
      }
    } else if (game.status === 'gameover') {
      run.score = game.score;
      run.lives = game.lives;
      saveBest(window.localStorage, game.score);
      phase = 'gameover';
    }
  } else if (phase === 'levelClear') {
    render(ctx, game, canvas.width, canvas.height, t);
    overlay(`第 ${run.levelIndex + 1} 关通过！`, [
      `得分 ${run.score}（最高 ${loadBest(window.localStorage)}）`,
      `生命 ${run.lives}`,
    ], '按空格进入下一关');
    if (handleSpace()) {
      run.levelIndex += 1;
      startLevel(run.levelIndex);
    }
  } else if (phase === 'gameover') {
    render(ctx, game, canvas.width, canvas.height, t);
    overlay('游戏结束', [`得分 ${run.score}（最高 ${loadBest(window.localStorage)}）`], '按空格重新开始');
    if (handleSpace()) {
      resetRun();
      startLevel(0);
    }
  } else if (phase === 'victory') {
    render(ctx, game, canvas.width, canvas.height, t);
    overlay('恭喜通关全部关卡！', [
      `总分 ${run.score}`,
      `最高分 ${loadBest(window.localStorage)}`,
    ], '按空格再来一次');
    if (handleSpace()) {
      resetRun();
      startLevel(0);
    }
  }

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
