'use client';

import { MeshGradient } from '@paper-design/shaders-react';
import { useEffect, useState } from 'react';

/** Moving gold fill (Paper Shaders, Apache-2.0). Holds still for people who ask for reduced motion. */
const GOLD = ['#e9a420', '#ffd86b', '#fff0b3', '#d98e12', '#f7bd39'];

export default function GoldShader({ colors = GOLD }: { colors?: string[] }) {
  const [speed, setSpeed] = useState(0);
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setSpeed(0.7);
  }, []);
  return (
    <MeshGradient
      colors={colors}
      distortion={0.9}
      swirl={0.55}
      grainOverlay={0.12}
      speed={speed}
      maxPixelCount={1920 * 1080}
      style={{ width: '100%', height: '100%' }}
    />
  );
}
