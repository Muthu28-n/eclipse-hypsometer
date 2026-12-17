import { setupInput } from './input.js';
import { updateGame } from './logic.js';
import { renderGame } from './renderer.js';
import { createGameState } from './state.js';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const btnRestart = document.getElementById('btn-restart');
const btnHelp = document.getElementById('btn-help');
const levelSelect = document.getElementById('level-select');

let state = createGameState(1);

function restartGame() {
  state = createGameState(1);
  levelSelect.value = '1';
}

function nextLevel() {
  const next = state.level + 1;
  state = createGameState(next, state.score);
  levelSelect.value = String(next);
}

const applyInput = setupInput(canvas, () => state, restartGame, nextLevel);

btnRestart.addEventListener('click', () => { restartGame(); canvas.focus(); });
btnHelp.addEventListener('click', () => { state.showHelp = !state.showHelp; });
levelSelect.addEventListener('change', () => {
  state = createGameState(parseInt(levelSelect.value, 10) || 1);
  canvas.focus();
});

let lastTime = performance.now();
function gameLoop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  applyInput(dt);
  updateGame(state, dt);
  renderGame(ctx, state);
  requestAnimationFrame(gameLoop);
}
requestAnimationFrame(gameLoop);
