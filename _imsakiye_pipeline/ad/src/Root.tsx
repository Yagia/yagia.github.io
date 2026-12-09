import React from 'react';
import { Composition } from 'remotion';
import { Ad, AD_FRAMES } from './Ad';
import { FPS } from './script';

export const Root: React.FC = () => (
  <Composition id="Ad" component={Ad} durationInFrames={AD_FRAMES} fps={FPS} width={1080} height={1920} />
);
