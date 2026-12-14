import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { useMemo } from 'react';
import * as THREE from 'three';
import { useStore } from '../store';

export default function Effects() {
  const theme = useStore((s) => s.theme);
  const city = theme === 'city';
  const offset = useMemo(() => new THREE.Vector2(0.0007, 0.0009), []);
  const zero = useMemo(() => new THREE.Vector2(0, 0), []);

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={city ? 1.15 : 0.5}
        luminanceThreshold={city ? 0.45 : 0.62}
        luminanceSmoothing={0.32}
        mipmapBlur
        radius={0.72}
      />
      <Vignette offset={0.22} darkness={city ? 0.72 : 0.5} />
      <ChromaticAberration
        offset={city ? offset : zero}
        radialModulation={false}
        modulationOffset={0}
        blendFunction={BlendFunction.NORMAL}
      />
    </EffectComposer>
  );
}
