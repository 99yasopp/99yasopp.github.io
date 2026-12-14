import { useGLTF } from '@react-three/drei';
import { Suspense } from 'react';
import { MODELS } from '../../config';

/**
 * Swap point for .glb models. Set a path in config.MODELS and the object
 * renders this instead of its procedural primitives. Everything else
 * (hit area, camera target, labels) stays exactly where it is.
 */
export function Model({ src }: { src: string }) {
  const { scene } = useGLTF(src);
  return <primitive object={scene} />;
}

export function ModelSlot({ src }: { src: string }) {
  return (
    <Suspense fallback={null}>
      <Model src={src} />
    </Suspense>
  );
}

export const hasModel = (key: keyof typeof MODELS) => Boolean(MODELS[key]);
