import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { HudBackdrop } from './HudBackdrop';
import { ASSET_BASE, SCENES, THEME, VIDEO_CONFIG } from './theme';
import { S01Hook } from './scenes/S01Hook';
import { S02Prereq } from './scenes/S02Prereq';
import { S03InstallSkill } from './scenes/S03InstallSkill';
import { S04ExtractStudio } from './scenes/S04ExtractStudio';
import { S05CreateVideo } from './scenes/S05CreateVideo';
import { S06Outro } from './scenes/S06Outro';

export const CaraInstallBVE: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, VIDEO_CONFIG.durationInFrames], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ fontFamily: THEME.fontDisplay, color: THEME.textPrimary, backgroundColor: THEME.bgDeep }}>
      <Audio src={staticFile(`${ASSET_BASE}/cara_install_bve_vo.wav`)} volume={1.0} />
      <Audio src={staticFile(`${ASSET_BASE}/sfx-cara-install-bve.wav`)} volume={0.34} />

      <HudBackdrop />

      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 82,
          right: 82,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: THEME.fontMono,
          fontSize: 22,
          letterSpacing: 3,
          color: THEME.cyan,
          zIndex: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: THEME.emerald,
              boxShadow: `0 0 12px ${THEME.emerald}`,
              opacity: 0.65 + 0.35 * Math.sin(frame * 0.14),
            }}
          />
          <span>PANDUAN SETUP</span>
        </div>
        <span style={{ color: THEME.textMuted }}>@buat-video-explainer</span>
      </div>

      <Sequence from={SCENES.hook.from} durationInFrames={SCENES.hook.duration}>
        <S01Hook duration={SCENES.hook.duration} />
      </Sequence>
      <Sequence from={SCENES.prereq.from} durationInFrames={SCENES.prereq.duration}>
        <S02Prereq duration={SCENES.prereq.duration} />
      </Sequence>
      <Sequence from={SCENES.skill.from} durationInFrames={SCENES.skill.duration}>
        <S03InstallSkill duration={SCENES.skill.duration} />
      </Sequence>
      <Sequence from={SCENES.extract.from} durationInFrames={SCENES.extract.duration}>
        <S04ExtractStudio duration={SCENES.extract.duration} />
      </Sequence>
      <Sequence from={SCENES.create.from} durationInFrames={SCENES.create.duration}>
        <S05CreateVideo duration={SCENES.create.duration} />
      </Sequence>
      <Sequence from={SCENES.outro.from} durationInFrames={SCENES.outro.duration}>
        <S06Outro duration={SCENES.outro.duration} />
      </Sequence>

      <div
        style={{
          position: 'absolute',
          bottom: 58,
          left: 82,
          right: 82,
          height: 5,
          borderRadius: 999,
          backgroundColor: 'rgba(148,163,184,0.22)',
          overflow: 'hidden',
          zIndex: 20,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            borderRadius: 999,
            background: `linear-gradient(90deg, ${THEME.cyan}, ${THEME.emerald})`,
            boxShadow: `0 0 14px ${THEME.cyan}`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
