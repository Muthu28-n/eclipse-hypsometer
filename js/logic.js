import {
  CANVAS_WIDTH,
  MAX_LEVEL,
  NOISE_LIMIT,
  SHAFT_BOTTOM,
  SHAFT_TOP,
  TARGET_TOLERANCE,
} from './constants.js';

export function updateGame(state, dt) {
  if (state.status !== 'playing' || state.showHelp) return;

  state.timeLeft -= dt;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    state.status = 'gameover';
    state.failReason = "Time's Up! Eclipse window closed.";
    return;
  }

  // Move solar penumbra
  if (state.penumbra.enabled) {
    state.penumbra.x += state.penumbra.vx * dt;
    if (state.penumbra.x < 40) {
      state.penumbra.x = 40;
      state.penumbra.vx = Math.abs(state.penumbra.vx);
    } else if (state.penumbra.x + state.penumbra.width > CANVAS_WIDTH - 40) {
      state.penumbra.x = CANVAS_WIDTH - 40 - state.penumbra.width;
      state.penumbra.vx = -Math.abs(state.penumbra.vx);
    }
  }

  // Move sentries along central walkway
  for (const s of state.sentries) {
    s.x += s.vx * dt;
    if (s.x < 100) {
      s.x = 100;
      s.vx = Math.abs(s.vx);
    } else if (s.x > CANVAS_WIDTH - 100) {
      s.x = CANVAS_WIDTH - 100;
      s.vx = -Math.abs(s.vx);
    }
  }

  // Check shaft adjustments & noise
  let anyAdjusting = false;
  let muffled = false;

  for (const shaft of state.shafts) {
    shaft.y = Math.max(SHAFT_TOP, Math.min(SHAFT_BOTTOM, shaft.y));
    shaft.aligned = Math.abs(shaft.y - shaft.targetY) <= TARGET_TOLERANCE;
    if (shaft.isAdjusting) {
      anyAdjusting = true;
      if (
        state.penumbra.enabled &&
        shaft.x >= state.penumbra.x &&
        shaft.x <= state.penumbra.x + state.penumbra.width
      ) {
        muffled = true;
      }
    }
  }

  if (anyAdjusting) {
    const rate = muffled ? state.config.noiseRate * 0.2 : state.config.noiseRate;
    state.noise = Math.min(NOISE_LIMIT, state.noise + rate * dt);
  } else {
    state.noise = Math.max(0, state.noise - 32 * dt);
  }

  if (state.noise >= NOISE_LIMIT && state.sentries.length > 0) {
    state.status = 'gameover';
    state.failReason = 'SENTRY WOKE UP! Adjust inside the dark Penumbra.';
    return;
  }

  if (state.shafts.every((s) => s.aligned)) {
    state.score += 200 + Math.round(state.timeLeft * 10);
    state.status = state.level < MAX_LEVEL ? 'level_clear' : 'victory';
  }
}
