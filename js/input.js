import { CANVAS_HEIGHT, CANVAS_WIDTH } from './constants.js';

export function setupInput(canvas, getState, onRestart, onNextLevel) {
  const keys = new Set();
  let dragging = false;

  function toCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * CANVAS_WIDTH) / rect.width,
      y: ((e.clientY - rect.top) * CANVAS_HEIGHT) / rect.height,
    };
  }

  canvas.addEventListener('mousedown', (e) => {
    const state = getState();
    if (state.showHelp) { state.showHelp = false; return; }
    if (state.status === 'level_clear') { onNextLevel(); return; }
    if (state.status === 'victory' || state.status === 'gameover') { onRestart(); return; }

    const pos = toCanvasCoords(e);
    for (let i = 0; i < state.shafts.length; i++) {
      if (Math.abs(pos.x - state.shafts[i].x) < 35) {
        state.selectedShaft = i;
        dragging = true;
        state.shafts[i].y = pos.y;
        state.shafts[i].isAdjusting = true;
        return;
      }
    }
  });

  window.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    const state = getState();
    const pos = toCanvasCoords(e);
    const sh = state.shafts[state.selectedShaft];
    if (sh) {
      sh.y = pos.y;
      sh.isAdjusting = true;
    }
  });

  window.addEventListener('mouseup', () => {
    dragging = false;
    const state = getState();
    for (const sh of state.shafts) sh.isAdjusting = false;
  });

  window.addEventListener('keydown', (e) => {
    const state = getState();
    const key = e.key.toLowerCase();
    if (key === 'r') { onRestart(); return; }
    if (key === 'h' || key === 'escape') { state.showHelp = !state.showHelp; return; }
    if (key === ' ' && state.status === 'level_clear') { onNextLevel(); return; }
    if (key === 'tab') {
      e.preventDefault();
      state.selectedShaft = (state.selectedShaft + 1) % state.shafts.length;
      return;
    }
    if (key === '1' || key === '2' || key === '3') {
      const idx = parseInt(key, 10) - 1;
      if (idx < state.shafts.length) state.selectedShaft = idx;
      return;
    }
    keys.add(key);
  });

  window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));

  return function applyInput(dt) {
    const state = getState();
    if (state.status !== 'playing' || state.showHelp) return;
    const sh = state.shafts[state.selectedShaft];
    if (!sh) return;

    const speed = 180;
    let moved = false;
    if (keys.has('w') || keys.has('arrowup')) { sh.y -= speed * dt; moved = true; }
    if (keys.has('s') || keys.has('arrowdown')) { sh.y += speed * dt; moved = true; }
    if (!dragging) sh.isAdjusting = moved;
  };
}
