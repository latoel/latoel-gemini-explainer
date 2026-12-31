import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME, enterSpring, sceneFade, subtleFloat } from '../theme';

export const S04ExtractStudio: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = sceneFade(frame, duration, 12, 14);
  const headPop = enterSpring(frame, fps, 2, 15, 130);
  const termPop = enterSpring(frame, fps, 16, 15, 120);
  const prog = interpolate(frame, [90, 250], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const studioPop = enterSpring(frame, fps, 260, 14, 135);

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
        LANGKAH 3 · SETUP TEMPLATE
      </div>
      <div style={{ textAlign: 'center', fontSize: 64, fontWeight: 900, lineHeight: 1.06, marginBottom: 46, opacity: headPop }}>
        EKSTRAK &amp; <span style={{ color: THEME.emerald }}>NPM INSTALL</span>
      </div>

      {/* Folder mapping card */}
      <div
        style={{
          width: '100%',
          borderRadius: 24,
          padding: '28px 34px',
          backgroundColor: THEME.bgGlass,
          border: `2px solid ${THEME.cyanBorder}`,
          textAlign: 'center',
          marginBottom: 42,
          opacity: headPop,
        }}
      >
        <div style={{ fontFamily: THEME.fontMono, fontSize: 27, color: THEME.textMuted, marginBottom: 6 }}>
          Salin isi folder template-remotion ke:
        </div>
        <div style={{ fontFamily: THEME.fontMono, fontSize: 42, fontWeight: 900, color: THEME.amber }}>
          D:\Video
        </div>
      </div>

      {/* Terminal progress card */}
      <div
        style={{
          width: '100%',
          borderRadius: 28,
          backgroundColor: '#07131D',
          border: `2px solid ${THEME.cyanBorder}`,
          boxShadow: '0 26px 68px rgba(0,0,0,0.6)',
          overflow: 'hidden',
          marginBottom: 46,
          opacity: termPop,
          transform: `translateY(${subtleFloat(frame, 0.032, 5)}px)`,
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
          <span style={{ marginLeft: 14 }}>D:\Video — PowerShell</span>
        </div>
        <div style={{ padding: '36px 38px', fontFamily: THEME.fontMono, fontSize: 29, lineHeight: 1.8 }}>
          <div style={{ color: THEME.cyan }}>&gt; cd D:\Video</div>
          <div style={{ color: THEME.cyan }}>&gt; npm install</div>
          <div style={{ marginTop: 14, height: 14, borderRadius: 999, backgroundColor: 'rgba(148,163,184,0.2)', overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${prog}%`,
                borderRadius: 999,
                background: `linear-gradient(90deg, ${THEME.cyan}, ${THEME.emerald})`,
              }}
            />
          </div>
          <div style={{ color: THEME.emerald, marginTop: 14, opacity: prog >= 100 ? 1 : 0.45 }}>
            {prog >= 100 ? '[OK] Siap! Jalankan: npm run studio' : `Memasang paket... ${Math.round(prog)}%`}
          </div>
        </div>
      </div>

      {/* Studio Ready Badge */}
      <div
        style={{
          width: '100%',
          borderRadius: 24,
          padding: '28px 36px',
          backgroundColor: THEME.emeraldSoft,
          border: `2.5px solid ${THEME.emerald}`,
          textAlign: 'center',
          opacity: studioPop,
          transform: `scale(${0.92 + studioPop * 0.08})`,
        }}
      >
        <div style={{ fontFamily: THEME.fontMono, fontSize: 34, fontWeight: 900, color: THEME.emerald }}>
          localhost:3000 · 60 FPS
        </div>
        <div style={{ fontSize: 28, color: THEME.textPrimary, marginTop: 6 }}>
          Lihat contoh animasi langsung di browser!
        </div>
      </div>
    </AbsoluteFill>
  );
};
