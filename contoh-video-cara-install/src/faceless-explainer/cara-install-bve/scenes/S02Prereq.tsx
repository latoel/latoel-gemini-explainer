import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME, enterSpring, sceneFade, subtleFloat } from '../theme';

const ITEMS = [
  { name: 'Node.js (LTS)', sub: 'nodejs.org → Next sampai selesai', color: THEME.emerald, delay: 20 },
  { name: 'Google Chrome', sub: 'Browser standar untuk render frame', color: THEME.cyan, delay: 38 },
];

export const S02Prereq: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = sceneFade(frame, duration, 12, 14);
  const headPop = enterSpring(frame, fps, 2, 15, 130);
  const termPop = enterSpring(frame, fps, 70, 15, 122);
  const showOk1 = frame > 140;
  const showOk2 = frame > 200;

  return (
    <AbsoluteFill style={{ opacity, alignItems: 'center', justifyContent: 'center', padding: '126px 68px 110px' }}>
      <div
        style={{
          padding: '12px 32px',
          borderRadius: 999,
          backgroundColor: THEME.cyanSoft,
          border: `2px solid ${THEME.cyan}`,
          fontFamily: THEME.fontMono,
          fontSize: 26,
          fontWeight: 800,
          letterSpacing: 3,
          color: THEME.cyan,
          marginBottom: 22,
          opacity: headPop,
        }}
      >
        LANGKAH 1 · SIAPKAN LAPTOP
      </div>
      <div style={{ textAlign: 'center', fontSize: 66, fontWeight: 900, marginBottom: 46, opacity: headPop }}>
        INSTALL <span style={{ color: THEME.emerald }}>NODE.JS &amp; CHROME</span>
      </div>

      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 24, marginBottom: 52 }}>
        {ITEMS.map((item) => {
          const p = enterSpring(frame, fps, item.delay, 14, 132);
          return (
            <div
              key={item.name}
              style={{
                borderRadius: 26,
                padding: '32px 38px',
                backgroundColor: THEME.bgGlass,
                border: `2.5px solid ${item.color}`,
                display: 'flex',
                alignItems: 'center',
                gap: 28,
                opacity: p,
                transform: `translateX(${interpolate(p, [0, 1], [-64, 0])}px)`,
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 20,
                  backgroundColor: `${item.color}24`,
                  border: `2px solid ${item.color}`,
                  color: item.color,
                  fontSize: 38,
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                ✓
              </div>
              <div>
                <div style={{ fontSize: 42, fontWeight: 900, color: THEME.textPrimary }}>{item.name}</div>
                <div style={{ fontSize: 28, color: THEME.textMuted, marginTop: 4 }}>{item.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Simulated PowerShell card */}
      <div
        style={{
          width: '100%',
          borderRadius: 28,
          backgroundColor: '#07131D',
          border: `2px solid ${THEME.cyanBorder}`,
          boxShadow: '0 26px 68px rgba(0,0,0,0.6)',
          overflow: 'hidden',
          opacity: termPop,
          transform: `translateY(${interpolate(termPop, [0, 1], [50, 0]) + subtleFloat(frame, 0.032, 5)}px)`,
        }}
      >
        <div
          style={{
            height: 48,
            backgroundColor: '#0C2233',
            borderBottom: `1px solid ${THEME.cyanBorder}`,
            display: 'flex',
            alignItems: 'center',
            padding: '0 24px',
            gap: 10,
            fontFamily: THEME.fontMono,
            fontSize: 20,
            color: THEME.textMuted,
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#EF4444' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: THEME.amber }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: THEME.emerald }} />
          <span style={{ marginLeft: 14 }}>Windows PowerShell</span>
        </div>
        <div style={{ padding: '34px 36px', fontFamily: THEME.fontMono, fontSize: 27, lineHeight: 1.75 }}>
          <div style={{ color: THEME.cyan }}>&gt; .\Cek_Syarat_Laptop.ps1</div>
          <div style={{ color: THEME.emerald, opacity: showOk1 ? 1 : 0 }}>[OK] Node.js: v22 LTS</div>
          <div style={{ color: THEME.emerald, opacity: showOk1 ? 1 : 0 }}>[OK] npm: tersedia</div>
          <div style={{ color: THEME.emerald, opacity: showOk2 ? 1 : 0 }}>[OK] Google Chrome ditemukan</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
