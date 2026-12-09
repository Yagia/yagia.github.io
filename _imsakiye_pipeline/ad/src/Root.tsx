import React from 'react';
import { Composition } from 'remotion';
import { Ad, AD_FRAMES } from './Ad';
import { FPS } from './script';
import { Promo1, P1_DURATION } from './promo/Promo1';

export const Root: React.FC = () => (
  <>
    <Composition id="Ad" component={Ad} durationInFrames={AD_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="Promo1" component={Promo1} durationInFrames={Math.ceil(P1_DURATION * 30)} fps={30} width={1080} height={1920} />
  </>
);
