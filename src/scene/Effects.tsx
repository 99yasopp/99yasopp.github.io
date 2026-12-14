import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';

/**
 * Loaded lazily: the composer is the heaviest part of the bundle and the
 * low-quality path never asks for it.
 */
export default function Effects() {
  return (
    <EffectComposer enableNormalPass={false} multisampling={0}>
      <Bloom intensity={0.62} luminanceThreshold={0.6} luminanceSmoothing={0.22} mipmapBlur radius={0.72} />
      <Vignette eskil={false} offset={0.22} darkness={0.72} />
    </EffectComposer>
  );
}
