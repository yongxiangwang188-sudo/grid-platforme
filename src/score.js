export const BEST_KEY = 'grid-platformer-best';

export function loadBest(storage) {
  const v = Number(storage.getItem(BEST_KEY));
  return Number.isFinite(v) ? v : 0;
}

export function saveBest(storage, score) {
  if (score > loadBest(storage)) {
    storage.setItem(BEST_KEY, score);
  }
}
