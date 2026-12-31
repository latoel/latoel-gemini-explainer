import { Easing, interpolate, spring } from 'remotion';

export const VIDEO_CONFIG = {
  id: 'FE-cara-install-bve',
  width: 1080,
  height: 1920,
  fps: 60,
  durationInFrames: 3332, // 55.52s @ 60 fps
} as const;

export const ASSET_BASE = 'faceless-explainer/cara-install-bve';

// midnight-cyan brand theme
export const THEME = {
  bgDeep: '#050D14',
  bgMid: '#091824',
  bgCard: '#0B1F2E',
  bgGlass: 'rgba(11, 31, 46, 0.84)',
  cyan: '#22D3EE',
  cyanSoft: 'rgba(34, 211, 238, 0.16)',
  cyanBorder: 'rgba(34, 211, 238, 0.46)',
  emerald: '#10E8B8',
  emeraldSoft: 'rgba(16, 232, 184, 0.16)',
  amber: '#F59E0B',
  amberSoft: 'rgba(245, 158, 11, 0.18)',
  textPrimary: '#F0F9FF',
  textMuted: '#94A3B8',
  fontDisplay: '"Segoe UI", "Inter", system-ui, -apple-system, sans-serif',
  fontMono: '"Cascadia Code", "Consolas", ui-monospace, monospace',
} as const;

export const SCENES = {
  hook: { from: 0, duration: 372 },        // 0.0s - 6.2s
  prereq: { from: 372, duration: 618 },    // 6.2s - 16.5s
  skill: { from: 990, duration: 660 },     // 16.5s - 27.5s
  extract: { from: 1650, duration: 720 },  // 27.5s - 39.5s
  create: { from: 2370, duration: 630 },   // 39.5s - 50.0s
  outro: { from: 3000, duration: 332 },    // 50.0s - 55.52s
} as const;

export const enterSpring = (frame: number, fps: number, delay = 0, damping = 16, stiffness = 132) =>
  spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping, stiffness, mass: 0.9 },
  });

export const sceneFade = (frame: number, duration: number, inFrames = 14, outFrames = 14) => {
  const fadeIn = interpolate(frame, [0, inFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const fadeOut = interpolate(frame, [Math.max(inFrames, duration - outFrames), duration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });
  return fadeIn * fadeOut;
};

export const subtleFloat = (frame: number, speed = 0.04, amp = 7, offset = 0) =>
  Math.sin(frame * speed + offset) * amp;
