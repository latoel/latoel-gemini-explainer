import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME, enterSpring, sceneFade, subtleFloat } from '../theme';

const CHECKLIST = ['Topik & Durasi', 'Suara Cewek / Cowok', 'Tema Warna', 'Aset Otomatis'];

export const S05CreateVideo: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = sceneFade(frame, duration, 12, 14);
  const headPop = enterSpring(frame, fps, 2, 15, 130);
  const promptPop = enterSpring(frame, fps, 18, 15, 124);
  const renderPop = enterSpring(frame, fps, 220, 14, 130);

  return (
    <AbsoluteFill style={{ opacity, alignItems: 'center', justifyContent: 'center', padding: '126px 68px 110px' }}>
      <div
        style={{
          padding: '12px 32px',
          borderRadius: 999,
          backgroundColor: THEME.amberSoft,
          border: `2px solid ${THEME.amber}`,
          fontFamily: THEME.fontMono,
          fontSize: 26,
          fontWeight: 800,
          letterSpacing: 3,
          color: THEME.amber,
          marginBottom: 22,
          opacity: headPop,
        }}
      >
        LANGKAH 4 · BUAT &amp; RENDER
      </div>
      <div style={{ textAlign: 'center', fontSize: 64, fontWeight: 900, lineHeight: 1.06, marginBottom: 44, opacity: headPop }}>
        PANGGIL <span style={{ color: THEME.cyan }}>@BUAT-VIDEO</span>
      </div>

      {/* Chat Prompt Bubble */}
      <div
        style={{
          width: '100%',
          borderRadius: 30,
          padding: '38px 42px',
          backgroundColor: THEME.bgGlass,
          border: `2.5px solid ${THEME.cyan}`,
          boxShadow: '0 0 44px rgba(34,211,238,0.2)',
          marginBottom: 40,
          opacity: promptPop,
          transform: `translateY(${subtleFloat(frame, 0.036, 5)}px)`,
        }}
      >
        <div style={{ fontFamily: THEME.fontMono, fontSize: 34, fontWeight: 800, color: THEME.cyan, marginBottom: 14 }}>
          @buat-video-explainer
        </div>
        <div style={{ fontSize: 34, color: THEME.textPrimary, fontWeight: 700 }}>
          &ldquo;Buat video baru dari nol!&rdquo;
        </div>
      </div>

      {/* Intake Checklist Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, justifyContent: 'center', marginBottom: 48 }}>
        {CHECKLIST.map((label, idx) => {
          const p = enterSpring(frame, fps, 48 + idx * 24, 14, 132);
          return (
            <div
              key={label}
              style={{
                padding: '18px 30px',
                borderRadius: 999,
                backgroundColor: THEME.emeraldSoft,
                border: `2px solid ${THEME.emerald}`,
                color: THEME.emerald,
                fontSize: 30,
                fontWeight: 800,
                opacity: p,
                transform: `scale(${0.86 + p * 0.14})`,
              }}
            >
              ✓ {label}
            </div>
          );
        })}
      </div>

      {/* Final Render Command */}
      <div
        style={{
          width: '100%',
          borderRadius: 26,
          padding: '32px 36px',
          backgroundColor: '#07131D',
          border: `2px solid ${THEME.amber}`,
          opacity: renderPop,
          transform: `translateY(${interpolate(renderPop, [0, 1], [36, 0])}px)`,
        }}
      >
        <div style={{ fontFamily: THEME.fontMono, fontSize: 22, color: THEME.amber, marginBottom: 10, fontWeight: 700 }}>
          RENDER KE MP4 DI POWERSHELL:
        </div>
        <div style={{ fontFamily: THEME.fontMono, fontSize: 27, color: THEME.textPrimary, lineHeight: 1.5 }}>
          npx remotion render ID out/video.mp4
        </div>
      </div>
    </AbsoluteFill>
  );
};
