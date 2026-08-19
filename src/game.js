import {
  TILE, INITIAL_LIVES, TIME_LIMIT, COIN_SCORE,
  INVINCIBLE_DURATION, BIG_DURATION, CRUMBLE_DELAY, STOMP_BOUNCE,
  BOUNCE_VELOCITY, TRAMPOLINE_VELOCITY, PORTAL_COOLDOWN, PORTAL_INVULN,
  SHOE_DURATION, SHOE_JUMP_MUL, FAN_FORCE, BOOST_SPEED,
  FLICKER_PERIOD, MAGNET_DURATION, MAGNET_RADIUS, DASH_SPEED, DASH_DURATION,
  GEYSER_CYCLE, GEYSER_FORCE, ROLLER_SPEED,
} from './constants.js';
import { CELL } from './level.js';
import { createPlayer, stepPlayer, rectsOverlap } from './physics.js';
import { stepEnemy, stepSpike, stepPlatform, resetPlatform, stepPendulum, resetPendulum } from './entities.js';

export function createGame(level, opts = {}) {
  const timeLimit = opts.timeLimit ?? level.timeLimit ?? TIME_LIMIT;
  return {
    level,
    player: createPlayer(level.spawn.x, level.spawn.y),
    lives: opts.lives ?? INITIAL_LIVES,
    coins: opts.coins ?? 0,
    score: opts.score ?? 0,
    timeLeft: timeLimit,
    timeLimit,
    status: 'playing',
    invincible: 0,
    big: 0,
    shoe: 0,
    magnet: 0,
    dash: 0,
    shield: false,
    flickerClock: 0,
    portalCooldown: 0,
    pipeCooldown: 0,
    crumbleTimers: new Map(),
  };
}

export function damage(game) {
  if (game.invincible > 0 || game.dash > 0) return false;
  if (game.shield) {
    game.shield = false;
    return false;
  }
  game.lives -= 1;
  if (game.lives <= 0) {
    game.status = 'gameover';
  } else {
    respawn(game);
  }
  return true;
}

export function respawn(game) {
  const p = game.player;
  p.x = game.level.spawn.x;
  p.y = game.level.spawn.y;
  p.vx = 0;
  p.vy = 0;
}

export function updateCrumble(game, dt) {
  for (const [key, t] of game.crumbleTimers) {
    const nt = t - dt;
    if (nt <= 0) {
      const [c, r] = key.split(',').map(Number);
      game.level.grid[r][c] = CELL.EMPTY;
      game.crumbleTimers.delete(key);
    } else {
      game.crumbleTimers.set(key, nt);
    }
  }
}

function touchCrumble(game, c, r) {
  const key = `${c},${r}`;
  if (!game.crumbleTimers.has(key)) game.crumbleTimers.set(key, CRUMBLE_DELAY);
}

function tilesUnder(player) {
  const r = Math.floor((player.y + player.h + 0.001) / TILE);
  const c1 = Math.floor(player.x / TILE);
  const c2 = Math.floor((player.x + player.w - 0.001) / TILE);
  const out = [];
  for (let c = c1; c <= c2; c++) out.push({ c, r });
  return out;
}

function applyPlatformCarry(game) {
  const { player, level } = game;
  for (const p of level.platforms) {
    const onTop = player.vy >= 0
      && player.y + player.h >= p.y - 1
      && player.y + player.h <= p.y + p.h * 0.6
      && player.x + player.w > p.x
      && player.x < p.x + p.w;
    if (onTop) {
      player.x += p.dx;
      player.y += p.dy;
      if (player.vy > 0) { player.vy = 0; player.onGround = true; }
    }
  }
}

function handleHeadbonks(game, events) {
  const { level } = game;
  for (const ev of events) {
    if (ev.type !== 'headbonk') continue;
    const { c, r } = ev;
    const cell = level.grid[r][c];
    const x = c * TILE + TILE / 2;
    const y = r * TILE;
    if (cell === CELL.QUESTION) {
      const lootPool = [CELL.COIN, CELL.COIN, CELL.HEART, CELL.SHIELD, CELL.SHOE, CELL.INVINCIBLE, CELL.BIG];
      const loot = lootPool[Math.floor(Math.random() * lootPool.length)];
      level.grid[r][c] = CELL.USED;
      game.score += COIN_SCORE;
      events.push({ type: 'headbonk', c, r, cell, used: true });
      events.push({ type: 'coin', x, y });
      if (loot !== CELL.COIN && r - 1 >= 0) {
        if (level.grid[r - 1][c] === CELL.EMPTY) level.grid[r - 1][c] = loot;
      }
    } else if (cell === CELL.BRICK) {
      level.grid[r][c] = CELL.EMPTY;
      game.score += COIN_SCORE;
      events.push({ type: 'brickbreak', x, y });
    } else if (cell === CELL.COINBRICK) {
      game.score += COIN_SCORE;
      game.coins += 1;
      events.push({ type: 'coin', x, y });
    } else if (cell === CELL.HIDDEN) {
      level.grid[r][c] = CELL.SOLID;
      game.score += COIN_SCORE;
      events.push({ type: 'coin', x, y });
    }
  }
}

function handleBouncePads(game, events) {
  const { player, level } = game;
  for (const { c, r } of tilesUnder(player)) {
    if (r < 0 || r >= level.height || c < 0 || c >= level.width) continue;
    const cell = level.grid[r][c];
    if (cell !== CELL.BOUNCE && cell !== CELL.TRAMPOLINE) continue;
    const padTop = r * TILE;
    if (player.vy >= 0 && player.y + player.h >= padTop - 2 && player.y + player.h <= padTop + TILE * 0.7) {
      player.vy = cell === CELL.TRAMPOLINE ? -TRAMPOLINE_VELOCITY : -BOUNCE_VELOCITY;
      player.onGround = false;
      events.push({ type: 'bounce', x: c * TILE + TILE / 2, y: padTop });
    }
  }
}

function updateFlicker(game, dt) {
  game.flickerClock += dt;
  const on = Math.floor(game.flickerClock / FLICKER_PERIOD) % 2 === 0;
  for (let r = 0; r < game.level.height; r++) {
    for (let c = 0; c < game.level.width; c++) {
      if (game.level.initialGrid[r][c] === CELL.FLICKER) {
        game.level.grid[r][c] = on ? CELL.FLICKER : CELL.EMPTY;
      }
    }
  }
}

function handleFans(game, events) {
  const { player, level } = game;
  for (const { c, r } of tilesUnder(player)) {
    if (r < 0 || r >= level.height || c < 0 || c >= level.width) continue;
    if (level.grid[r][c] !== CELL.FAN) continue;
    if (player.vy > -FAN_FORCE) player.vy = -FAN_FORCE;
    events.push({ type: 'fan', x: c * TILE + TILE / 2, y: r * TILE });
  }
}

function handleBoosts(game, events) {
  const { player, level } = game;
  for (const { c, r } of tilesUnder(player)) {
    if (r < 0 || r >= level.height || c < 0 || c >= level.width) continue;
    if (level.grid[r][c] !== CELL.BOOST) continue;
    player.vx = BOOST_SPEED;
  }
}

function handleRollers(game) {
  const { player, level } = game;
  for (const { c, r } of tilesUnder(player)) {
    if (r < 0 || r >= level.height || c < 0 || c >= level.width) continue;
    if (level.grid[r][c] !== CELL.ROLLER) continue;
    if (player.onGround) player.x += ROLLER_SPEED * (1 / 60);
  }
}

function handleGeysers(game, dt, events) {
  const { player, level } = game;
  game.geyserClock = (game.geyserClock ?? 0) + dt;
  const erupting = (game.geyserClock % GEYSER_CYCLE) < GEYSER_CYCLE * 0.6;
  if (!erupting) return;
  for (const { c, r } of tilesUnder(player)) {
    if (r < 0 || r >= level.height || c < 0 || c >= level.width) continue;
    if (level.grid[r][c] !== CELL.GEYSER) continue;
    if (player.vy > -GEYSER_FORCE) player.vy = -GEYSER_FORCE;
    events.push({ type: 'geyser', x: c * TILE + TILE / 2, y: r * TILE });
  }
}

function dropLoot(game, e) {
  if (e.type !== 'runner') return;
  const lootPool = [CELL.COIN, CELL.COIN, CELL.HEART, CELL.SHIELD, CELL.SHOE, CELL.MAGNET];
  const loot = lootPool[Math.floor(Math.random() * lootPool.length)];
  const c = Math.floor((e.x + e.w / 2) / TILE);
  const r = Math.floor((e.y + e.h / 2) / TILE) - 1;
  if (r >= 0 && r < game.level.height && c >= 0 && c < game.level.width) {
    if (game.level.grid[r][c] === CELL.EMPTY) {
      game.level.grid[r][c] = loot;
    }
  }
}

function handlePortals(game, dt, events) {
  const { player, level } = game;
  if (game.portalCooldown > 0) {
    game.portalCooldown -= dt;
    return;
  }
  for (const p of level.portals) {
    const a = { x: p.ax, y: p.ay, w: p.w, h: p.h };
    const b = { x: p.bx, y: p.by, w: p.w, h: p.h };
    if (rectsOverlap(player, a)) {
      player.x = p.bx;
      player.y = p.by;
      game.portalCooldown = PORTAL_COOLDOWN;
      game.invincible = Math.max(game.invincible, PORTAL_INVULN);
      events.push({ type: 'portal', x: p.bx + p.w / 2, y: p.by + p.h / 2 });
      return;
    }
    if (rectsOverlap(player, b)) {
      player.x = p.ax;
      player.y = p.ay;
      game.portalCooldown = PORTAL_COOLDOWN;
      game.invincible = Math.max(game.invincible, PORTAL_INVULN);
      events.push({ type: 'portal', x: p.ax + p.w / 2, y: p.ay + p.h / 2 });
      return;
    }
  }
}

function handlePipes(game, input, events) {
  const { player, level } = game;
  if (game.pipeCooldown > 0) {
    game.pipeCooldown -= 1 / 60;
    return;
  }
  if (!input.down) return;
  for (const p of level.pipes) {
    const a = { x: p.ax, y: p.ay, w: p.w, h: p.h };
    const b = { x: p.bx, y: p.by, w: p.w, h: p.h };
    if (rectsOverlap(player, a)) {
      player.x = p.bx;
      player.y = p.by;
      game.pipeCooldown = 0.6;
      events.push({ type: 'portal', x: p.bx + p.w / 2, y: p.by + p.h / 2 });
      return;
    }
    if (rectsOverlap(player, b)) {
      player.x = p.ax;
      player.y = p.ay;
      game.pipeCooldown = 0.6;
      events.push({ type: 'portal', x: p.ax + p.w / 2, y: p.ay + p.h / 2 });
      return;
    }
  }
}

function reviveInPlace(game) {
  const p = game.player;
  const safe = p.lastSafe ?? { x: game.level.spawn.x, y: game.level.spawn.y };
  p.x = safe.x;
  p.y = safe.y;
  p.vx = 0;
  p.vy = 0;
}

function collect(game, events) {
  const { player, level } = game;
  const radius = game.magnet > 0 ? MAGNET_RADIUS : 0;
  const c1 = Math.floor((player.x - radius * TILE) / TILE);
  const c2 = Math.floor((player.x + player.w + radius * TILE - 0.001) / TILE);
  const r1 = Math.floor((player.y - radius * TILE) / TILE);
  const r2 = Math.floor((player.y + player.h + radius * TILE - 0.001) / TILE);
  for (let r = r1; r <= r2; r++) {
    for (let c = c1; c <= c2; c++) {
      if (r < 0 || c < 0 || r >= level.height || c >= level.width) continue;
      const cell = level.grid[r][c];
      if (cell === CELL.COIN) {
        level.grid[r][c] = CELL.EMPTY;
        game.coins += 1;
        game.score += COIN_SCORE;
        events.push({ type: 'coin', x: c * TILE + TILE / 2, y: r * TILE + TILE / 2 });
      } else if (cell === CELL.HEART) {
        level.grid[r][c] = CELL.EMPTY;
        game.lives += 1;
        events.push({ type: 'heart', x: c * TILE + TILE / 2, y: r * TILE + TILE / 2 });
      } else if (cell === CELL.INVINCIBLE) {
        level.grid[r][c] = CELL.EMPTY;
        game.invincible = INVINCIBLE_DURATION;
        events.push({ type: 'invincible', x: c * TILE + TILE / 2, y: r * TILE + TILE / 2 });
      } else if (cell === CELL.BIG) {
        level.grid[r][c] = CELL.EMPTY;
        game.big = BIG_DURATION;
        events.push({ type: 'big', x: c * TILE + TILE / 2, y: r * TILE + TILE / 2 });
      } else if (cell === CELL.SHOE) {
        level.grid[r][c] = CELL.EMPTY;
        game.shoe = SHOE_DURATION;
        events.push({ type: 'shoe', x: c * TILE + TILE / 2, y: r * TILE + TILE / 2 });
      } else if (cell === CELL.SHIELD) {
        level.grid[r][c] = CELL.EMPTY;
        game.shield = true;
        events.push({ type: 'shield', x: c * TILE + TILE / 2, y: r * TILE + TILE / 2 });
      } else if (cell === CELL.MAGNET) {
        level.grid[r][c] = CELL.EMPTY;
        game.magnet = MAGNET_DURATION;
        events.push({ type: 'magnet', x: c * TILE + TILE / 2, y: r * TILE + TILE / 2 });
      } else if (cell === CELL.DASH) {
        level.grid[r][c] = CELL.EMPTY;
        game.dash = DASH_DURATION;
        events.push({ type: 'dash', x: c * TILE + TILE / 2, y: r * TILE + TILE / 2 });
      }
    }
  }
}

function resetLevel(game) {
  respawn(game);
  game.timeLeft = game.timeLimit;
  game.invincible = 0;
  game.big = 0;
  game.shoe = 0;
  game.magnet = 0;
  game.dash = 0;
  game.shield = false;
  game.flickerClock = 0;
  game.geyserClock = 0;
  game.crumbleTimers.clear();
  game.level.grid = game.level.initialGrid.map((row) => row.slice());
  for (const e of game.level.enemies) { e.dead = false; e.x = e.startX; e.vx = e.startVx; e.t = 0; e.y = e.baseY; e.shell = false; e.kicked = false; }
  for (const s of game.level.spikes) { s.y = s.startY; s.vy = s.startVy; }
  for (const p of game.level.platforms) resetPlatform(p);
  for (const p of game.level.pendulums) resetPendulum(p);
  game.portalCooldown = 0;
}

export function stepGame(game, input, dt) {
  const events = [];
  if (game.status !== 'playing') return events;
  const { player, level } = game;

  if (game.invincible > 0) game.invincible -= dt;
  if (game.big > 0) game.big -= dt;
  if (game.shoe > 0) game.shoe -= dt;
  if (game.magnet > 0) game.magnet -= dt;
  if (game.dash > 0) game.dash -= dt;
  if (game.portalCooldown > 0) game.portalCooldown -= dt;
  player.jumpMul = game.shoe > 0 ? SHOE_JUMP_MUL : 1;

  game.timeLeft -= dt;
  if (game.timeLeft <= 0) {
    events.push({ type: 'timeout', x: player.x + player.w / 2, y: player.y + player.h / 2 });
    damage(game);
    if (game.status !== 'gameover') resetLevel(game);
    return events;
  }

  updateCrumble(game, dt);
  updateFlicker(game, dt);

  for (const p of level.platforms) stepPlatform(p, dt);
  for (const p of level.pendulums) stepPendulum(p, dt);

  if (game.dash > 0) {
    const dir = player.vx >= 0 ? 1 : -1;
    player.vx = dir * DASH_SPEED;
  }

  events.push(...stepPlayer(player, input, dt, level));

  if (game.dash > 0) {
    const dir = player.vx >= 0 ? 1 : -1;
    player.vx = dir * DASH_SPEED;
  }

  applyPlatformCarry(game);
  handleHeadbonks(game, events);
  handleBouncePads(game, events);
  handleFans(game, events);
  handleBoosts(game, events);
  handleRollers(game);
  handleGeysers(game, dt, events);

  for (const { c, r } of tilesUnder(player)) {
    if (r >= 0 && r < level.height && c >= 0 && c < level.width) {
      if (level.grid[r][c] === CELL.CRUMBLE) touchCrumble(game, c, r);
    }
  }

  if (player.y > level.height * TILE) {
    if (game.invincible > 0) {
      reviveInPlace(game);
      events.push({ type: 'revive' });
    } else {
      damage(game);
      events.push({ type: 'damage' });
    }
  }

  for (const e of level.enemies) { if (!e.dead) stepEnemy(e, dt); }
  for (const s of level.spikes) stepSpike(s, dt);

  for (const e of level.enemies) {
    if (e.dead) continue;
    if (!rectsOverlap(player, e)) continue;
    if (game.big > 0 || game.dash > 0) {
      e.dead = true;
      game.score += COIN_SCORE;
      dropLoot(game, e);
      events.push({ type: 'kill', x: e.x + e.w / 2, y: e.y + e.h / 2 });
    } else if (game.invincible > 0) {
      // 无敌免疫怪物，无事发生
    } else if (player.vy > 0 && player.y + player.h - e.y < TILE * 0.5) {
      if (e.type === 'turtle') {
        if (e.shell) {
          e.kicked = true;
          e.vx = (player.x < e.x ? 1 : -1) * 240;
          player.vy = -STOMP_BOUNCE;
          events.push({ type: 'stomp', x: e.x + e.w / 2, y: e.y + e.h / 2 });
        } else {
          e.shell = true;
          e.vx = 0;
          player.vy = -STOMP_BOUNCE;
          game.score += COIN_SCORE;
          events.push({ type: 'stomp', x: e.x + e.w / 2, y: e.y + e.h / 2 });
        }
      } else {
        e.dead = true;
        player.vy = -STOMP_BOUNCE;
        game.score += COIN_SCORE;
        dropLoot(game, e);
        events.push({ type: 'stomp', x: e.x + e.w / 2, y: e.y + e.h / 2 });
      }
    } else {
      damage(game);
      events.push({ type: 'damage' });
    }
  }

  for (const shell of level.enemies) {
    if (shell.dead || shell.type !== 'turtle' || !shell.shell || !shell.kicked) continue;
    for (const e of level.enemies) {
      if (e.dead || e === shell) continue;
      if (rectsOverlap(shell, e)) {
        e.dead = true;
        game.score += COIN_SCORE;
        dropLoot(game, e);
        events.push({ type: 'kill', x: e.x + e.w / 2, y: e.y + e.h / 2 });
      }
    }
  }

  for (const s of level.spikes) {
    const hb = {
      x: s.x + s.w * 0.25,
      y: s.y + s.h * 0.4,
      w: s.w * 0.5,
      h: s.h * 0.6,
    };
    if (rectsOverlap(player, hb) && game.invincible <= 0 && game.dash <= 0) {
      damage(game);
      events.push({ type: 'damage' });
    }
  }

  for (const p of level.pendulums) {
    if (rectsOverlap(player, p) && game.invincible <= 0 && game.dash <= 0) {
      damage(game);
      events.push({ type: 'damage' });
    }
  }

  collect(game, events);

  handlePortals(game, dt, events);
  handlePipes(game, input, events);

  const exitRect = { x: level.exit.x, y: level.exit.y, w: TILE, h: TILE };
  if (rectsOverlap(player, exitRect)) {
    game.status = 'won';
    game.lives += 1;
    events.push({ type: 'win', x: level.exit.x + TILE / 2, y: level.exit.y + TILE / 2 });
  }

  return events;
}
