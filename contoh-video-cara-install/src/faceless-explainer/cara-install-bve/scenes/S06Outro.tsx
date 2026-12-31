import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME, enterSpring, sceneFade, subtleFloat } from '../theme';

export const S06Outro: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = sceneFade(frame, duration, 10, 6);
  const cardPop = enterSpring(frame, fps, 2, 13, 126);
  const pulse = 1 + Math.sin(frame * 0.14) * 0.025;

  return (
    <AbsoluteFill style={{ opacity, alignItems: 'center', justifyContent: 'center', padding: '120px 66px' }}>
      <div
        style={{
          width: '100%',
          borderRadius: 42,
          padding: '74px 54px',
          background: 'linear-gradient(160deg, rgba(11,31,46,0.95), rgba(5,13,20,0.97))',
          border: `3px solid ${THEME.cyan}`,
          boxShadow: '0 36px 90px rgba(0,0,0,0.7), 0 0 80px rgba(34,211,238,0.28)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          transform: `scale(${0.9 + cardPop * 0.1}) translateY(${subtleFloat(frame, 0.04, 6)}px)`,
        }}
      >
        <div
          style={{
            width: 152,
            height: 152,
            borderRadius: 40,
            backgroundColor: THEME.emeraldSoft,
            border: `3px solid ${THEME.emerald}`,
            boxShadow: '0 0 48px rgba(16,232,184,0.38)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 76,
            fontWeight: 900,
            color: THEME.emerald,
            marginBottom: 42,
          }}
        >
          ✓
        </div>

        <div style={{ fontFamily: THEME.fontMono, fontSize: 28, letterSpacing: 4, color: THEME.amber, fontWeight: 800, marginBottom: 16 }}>
          SIAP DIPAKAI DI MANA SAJA
        </div>

        <div style={{ fontSize: 72, fontWeight: 900, lineHeight: 1.05, marginBottom: 44 }}>
          PRAKTIS &amp; <span style={{ color: THEME.cyan }}>RAPI</span>
        </div>

        <div
          style={{
            width: '100%',
            padding: '30px 28px',
            borderRadius: 26,
            background: `linear-gradient(90deg, ${THEME.cyan}, ${THEME.emerald})`,
            color: THEME.bgDeep,
            fontFamily: THEME.fontMono,
            fontSize: 34,
            fontWeight: 900,
            transform: `scale(${pulse}) translateY(${interpolate(cardPop, [0, 1], [24, 0])}px)`,
            marginBottom: 30,
          }}
        >
          Paket-Buat-Video-Explainer.zip
        </div>

        <div style={{ fontSize: 28, color: THEME.textMuted }}>
          Remotion 4 · 60 FPS · Full Bahasa Indonesia
        </div>
      </div>
    </AbsoluteFill>
  );
};
