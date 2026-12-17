export const CANVAS_WIDTH = 960;
export const CANVAS_HEIGHT = 600;
export const MAX_LEVEL = 6;

export const SHAFT_TOP = 130;
export const SHAFT_BOTTOM = 530;
export const TARGET_TOLERANCE = 14;
export const NOISE_LIMIT = 100;

export const LEVEL_CONFIGS = {
  1: {
    name: 'Level 1: Observatory Tutorial',
    subtitle: 'Align 1 hypsometer node to the glowing target. No sentries yet!',
    shaftCount: 1,
    sentryCount: 0,
    penumbraEnabled: false,
    penumbraSpeed: 0,
    noiseRate: 25,
    timeLimit: 120,
  },
  2: {
    name: 'Level 2: Split-Lane Balconies',
    subtitle: 'Align 2 shafts without waking the central walkway sentry!',
    shaftCount: 2,
    sentryCount: 1,
    penumbraEnabled: true,
    penumbraSpeed: 70,
    noiseRate: 48,
    timeLimit: 120,
  },
  3: {
    name: 'Level 3: Penumbra Drift',
    subtitle: 'Adjust inside the dark Solar Penumbra to muffle your noise.',
    shaftCount: 2,
    sentryCount: 1,
    penumbraEnabled: true,
    penumbraSpeed: 95,
    noiseRate: 58,
    timeLimit: 120,
  },
  4: {
    name: 'Level 4: Twin Sentry Walk',
    subtitle: '2 sound-sensitive sentries patrol the central walkway!',
    shaftCount: 2,
    sentryCount: 2,
    penumbraEnabled: true,
    penumbraSpeed: 110,
    noiseRate: 65,
    timeLimit: 120,
  },
  5: {
    name: 'Level 5: Triple-Shaft Dome',
    subtitle: 'Measure 3 vertical shafts while timing the creeping penumbra.',
    shaftCount: 3,
    sentryCount: 2,
    penumbraEnabled: true,
    penumbraSpeed: 120,
    noiseRate: 70,
    timeLimit: 120,
  },
  6: {
    name: 'Level 6: Total Eclipse',
    subtitle: 'Final Stage: 3 shafts, 2 fast sentries, high noise sensitivity!',
    shaftCount: 3,
    sentryCount: 2,
    penumbraEnabled: true,
    penumbraSpeed: 145,
    noiseRate: 82,
    timeLimit: 120,
  },
};
