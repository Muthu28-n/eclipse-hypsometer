import { CANVAS_WIDTH, LEVEL_CONFIGS, SHAFT_BOTTOM, SHAFT_TOP } from './constants.js';

export function createGameState(level = 1, carryScore = 0) {
  const cfg = LEVEL_CONFIGS[level];
  const shafts = [];
  const spacing = CANVAS_WIDTH / (cfg.shaftCount + 1);

  for (let i = 0; i < cfg.shaftCount; i++) {
    const x = Math.round(spacing * (i + 1));
    const targetY = SHAFT_TOP + 60 + Math.random() * (SHAFT_BOTTOM - SHAFT_TOP - 120);
    const startY = targetY > 330 ? SHAFT_TOP + 40 : SHAFT_BOTTOM - 40;
    shafts.push({
      id: i,
      x,
      y: startY,
      targetY,
      aligned: false,
      isAdjusting: false,
    });
  }

  const sentries = [];
  for (let i = 0; i < cfg.sentryCount; i++) {
    sentries.push({
      x: 200 + i * 350,
      y: 330,
      vx: (i % 2 === 0 ? 1 : -1) * (95 + level * 15),
      hearingRadius: 185,
    });
  }

  return {
    status: 'playing',
    showHelp: false,
    level,
    config: cfg,
    timeLeft: cfg.timeLimit,
    score: carryScore,
    noise: 0,
    selectedShaft: 0,
    shafts,
    sentries,
    penumbra: {
      enabled: cfg.penumbraEnabled,
      x: 160,
      width: 170,
      vx: cfg.penumbraSpeed,
    },
    failReason: '',
  };
}
