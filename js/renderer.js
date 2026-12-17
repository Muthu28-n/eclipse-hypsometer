import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  NOISE_LIMIT,
  SHAFT_BOTTOM,
  SHAFT_TOP,
} from './constants.js';

export function renderGame(ctx, state) {
  ctx.fillStyle = '#0d0a1a';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  // Subtle starlight dots in observatory sky
  ctx.fillStyle = 'rgba(250, 247, 255, 0.22)';
  for (let i = 0; i < 24; i++) {
    const sx = ((i * 173) % (CANVAS_WIDTH - 40)) + 20;
    const sy = ((i * 97) % 240) + 90;
    ctx.fillRect(sx, sy, 2, 2);
  }

  // Central walkway
  ctx.fillStyle = 'rgba(186, 148, 255, 0.08)';
  ctx.fillRect(40, 305, CANVAS_WIDTH - 80, 50);

  // Solar Penumbra shadow band
  if (state.penumbra.enabled) {
    ctx.fillStyle = 'rgba(18, 12, 38, 0.72)';
    ctx.fillRect(state.penumbra.x, 90, state.penumbra.width, CANVAS_HEIGHT - 110);
    ctx.strokeStyle = 'rgba(186, 148, 255, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(state.penumbra.x, 90, state.penumbra.width, CANVAS_HEIGHT - 110);
  }

  // Vertical shafts & hypsometer nodes
  for (let i = 0; i < state.shafts.length; i++) {
    const sh = state.shafts[i];
    const selected = i === state.selectedShaft;

    ctx.strokeStyle = selected ? '#ba94ff' : 'rgba(186, 148, 255, 0.3)';
    ctx.lineWidth = selected ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(sh.x, SHAFT_TOP);
    ctx.lineTo(sh.x, SHAFT_BOTTOM);
    ctx.stroke();

    // Target step
    ctx.strokeStyle = sh.aligned ? '#58d68d' : '#ffd166';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sh.x - 22, sh.targetY);
    ctx.lineTo(sh.x + 22, sh.targetY);
    ctx.stroke();

    // Hypsometer node
    ctx.fillStyle = sh.aligned ? '#58d68d' : selected ? '#ba94ff' : '#8e7ab5';
    ctx.beginPath();
    ctx.arc(sh.x, sh.y, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0d0a1a';
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(i + 1), sh.x, sh.y + 1);
  }

  // Sentries
  for (const s of state.sentries) {
    ctx.fillStyle = '#ff5c8a';
    ctx.beginPath();
    ctx.arc(s.x, s.y, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 92, 138, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(s.x, s.y, 38, 0, Math.PI * 2);
    ctx.stroke();
  }

  // HUD
  ctx.fillStyle = 'rgba(16, 12, 30, 0.88)';
  ctx.fillRect(14, 14, CANVAS_WIDTH - 28, 64);
  ctx.strokeStyle = 'rgba(186, 148, 255, 0.3)';
  ctx.strokeRect(14, 14, CANVAS_WIDTH - 28, 64);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#faf7ff';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText(state.config.name, 28, 36);
  ctx.fillStyle = '#cfc6e6';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText(state.config.subtitle, 28, 58);

  // Noise bar
  const barX = CANVAS_WIDTH - 360;
  const pct = state.noise / NOISE_LIMIT;
  ctx.fillStyle = '#241c3d';
  ctx.fillRect(barX, 26, 190, 16);
  ctx.fillStyle = pct > 0.75 ? '#ff5c8a' : pct > 0.45 ? '#ffd166' : '#58d68d';
  ctx.fillRect(barX, 26, 190 * pct, 16);
  ctx.fillStyle = '#faf7ff';
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.fillText(`Noise: ${Math.round(state.noise)}% / 100%`, barX, 58);

  ctx.textAlign = 'right';
  ctx.fillStyle = state.timeLeft <= 10 ? '#ff5c8a' : '#ba94ff';
  ctx.font = 'bold 18px system-ui, sans-serif';
  ctx.fillText(`${state.timeLeft.toFixed(1)}s`, CANVAS_WIDTH - 28, 38);
  ctx.fillStyle = '#faf7ff';
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillText(`Score: ${state.score}`, CANVAS_WIDTH - 28, 59);

  if (state.showHelp) {
    drawOverlay(ctx, 'How to Play: Eclipse Hypsometer', 'Use W/S or Drag to align shafts to yellow targets. Adjust inside the dark Penumbra to stay quiet!', 'Click or press H / ESC to resume', '#ba94ff');
  } else if (state.status === 'level_clear') {
    drawOverlay(ctx, `Level ${state.level} Complete!`, `Score: ${state.score}`, `Press SPACE or Click for Level ${state.level + 1}`, '#58d68d');
  } else if (state.status === 'victory') {
    drawOverlay(ctx, 'Observatory Master! You Win!', `Final Score: ${state.score}`, 'Press R or Click to play again', '#58d68d');
  } else if (state.status === 'gameover') {
    drawOverlay(ctx, 'Mission Failed!', state.failReason, 'Press R or Click to try again', '#ff5c8a');
  }
}

function drawOverlay(ctx, title, sub, action, color) {
  ctx.save();
  ctx.fillStyle = 'rgba(9, 7, 18, 0.86)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.textAlign = 'center';
  ctx.fillStyle = color;
  ctx.font = 'bold 32px system-ui, sans-serif';
  ctx.fillText(title, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 - 30);
  ctx.fillStyle = '#faf7ff';
  ctx.font = '16px system-ui, sans-serif';
  ctx.fillText(sub, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 12);
  ctx.fillStyle = '#cfc6e6';
  ctx.font = '14px system-ui, sans-serif';
  ctx.fillText(action, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 52);
  ctx.restore();
}
