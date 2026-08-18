import {
  TILE, GRAVITY, MOVE_SPEED, JUMP_SPEED,
  PLAYER_W, PLAYER_H, PLAYER_H_CROUCH,
} from './constants.js';
import { CELL } from './level.js';

export function isSolid(cell) {
  return cell === CELL.SOLID || cell === CELL.CRUMBLE;
}

export function createPlayer(x, y) {
  return {
    x, y, vx: 0, vy: 0,
    w: PLAYER_W, h: PLAYER_H,
    onGround: false,
    crouching: false,
    lastSafe: null,
  };
}

export function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function tilesInRect(x, y, w, h) {
  const minC = Math.floor(x / TILE);
  const maxC = Math.floor((x + w - 0.001) / TILE);
  const minR = Math.floor(y / TILE);
  const maxR = Math.floor((y + h - 0.001) / TILE);
  const out = [];
  for (let r = minR; r <= maxR; r++) {
    for (let c = minC; c <= maxC; c++) out.push({ c, r });
  }
  return out;
}

export function stepPlayer(p, input, dt, level) {
  const events = [];

  const wasH = p.h;
  p.crouching = input.down && p.onGround;
  const targetH = p.crouching ? PLAYER_H_CROUCH : PLAYER_H;
  if (targetH !== wasH && p.onGround) {
    p.y += (wasH - targetH);
  }
  p.h = targetH;

  const dir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  p.vx = dir * MOVE_SPEED;
  p.x += p.vx * dt;

  if (p.x < 0) p.x = 0;
  if (p.x + p.w > level.width * TILE) p.x = level.width * TILE - p.w;

  for (const { c, r } of tilesInRect(p.x, p.y, p.w, p.h)) {
    if (r < 0 || r >= level.height || c < 0 || c >= level.width) continue;
    if (!isSolid(level.grid[r][c])) continue;
    if (p.vx > 0) p.x = c * TILE - p.w;
    else if (p.vx < 0) p.x = (c + 1) * TILE;
    p.vx = 0;
  }

  if (input.jump && p.onGround) {
    p.vy = -JUMP_SPEED;
    p.onGround = false;
  }

  p.vy += GRAVITY * dt;
  p.y += p.vy * dt;

  p.onGround = false;
  for (const { c, r } of tilesInRect(p.x, p.y, p.w, p.h)) {
    if (r < 0 || r >= level.height || c < 0 || c >= level.width) continue;
    if (!isSolid(level.grid[r][c])) continue;
    if (p.vy > 0) {
      p.y = r * TILE - p.h;
      p.onGround = true;
      p.vy = 0;
    } else if (p.vy < 0) {
      p.y = (r + 1) * TILE;
      p.vy = 0;
    }
  }

  if (p.onGround) p.lastSafe = { x: p.x, y: p.y };

  if (p.y > level.height * TILE) {
    events.push({ type: 'fall' });
  }
  return events;
}
