import React from 'react';
import { Composition } from 'remotion';
import { CaraInstallBVE } from './faceless-explainer/cara-install-bve/Composition';
import { VIDEO_CONFIG } from './faceless-explainer/cara-install-bve/theme';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={VIDEO_CONFIG.id}
        component={CaraInstallBVE}
        durationInFrames={VIDEO_CONFIG.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};
