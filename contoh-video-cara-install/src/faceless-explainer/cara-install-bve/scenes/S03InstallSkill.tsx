import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME, enterSpring, sceneFade, subtleFloat } from '../theme';

const STEPS = [
  { num: '1', text: 'Buka Skills Manager di akun Gemini', color: THEME.cyan, delay: 22 },
  { num: '2', text: 'Buat skill: buat-video-explainer', color: THEME.emerald, delay: 56 },
  { num: '3', text: 'Tempel isi file SKILL.md', color: THEME.amber, delay: 90 },
  { num: '4', text: 'Klik Simpan — selesai!', color: THEME.emerald, delay: 124 },
];

export const S03InstallSkill: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = sceneFade(frame, duration, 12, 14);
  const headPop = enterSpring(frame, fps, 2, 15, 130);
  const cardPop = enterSpring(frame, fps, 14, 15, 122);

  return (
    <AbsoluteFill style={{ opacity, alignItems: 'center', justifyContent: 'center', padding: '126px 68px 110px' }}>
      <div
        style={{
          padding: '12px 32px',
          borderRadius: 999,
          backgroundColor: THEME.emeraldSoft,
          border: `2px solid ${THEME.emerald}`,
          fontFamily: THEME.fontMono,
          fontSize: 26,
          fontWeight: 800,
          letterSpacing: 3,
          color: THEME.emerald,
          marginBottom: 22,
          opacity: headPop,
        }}
      >
        LANGKAH 2 · PASANG SKILL
      </div>
      <div style={{ textAlign: 'center', fontSize: 64, fontWeight: 900, lineHeight: 1.06, marginBottom: 44, opacity: headPop }}>
        IMPORT KE <span style={{ color: THEME.cyan }}>GEMINI</span>
      </div>

      {/* File badge */}
      <div
        style={{
          width: '100%',
          borderRadius: 24,
          padding: '26px 34px',
          backgroundColor: '#07131D',
          border: `2px solid ${THEME.amber}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 42,
          opacity: cardPop,
          transform: `translateY(${subtleFloat(frame, 0.035, 5)}px)`,
        }}
      >
        <div style={{ fontFamily: THEME.fontMono, fontSize: 26, color: THEME.amber, fontWeight: 800 }}>
          skill\buat-video-explainer\SKILL.md
        </div>
        <div
          style={{
            padding: '8px 20px',
            borderRadius: 12,
            backgroundColor: THEME.amberSoft,
            color: THEME.amber,
            fontFamily: THEME.fontMono,
            fontSize: 22,
            fontWeight: 800,
          }}
        >
          COPY
        </div>
      </div>

      {/* 4 sequential cards */}
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 22 }}>
        {STEPS.map((s) => {
          const p = enterSpring(frame, fps, s.delay, 14, 130);
          return (
            <div
              key={s.num}
              style={{
                borderRadius: 24,
                padding: '30px 36px',
                backgroundColor: THEME.bgGlass,
                border: `2px solid ${s.color}88`,
                display: 'flex',
                alignItems: 'center',
                gap: 26,
                opacity: p,
                transform: `translateX(${interpolate(p, [0, 1], [60, 0])}px)`,
              }}
            >
              <div
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 18,
                  backgroundColor: `${s.color}24`,
                  border: `2px solid ${s.color}`,
                  color: s.color,
                  fontFamily: THEME.fontMono,
                  fontSize: 32,
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {s.num}
              </div>
              <div style={{ fontSize: 35, fontWeight: 800, color: THEME.textPrimary }}>{s.text}</div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 42, fontSize: 28, color: THEME.textMuted, textAlign: 'center', opacity: cardPop }}>
        Gunakan huruf kecil semua: <span style={{ color: THEME.cyan, fontFamily: THEME.fontMono }}>buat-video-explainer</span>
      </div>
    </AbsoluteFill>
  );
};
