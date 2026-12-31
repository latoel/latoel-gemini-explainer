import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const THEME = {
  bgDeep: '#050D14',
  bgMid: '#091824',
  cyan: '#22D3EE',
  emerald: '#10E8B8',
  amber: '#F59E0B',
  text: '#F0F9FF',
  muted: '#94A3B8',
};

export const StarterSample: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const pulse = 1 + Math.sin(frame * 0.1) * 0.04;
  const gridOffset = (frame * 0.6) % 90;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 35%, ${THEME.bgMid}, ${THEME.bgDeep})`,
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: '"Segoe UI", system-ui, sans-serif',
        color: THEME.text,
        padding: 80,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: -90,
          backgroundImage:
            'linear-gradient(to right, rgba(34,211,238,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.08) 1px, transparent 1px)',
          backgroundSize: '90px 90px',
          transform: `translateY(${gridOffset}px)`,
        }}
      />
      <div
        style={{
          padding: '16px 38px',
          borderRadius: 999,
          backgroundColor: 'rgba(16,232,184,0.16)',
          border: `2px solid ${THEME.emerald}`,
          color: THEME.emerald,
          fontSize: 30,
          fontWeight: 800,
          letterSpacing: 3,
          marginBottom: 42,
          transform: `scale(${pop})`,
        }}
      >
        REMOTION SIAP DIPAKAI
      </div>
      <div
        style={{
          fontSize: 92,
          fontWeight: 900,
          textAlign: 'center',
          lineHeight: 1.05,
          transform: `translateY(${interpolate(pop, [0, 1], [40, 0])}px)`,
        }}
      >
        STUDIO VIDEO
        <br />
        <span style={{ color: THEME.cyan }}>60 FPS</span>
      </div>
      <div
        style={{
          marginTop: 52,
          padding: '22px 44px',
          borderRadius: 22,
          backgroundColor: 'rgba(245,158,11,0.16)',
          border: `2px solid ${THEME.amber}`,
          color: THEME.amber,
          fontSize: 34,
          fontWeight: 700,
          transform: `scale(${pulse})`,
        }}
      >
        Panggil: @buat-video-explainer
      </div>
      <div style={{ marginTop: 40, fontSize: 30, color: THEME.muted, textAlign: 'center' }}>
        Komposisi uji coba 5 detik (1080×1920)
      </div>
    </AbsoluteFill>
  );
};
