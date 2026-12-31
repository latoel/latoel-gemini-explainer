import React from 'react';
import { AbsoluteFill, random, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const HudBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const gridOffset = (frame * 0.45) % 90;
  const glowShift = Math.sin(frame * 0.015) * 40;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at ${50 + glowShift * 0.25}% 30%, #0E2B40 0%, ${THEME.bgMid} 44%, ${THEME.bgDeep} 100%)`,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: -90,
          backgroundImage: `
            linear-gradient(to right, rgba(34,211,238,0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(34,211,238,0.06) 1px, transparent 1px)
          `,
          backgroundSize: '90px 90px',
          transform: `translate3d(0, ${gridOffset}px, 0)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 740,
          height: 740,
          borderRadius: '50%',
          top: -220 + glowShift * 0.5,
          left: -180,
          background: 'radial-gradient(circle, rgba(34,211,238,0.20) 0%, rgba(34,211,238,0) 68%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 680,
          height: 680,
          borderRadius: '50%',
          bottom: -200 - glowShift * 0.5,
          right: -180,
          background: 'radial-gradient(circle, rgba(16,232,184,0.16) 0%, rgba(16,232,184,0) 68%)',
        }}
      />
      {Array.from({ length: 16 }).map((_, i) => {
        const baseX = random(`bve-px-${i}`) * 1080;
        const baseY = random(`bve-py-${i}`) * 1920;
        const speed = 0.25 + random(`bve-ps-${i}`) * 0.5;
        const size = 3 + random(`bve-sz-${i}`) * 5;
        const y = (baseY - frame * speed + 1920 * 4) % 1920;
        const alpha = 0.14 + 0.18 * (0.5 + 0.5 * Math.sin(frame * 0.04 + i * 1.6));
        const color = i % 3 === 0 ? THEME.emerald : i % 5 === 0 ? THEME.amber : THEME.cyan;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: baseX,
              top: y,
              width: size,
              height: size,
              borderRadius: '50%',
              backgroundColor: color,
              opacity: alpha,
              boxShadow: `0 0 ${size * 3}px ${color}`,
            }}
          />
        );
      })}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 50%, transparent 56%, rgba(3,8,13,0.62) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
