export function createInput(target) {
  const state = { left: false, right: false, down: false, jump: false };
  const onDown = (e) => {
    const k = e.key;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') state.left = true;
    if (k === 'ArrowRight' || k === 'd' || k === 'D') state.right = true;
    if (k === 'ArrowDown' || k === 's' || k === 'S') state.down = true;
    if (k === ' ' || k === 'ArrowUp' || k === 'w' || k === 'W') {
      if (!e.repeat) state.jump = true;
    }
  };
  const onUp = (e) => {
    const k = e.key;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') state.left = false;
    if (k === 'ArrowRight' || k === 'd' || k === 'D') state.right = false;
    if (k === 'ArrowDown' || k === 's' || k === 'S') state.down = false;
  };
  target.addEventListener('keydown', onDown);
  target.addEventListener('keyup', onUp);
  return {
    state,
    clearJump() { state.jump = false; },
    destroy() {
      target.removeEventListener('keydown', onDown);
      target.removeEventListener('keyup', onUp);
    },
  };
}
