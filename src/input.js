export function createInput(target) {
  const state = { left: false, right: false, down: false, jump: false, jumpPressed: false };
  const onDown = (e) => {
    const k = e.key;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') state.left = true;
    if (k === 'ArrowRight' || k === 'd' || k === 'D') state.right = true;
    if (k === 'ArrowDown' || k === 's' || k === 'S') state.down = true;
    if (k === ' ' || k === 'ArrowUp' || k === 'w' || k === 'W') {
      state.jump = true;
      if (!e.repeat) state.jumpPressed = true;
    }
  };
  const onUp = (e) => {
    const k = e.key;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') state.left = false;
    if (k === 'ArrowRight' || k === 'd' || k === 'D') state.right = false;
    if (k === 'ArrowDown' || k === 's' || k === 'S') state.down = false;
    if (k === ' ' || k === 'ArrowUp' || k === 'w' || k === 'W') state.jump = false;
  };
  target.addEventListener('keydown', onDown);
  target.addEventListener('keyup', onUp);

  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  let touchCleanups = [];
  if (isTouch) {
    const touchPanel = document.getElementById('touch');
    if (touchPanel) touchPanel.style.display = 'block';
    const bind = (id, setOn, setOff) => {
      const el = document.getElementById(id);
      if (!el) return;
      const start = (e) => { e.preventDefault(); setOn(); };
      const end = (e) => { e.preventDefault(); setOff(); };
      el.addEventListener('touchstart', start, { passive: false });
      el.addEventListener('touchend', end, { passive: false });
      el.addEventListener('touchcancel', end, { passive: false });
      touchCleanups.push(() => {
        el.removeEventListener('touchstart', start);
        el.removeEventListener('touchend', end);
        el.removeEventListener('touchcancel', end);
      });
    };
    bind('btnLeft', () => { state.left = true; }, () => { state.left = false; });
    bind('btnRight', () => { state.right = true; }, () => { state.right = false; });
    bind('btnDown', () => { state.down = true; }, () => { state.down = false; });
    bind('btnJump', () => { state.jump = true; state.jumpPressed = true; }, () => { state.jump = false; });
  }

  return {
    state,
    clearJump() { state.jumpPressed = false; },
    destroy() {
      target.removeEventListener('keydown', onDown);
      target.removeEventListener('keyup', onUp);
      touchCleanups.forEach((fn) => fn());
    },
  };
}
