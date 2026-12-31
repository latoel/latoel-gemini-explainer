import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME, enterSpring, sceneFade, subtleFloat } from '../theme';

export const S01Hook: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = sceneFade(frame, duration, 10, 14);
  const iconPop = enterSpring(frame, fps, 2, 13, 130);
  const textPop = enterSpring(frame, fps, 12, 14, 132);
  const pillPop = enterSpring(frame, fps, 30, 14, 135);
  const rot = frame * 0.5;

  return (
    <AbsoluteFill style={{ opacity, alignItems: 'center', justifyContent: 'center', padding: '126px 72px' }}>
      <div
        style={{
          position: 'relative',
          width: 340,
          height: 340,
          marginBottom: 68,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${iconPop}) translateY(${subtleFloat(frame, 0.045, 9)}px)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            border: `4px dashed ${THEME.cyan}`,
            transform: `rotate(${rot}deg)`,
            opacity: 0.72,
          }}
        />
        <div
          style={{
            width: 196,
            height: 196,
            borderRadius: 48,
            backgroundColor: THEME.bgCard,
            border: `3px solid ${THEME.emerald}`,
            boxShadow: '0 0 60px rgba(16,232,184,0.34)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="96" height="96" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="4" width="14" height="16" rx="3" stroke={THEME.cyan} strokeWidth="2" />
            <path d="M16 9.5L22 6V18L16 14.5V9.5Z" stroke={THEME.emerald} strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <div style={{ textAlign: 'center', opacity: textPop, transform: `translateY(${interpolate(textPop, [0, 1], [44, 0])}px)` }}>
        <div style={{ fontFamily: THEME.fontMono, fontSize: 28, letterSpacing: 4, color: THEME.emerald, fontWeight: 700, marginBottom: 20 }}>
          TUTORIAL · CUKUP 2 MENIT
        </div>
        <div style={{ fontSize: 82, fontWeight: 900, lineHeight: 1.04, letterSpacing: -1.5 }}>
          CARA INSTALL
          <br />
          <span style={{ color: THEME.cyan }}>VIDEO EXPLAINER</span>
        </div>
        <div style={{ marginTop: 32, fontSize: 36, color: THEME.textMuted, lineHeight: 1.35, maxWidth: 820, marginInline: 'auto' }}>
          Pasang di laptop lain &amp; langsung render video 60 fps sendiri!
        </div>
      </div>

      <div
        style={{
          marginTop: 58,
          padding: '20px 44px',
          borderRadius: 999,
          backgroundColor: THEME.amberSoft,
          border: `2px solid ${THEME.amber}`,
          color: THEME.amber,
          fontFamily: THEME.fontMono,
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: 2,
          transform: `scale(${pillPop})`,
          opacity: pillPop,
        }}
      >
        4 LANGKAH MUDAH
      </div>
    </AbsoluteFill>
  );
};
