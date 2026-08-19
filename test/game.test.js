import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, stepGame, damage, updateCrumble } from '../src/game.js';
import { parseLevel, CELL } from '../src/level.js';
import {
  TILE, INITIAL_LIVES, TIME_LIMIT, COIN_SCORE,
  INVINCIBLE_DURATION, BIG_DURATION, CRUMBLE_DELAY, PLAYER_H,
  MAGNET_DURATION, GEYSER_CYCLE,
} from '../src/constants.js';

function makeLevel(extra = {}) {
  return parseLevel({
    grid: ['........', '........', 'P.....E.', '########'],
    enemies: [], spikes: [], ...extra,
  });
}

const idle = { left: false, right: false, down: false, jump: false };

test('初始状态', () => {
  const g = createGame(makeLevel());
  assert.equal(g.lives, INITIAL_LIVES);
  assert.equal(g.coins, 0);
  assert.equal(g.score, 0);
  assert.equal(g.timeLeft, TIME_LIMIT);
  assert.equal(g.status, 'playing');
});

test('拾取金币加分', () => {
  const g = createGame(makeLevel());
  g.player.x = 2 * TILE;
  g.player.y = 2 * TILE - PLAYER_H;
  g.level.grid[2][2] = CELL.COIN;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.coins, 1);
  assert.equal(g.score, COIN_SCORE);
});

test('拾取红心加命', () => {
  const g = createGame(makeLevel());
  g.player.x = 2 * TILE;
  g.player.y = 2 * TILE - PLAYER_H;
  g.level.grid[2][2] = CELL.HEART;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.lives, INITIAL_LIVES + 1);
});

test('拾取无敌/变大设置计时', () => {
  const g = createGame(makeLevel());
  g.player.x = 2 * TILE;
  g.player.y = 2 * TILE - PLAYER_H;
  g.level.grid[2][2] = CELL.INVINCIBLE;
  stepGame(g, idle, 1 / 60);
  assert.ok(g.invincible > 0);

  const g2 = createGame(makeLevel());
  g2.player.x = 2 * TILE;
  g2.player.y = 2 * TILE - PLAYER_H;
  g2.level.grid[2][2] = CELL.BIG;
  stepGame(g2, idle, 1 / 60);
  assert.ok(g2.big > 0);
});

test('受伤扣命并重生', () => {
  const g = createGame(makeLevel());
  const sx = g.level.spawn.x, sy = g.level.spawn.y;
  g.player.x = 100; g.player.y = 100;
  damage(g);
  assert.equal(g.lives, INITIAL_LIVES - 1);
  assert.equal(g.player.x, sx);
  assert.equal(g.player.y, sy);
});

test('命数归零游戏结束', () => {
  const g = createGame(makeLevel());
  g.lives = 1;
  damage(g);
  assert.equal(g.status, 'gameover');
});

test('踩顶消灭怪物', () => {
  const g = createGame(makeLevel({
    enemies: [{ x: 2 * TILE, y: 2 * TILE, w: TILE, h: TILE, minX: 0, maxX: 100, vx: 0, startX: 2 * TILE }],
  }));
  g.player.x = 2 * TILE;
  g.player.y = 2 * TILE - PLAYER_H;
  g.player.vy = 5;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.level.enemies[0].dead, true);
});

test('侧面撞怪受伤', () => {
  const g = createGame(makeLevel({
    enemies: [{ x: 2 * TILE, y: 3 * TILE - TILE, w: TILE, h: TILE, minX: 0, maxX: 100, vx: 0, startX: 2 * TILE }],
  }));
  g.player.x = 2 * TILE;
  g.player.y = 3 * TILE - PLAYER_H;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.lives, INITIAL_LIVES - 1);
});

test('变大一击消灭怪物', () => {
  const g = createGame(makeLevel({
    enemies: [{ x: 2 * TILE, y: 2 * TILE, w: TILE, h: TILE, minX: 0, maxX: 100, vx: 0, startX: 2 * TILE }],
  }));
  g.big = BIG_DURATION;
  g.player.x = 2 * TILE;
  g.player.y = 2 * TILE - PLAYER_H;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.level.enemies[0].dead, true);
});

test('无敌免伤尖刺', () => {
  const g = createGame(makeLevel({
    spikes: [{ x: 2 * TILE, y: 2 * TILE, w: TILE, h: TILE, minY: 0, maxY: 100, vy: 0, startY: 2 * TILE }],
  }));
  g.invincible = INVINCIBLE_DURATION;
  g.player.x = 2 * TILE;
  g.player.y = 2 * TILE - PLAYER_H;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.lives, INITIAL_LIVES);
});

test('崩塌地板延迟后消失', () => {
  const g = createGame(makeLevel());
  g.level.grid[3][2] = CELL.CRUMBLE;
  g.player.x = 2 * TILE;
  g.player.y = 3 * TILE - PLAYER_H;
  g.player.onGround = true;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.crumbleTimers.size, 1);
  updateCrumble(g, CRUMBLE_DELAY + 0.1);
  assert.equal(g.level.grid[3][2], CELL.EMPTY);
});

test('时间耗尽扣命并重开', () => {
  const g = createGame(makeLevel());
  g.timeLeft = 0.01;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.lives, INITIAL_LIVES - 1);
  assert.equal(g.timeLeft, TIME_LIMIT);
});

test('到达出口胜利并加命', () => {
  const g = createGame(makeLevel());
  g.player.x = 6 * TILE;
  g.player.y = 2 * TILE - PLAYER_H;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.status, 'won');
  assert.equal(g.lives, INITIAL_LIVES + 1);
});

test('无敌坠落后原地复活', () => {
  const g = createGame(makeLevel());
  g.invincible = INVINCIBLE_DURATION;
  g.player.x = 32; g.player.y = 0;
  g.player.lastSafe = { x: 32, y: 0 };
  g.player.y = 9999;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.lives, INITIAL_LIVES);
});

test('无敌坠落后恢复到 lastSafe 位置', () => {
  const g = createGame(makeLevel());
  g.invincible = INVINCIBLE_DURATION;
  g.player.x = 32; g.player.y = 0;
  g.player.lastSafe = { x: 48, y: 16 };
  g.player.y = 9999;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.player.x, 48);
  assert.equal(g.player.y, 16);
});

test('变大不免疫尖刺', () => {
  const g = createGame(makeLevel({
    spikes: [{ x: 2 * TILE, y: 2 * TILE, w: TILE, h: TILE, minY: 0, maxY: 100, vy: 0, startY: 2 * TILE }],
  }));
  g.big = BIG_DURATION;
  g.player.x = 2 * TILE;
  g.player.y = 2 * TILE - PLAYER_H + 28;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.lives, INITIAL_LIVES - 1);
});

test('尖刺碰撞盒缩小——边缘不受伤', () => {
  const g = createGame(makeLevel({
    spikes: [{ x: 2 * TILE, y: 2 * TILE, w: TILE, h: TILE, minY: 0, maxY: 100, vy: 0, startY: 2 * TILE }],
  }));
  g.player.x = 2 * TILE;
  g.player.y = 2 * TILE - PLAYER_H;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.lives, INITIAL_LIVES);
});

test('无敌免疫怪物接触', () => {
  const g = createGame(makeLevel({
    enemies: [{ x: 2 * TILE, y: 3 * TILE - TILE, w: TILE, h: TILE, minX: 0, maxX: 100, vx: 0, startX: 2 * TILE }],
  }));
  g.invincible = INVINCIBLE_DURATION;
  g.player.x = 2 * TILE;
  g.player.y = 3 * TILE - PLAYER_H;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.lives, INITIAL_LIVES);
});

test('无敌时 damage 返回 false', () => {
  const g = createGame(makeLevel());
  g.invincible = INVINCIBLE_DURATION;
  assert.equal(damage(g), false);
  assert.equal(g.lives, INITIAL_LIVES);
});

test('时间耗尽最后一条命游戏结束', () => {
  const g = createGame(makeLevel());
  g.lives = 1;
  g.timeLeft = 0.01;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.status, 'gameover');
});

test('重开后恢复网格与敌怪位置', () => {
  const g = createGame(makeLevel({
    enemies: [{ x: 2 * TILE, y: 3 * TILE - TILE, w: TILE, h: TILE, minX: 0, maxX: 100, vx: 60, startX: 2 * TILE }],
  }));
  g.level.grid[3][2] = CELL.EMPTY;
  g.level.enemies[0].dead = true;
  g.level.enemies[0].x = 99;
  g.timeLeft = 0.01;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.level.grid[3][2], CELL.SOLID);
  assert.equal(g.level.enemies[0].dead, false);
  assert.equal(g.level.enemies[0].x, 2 * TILE);
});

test('createGame 接受自定义生命/分数/时限', () => {
  const g = createGame(makeLevel(), { lives: 5, score: 100, coins: 7, timeLimit: 45 });
  assert.equal(g.lives, 5);
  assert.equal(g.score, 100);
  assert.equal(g.coins, 7);
  assert.equal(g.timeLeft, 45);
});

test('超时后重置为关卡时限', () => {
  const g = createGame(makeLevel(), { timeLimit: 30 });
  g.timeLeft = 0.01;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.timeLeft, 30);
});

test('拾取金币事件带坐标', () => {
  const g = createGame(makeLevel());
  g.player.x = 2 * TILE;
  g.player.y = 2 * TILE - PLAYER_H;
  g.level.grid[2][2] = CELL.COIN;
  const events = stepGame(g, idle, 1 / 60);
  const coin = events.find((e) => e.type === 'coin');
  assert.ok(coin);
  assert.equal(coin.x, 2 * TILE + TILE / 2);
  assert.equal(coin.y, 2 * TILE + TILE / 2);
});

test('踩弹跳板弹起', () => {
  const g = createGame(makeLevel());
  g.level.grid[3][2] = CELL.BOUNCE;
  g.player.x = 2 * TILE;
  g.player.y = 3 * TILE - PLAYER_H;
  g.player.onGround = true;
  stepGame(g, idle, 1 / 60);
  assert.ok(g.player.vy < 0);
});

test('踩蹦床弹得更高', () => {
  const g = createGame(makeLevel());
  g.level.grid[3][2] = CELL.TRAMPOLINE;
  g.player.x = 2 * TILE;
  g.player.y = 3 * TILE - PLAYER_H;
  g.player.onGround = true;
  stepGame(g, idle, 1 / 60);
  assert.ok(g.player.vy < 0);
  assert.ok(g.player.vy <= -800);
});

test('传送门把玩家从 A 送到 B', () => {
  const g = createGame(makeLevel({
    portals: [{ ax: 2 * TILE, ay: 2 * TILE, bx: 6 * TILE, by: 2 * TILE, w: TILE, h: TILE }],
  }));
  g.player.x = 2 * TILE;
  g.player.y = 2 * TILE - PLAYER_H;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.player.x, 6 * TILE);
});

test('传送后获得短暂无敌', () => {
  const g = createGame(makeLevel({
    portals: [{ ax: 2 * TILE, ay: 2 * TILE, bx: 6 * TILE, by: 2 * TILE, w: TILE, h: TILE }],
  }));
  g.player.x = 2 * TILE;
  g.player.y = 2 * TILE - PLAYER_H;
  stepGame(g, idle, 1 / 60);
  assert.ok(g.invincible > 0);
});

test('移动平台带着玩家移动', () => {
  const g = createGame(makeLevel({
    platforms: [{ ax: 0, ay: 2 * TILE, bx: 100, by: 2 * TILE, w: TILE, h: TILE, speed: 50 }],
  }));
  g.player.x = 0;
  g.player.y = 2 * TILE - PLAYER_H;
  g.player.vy = 0;
  const before = g.player.x;
  stepGame(g, idle, 1 / 60);
  assert.ok(g.player.x > before);
});

test('拾取护盾后抵消一次伤害', () => {
  const g = createGame(makeLevel());
  g.shield = true;
  const lives = g.lives;
  damage(g);
  assert.equal(g.lives, lives);
  assert.equal(g.shield, false);
});

test('拾取弹簧鞋设置计时', () => {
  const g = createGame(makeLevel());
  g.player.x = 2 * TILE;
  g.player.y = 2 * TILE - PLAYER_H;
  g.level.grid[2][2] = CELL.SHOE;
  stepGame(g, idle, 1 / 60);
  assert.ok(g.shoe > 0);
});

test('拾取磁铁设置计时', () => {
  const g = createGame(makeLevel());
  g.player.x = 2 * TILE;
  g.player.y = 2 * TILE - PLAYER_H;
  g.level.grid[2][2] = CELL.MAGNET;
  stepGame(g, idle, 1 / 60);
  assert.ok(g.magnet > 0);
});

test('磁铁吸附范围外金币', () => {
  const g = createGame(makeLevel());
  g.magnet = MAGNET_DURATION;
  g.player.x = 2 * TILE;
  g.player.y = 2 * TILE - PLAYER_H;
  g.level.grid[2][5] = CELL.COIN;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.coins, 1);
});

test('拾取冲刺设置计时', () => {
  const g = createGame(makeLevel());
  g.player.x = 2 * TILE;
  g.player.y = 2 * TILE - PLAYER_H;
  g.level.grid[2][2] = CELL.DASH;
  stepGame(g, idle, 1 / 60);
  assert.ok(g.dash > 0);
});

test('风扇给玩家向上速度', () => {
  const g = createGame(makeLevel());
  g.level.grid[3][2] = CELL.FAN;
  g.player.x = 2 * TILE;
  g.player.y = 3 * TILE - PLAYER_H;
  g.player.vy = 0;
  stepGame(g, idle, 1 / 60);
  assert.ok(g.player.vy < 0);
});

test('加速带给玩家水平冲刺速度', () => {
  const g = createGame(makeLevel());
  g.level.grid[3][2] = CELL.BOOST;
  g.player.x = 2 * TILE;
  g.player.y = 3 * TILE - PLAYER_H;
  g.player.vx = 0;
  stepGame(g, idle, 1 / 60);
  assert.ok(g.player.vx > 0);
});

test('踩奔跑怪爆出道具并被拾取', () => {
  const g = createGame(makeLevel({
    enemies: [{ type: 'runner', x: 2 * TILE, y: 3 * TILE - TILE, w: TILE, h: TILE, minX: 0, maxX: 100, vx: 0, startX: 2 * TILE }],
  }));
  g.player.x = 2 * TILE;
  g.player.y = 3 * TILE - TILE - PLAYER_H + 4;
  g.player.vy = 5;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.level.enemies[0].dead, true);
  const gained = g.coins > 0 || g.lives > INITIAL_LIVES || g.shield === true || g.shoe > 0 || g.magnet > 0;
  assert.ok(gained);
});

test('踩普通怪不爆道具', () => {
  const g = createGame(makeLevel({
    enemies: [{ x: 2 * TILE, y: 3 * TILE - TILE, w: TILE, h: TILE, minX: 0, maxX: 100, vx: 0, startX: 2 * TILE }],
  }));
  g.player.x = 2 * TILE;
  g.player.y = 3 * TILE - TILE - PLAYER_H + 4;
  g.player.vy = 5;
  stepGame(g, idle, 1 / 60);
  const c = 2, r = Math.floor((3 * TILE - TILE + TILE / 2) / TILE) - 1;
  assert.equal(g.level.grid[r][c], CELL.EMPTY);
});

test('顶问号砖变灰并加分', () => {
  const g = createGame(makeLevel());
  g.level.grid[1][2] = CELL.QUESTION;
  g.player.x = 2 * TILE;
  g.player.y = 2 * TILE - PLAYER_H;
  g.player.vy = -200;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.level.grid[1][2], CELL.USED);
  assert.ok(g.score > 0);
});

test('顶碎砖块', () => {
  const g = createGame(makeLevel());
  g.level.grid[1][2] = CELL.BRICK;
  g.player.x = 2 * TILE;
  g.player.y = 2 * TILE - PLAYER_H;
  g.player.vy = -200;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.level.grid[1][2], CELL.EMPTY);
});

test('顶隐藏砖现形', () => {
  const g = createGame(makeLevel());
  g.level.grid[1][2] = CELL.HIDDEN;
  g.player.x = 2 * TILE;
  g.player.y = 2 * TILE - PLAYER_H;
  g.player.vy = -200;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.level.grid[1][2], CELL.SOLID);
});

test('踩龟壳怪变龟壳', () => {
  const g = createGame(makeLevel({
    enemies: [{ type: 'turtle', x: 2 * TILE, y: 3 * TILE - TILE, w: TILE, h: TILE, minX: 0, maxX: 100, vx: 0, startX: 2 * TILE }],
  }));
  g.player.x = 2 * TILE;
  g.player.y = 3 * TILE - TILE - PLAYER_H + 4;
  g.player.vy = 5;
  stepGame(g, idle, 1 / 60);
  assert.equal(g.level.enemies[0].shell, true);
  assert.equal(g.level.enemies[0].dead, false);
});

test('沙柱喷发时给玩家向上速度', () => {
  const g = createGame(makeLevel());
  g.level.grid[3][2] = CELL.GEYSER;
  g.player.x = 2 * TILE;
  g.player.y = 3 * TILE - PLAYER_H;
  g.player.vy = 0;
  g.geyserClock = 0;
  stepGame(g, idle, 1 / 60);
  assert.ok(g.player.vy < 0);
});

test('沙柱停歇时不喷发', () => {
  const g = createGame(makeLevel());
  g.level.grid[3][2] = CELL.GEYSER;
  g.player.x = 2 * TILE;
  g.player.y = 3 * TILE - PLAYER_H;
  g.player.vy = 0;
  g.geyserClock = GEYSER_CYCLE * 0.8;
  stepGame(g, idle, 1 / 60);
  assert.ok(g.player.vy >= 0);
});

test('站在滚轮上被往前带', () => {
  const g = createGame(makeLevel());
  g.level.grid[3][2] = CELL.ROLLER;
  g.player.x = 2 * TILE;
  g.player.y = 3 * TILE - PLAYER_H;
  g.player.onGround = true;
  const before = g.player.x;
  stepGame(g, idle, 1 / 60);
  assert.ok(g.player.x > before);
});
