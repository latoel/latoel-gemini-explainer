import React from 'react';
import { Composition } from 'remotion';
import { StarterSample } from './StarterSample';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FE-contoh-awal"
        component={StarterSample}
        durationInFrames={300}
        fps={60}
        width={1080}
        height={1920}
      />
    </>
  );
};
