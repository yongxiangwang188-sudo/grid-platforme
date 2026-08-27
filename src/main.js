import { parseLevel } from './level.js';
import { createGame, stepGame } from './game.js';
import { createInput } from './input.js';
import { render } from './renderer.js';
import { loadBest, saveBest } from './score.js';
import { LEVELS, TOTAL_LEVELS } from './levels.js';
import { INITIAL_LIVES, TILE } from './constants.js';
import { createParticleSystem, burst, updateParticles } from './particles.js';
import { createAudio } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const input = createInput(window);
const particles = createParticleSystem();
const audio = createAudio();

const run = { levelIndex: 0, lives: INITIAL_LIVES, score: 0, coins: 0 };
let phase = 'playing';
let game = null;
let musicStarted = false;

function tryStartAudio() {
  if (!musicStarted) {
    musicStarted = true;
    audio.ensure();
    audio.startMusic();
  }
}
window.addEventListener('keydown', tryStartAudio, { once: false });
window.addEventListener('pointerdown', tryStartAudio, { once: false });

const btnMusic = document.getElementById('btnMusic');
if (btnMusic) {
  btnMusic.addEventListener('click', () => {
    const muted = audio.toggleMute();
    btnMusic.classList.toggle('muted', muted);
  });
}

function startLevel(index) {
  particles.list.length = 0;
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

function cameraX() {
  const worldW = game.level.width * TILE;
  if (worldW <= canvas.width) return 0;
  const target = game.player.x + game.player.w / 2 - canvas.width / 2;
  return Math.max(0, Math.min(target, worldW - canvas.width));
}

function spawnEffects(events) {
  for (const ev of events) {
    if (ev.type === 'coin') {
      burst(particles, ev.x, ev.y, { count: 8, speed: 90, life: 0.5, size: 3, gravity: -120, colors: ['#ffd24a', '#fff3b0', '#f5a623'] });
      audio.sfx('coin');
    } else if (ev.type === 'heart') {
      burst(particles, ev.x, ev.y, { count: 10, speed: 100, life: 0.7, size: 4, gravity: -80, colors: ['#ff8a9e', '#e84a5f', '#ffffff'] });
      audio.sfx('heart');
    } else if (ev.type === 'stomp' || ev.type === 'kill') {
      burst(particles, ev.x, ev.y, { count: 28, speed: 220, life: 0.7, size: 6, gravity: 420, colors: ['#e74c3c', '#f39c12', '#c0392b', '#8e44ad', '#f1c40f'] });
      burst(particles, ev.x, ev.y, { count: 12, speed: 90, life: 0.5, size: 3, colors: ['#ffffff', '#ffeaa7'] });
      audio.sfx('stomp');
    } else if (ev.type === 'timeout') {
      burst(particles, ev.x, ev.y, { count: 30, speed: 260, life: 0.8, size: 6, gravity: 300, colors: ['#e74c3c', '#ff6b6b', '#c0392b', '#ffffff'] });
      burst(particles, ev.x, ev.y, { count: 16, speed: 120, life: 0.6, size: 4, colors: ['#ffb52e', '#ffd24a', '#ffffff'] });
      audio.sfx('damage');
    } else if (ev.type === 'invincible') {
      burst(particles, ev.x, ev.y, { count: 16, speed: 150, life: 0.6, size: 4, colors: ['#b3a4ff', '#7b68ee', '#ffffff'] });
      audio.sfx('powerup');
    } else if (ev.type === 'big') {
      burst(particles, ev.x, ev.y, { count: 16, speed: 150, life: 0.6, size: 4, colors: ['#8cf0b0', '#2ecc71', '#ffffff'] });
      audio.sfx('powerup');
    } else if (ev.type === 'win') {
      burst(particles, ev.x, ev.y, { count: 30, speed: 200, life: 1.0, size: 5, colors: ['#ffd24a', '#fff3b0', '#ffb52e', '#ffffff'] });
      audio.sfx('win');
    } else if (ev.type === 'bounce') {
      burst(particles, ev.x, ev.y, { count: 12, speed: 140, life: 0.5, size: 3, gravity: -60, colors: ['#8cf0b0', '#5dce6b', '#ffffff'] });
      audio.sfx('jump');
    } else if (ev.type === 'portal') {
      burst(particles, ev.x, ev.y, { count: 18, speed: 160, life: 0.6, size: 4, colors: ['#b3a4ff', '#f0a8d0', '#ffffff'] });
      audio.sfx('portal');
    } else if (ev.type === 'shoe') {
      burst(particles, ev.x, ev.y, { count: 12, speed: 130, life: 0.5, size: 3, colors: ['#ffb52e', '#ffd24a', '#ffffff'] });
      audio.sfx('powerup');
    } else if (ev.type === 'shield') {
      burst(particles, ev.x, ev.y, { count: 14, speed: 120, life: 0.6, size: 4, colors: ['#5bc0ff', '#3aa5e0', '#ffffff'] });
      audio.sfx('powerup');
    } else if (ev.type === 'magnet') {
      burst(particles, ev.x, ev.y, { count: 12, speed: 120, life: 0.6, size: 4, colors: ['#e04a4a', '#ff6b6b', '#ffffff'] });
      audio.sfx('powerup');
    } else if (ev.type === 'dash') {
      burst(particles, ev.x, ev.y, { count: 16, speed: 200, life: 0.5, size: 4, colors: ['#ffb52e', '#ffd24a', '#ffffff'] });
      audio.sfx('jump');
    } else if (ev.type === 'fan') {
      burst(particles, ev.x, ev.y, { count: 4, speed: 60, life: 0.4, size: 2, gravity: -200, colors: ['#cde', '#ffffff'] });
    } else if (ev.type === 'geyser') {
      burst(particles, ev.x, ev.y, { count: 6, speed: 80, life: 0.5, size: 3, gravity: -300, colors: ['#d6a05a', '#f0c882', '#ffffff'] });
      audio.sfx('jump');
    } else if (ev.type === 'brickbreak') {
      burst(particles, ev.x, ev.y, { count: 14, speed: 160, life: 0.6, size: 5, gravity: 400, colors: ['#c07030', '#a05020', '#8a4a20'] });
      audio.sfx('brick');
    } else if (ev.type === 'damage') {
      audio.sfx('damage');
    } else if (ev.type === 'headbonk') {
      audio.sfx('headbonk');
    }
  }
}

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

function celebrate() {
  const cx = cameraX() + canvas.width / 2;
  const cy = canvas.height / 2;
  const colors = ['#ffd24a', '#e84a5f', '#5bc0ff', '#8cf0b0', '#ff8a9e', '#c080f0', '#f5c542'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const x = cx + Math.cos(a) * 60;
    const y = cy + Math.sin(a) * 60 - 20;
    burst(particles, x, y, { count: 14, speed: 220, life: 1.0, size: 5, gravity: 260, colors });
  }
  burst(particles, cx, cy - 30, { count: 30, speed: 280, life: 1.2, size: 6, gravity: 200, colors });
}

function regret() {
  const cx = cameraX() + canvas.width / 2;
  const cy = canvas.height / 2;
  const colors = ['#8899aa', '#667788', '#556677', '#445566'];
  for (let i = 0; i < 6; i++) {
    const x = cx - 80 + (i % 3) * 80;
    const y = cy - 20 - (i % 2) * 40;
    burst(particles, x, y, { count: 10, speed: 90, life: 1.1, size: 4, gravity: 60, colors });
  }
}

function handleSpace() {
  if (input.state.jumpPressed) {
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
    if (input.state.jumpPressed) {
      audio.sfx('jump');
    }
    const events = stepGame(game, input.state, dt);
    input.clearJump();
    spawnEffects(events);
    updateParticles(particles, dt);
    render(ctx, game, canvas.width, canvas.height, t, cameraX(), particles);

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
      celebrate();
    } else if (game.status === 'gameover') {
      run.score = game.score;
      run.lives = game.lives;
      saveBest(window.localStorage, game.score);
      phase = 'gameover';
      regret();
    }
  } else if (phase === 'levelClear') {
    updateParticles(particles, dt);
    if (Math.floor(t * 1.5) !== Math.floor((t - dt) * 1.5)) celebrate();
    render(ctx, game, canvas.width, canvas.height, t, cameraX(), particles);
    overlay(`第 ${run.levelIndex + 1} 关通过！`, [
      `得分 ${run.score}（最高 ${loadBest(window.localStorage)}）`,
      `生命 ${run.lives}`,
    ], '按空格进入下一关');
    if (handleSpace()) {
      run.levelIndex += 1;
      startLevel(run.levelIndex);
    }
  } else if (phase === 'gameover') {
    updateParticles(particles, dt);
    if (Math.floor(t * 1.2) !== Math.floor((t - dt) * 1.2)) regret();
    render(ctx, game, canvas.width, canvas.height, t, cameraX(), particles);
    overlay('游戏结束', [
      `得分 ${run.score}（最高 ${loadBest(window.localStorage)}）`,
      '菜就要练！',
    ], '按空格重新开始');
    if (handleSpace()) {
      resetRun();
      startLevel(0);
    }
  } else if (phase === 'victory') {
    updateParticles(particles, dt);
    if (Math.floor(t * 1.5) !== Math.floor((t - dt) * 1.5)) celebrate();
    render(ctx, game, canvas.width, canvas.height, t, cameraX(), particles);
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
