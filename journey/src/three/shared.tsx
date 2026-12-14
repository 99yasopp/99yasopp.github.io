import { useMemo } from 'react';
import * as THREE from 'three';
import { AdditiveBlending } from 'three';
import { glowTexture } from './textures';

let glow: THREE.CanvasTexture | null = null;
export function useGlow() {
  return useMemo(() => {
    if (!glow) glow = glowTexture();
    return glow;
  }, []);
}

export function Glow({
  color,
  size = 3,
  opacity = 0.8,
  position,
}: {
  color: string;
  size?: number;
  opacity?: number;
  position?: [number, number, number];
}) {
  const map = useGlow();
  return (
    <sprite position={position} scale={[size, size, 1]}>
      <spriteMaterial
        map={map}
        color={color}
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={AdditiveBlending}
        toneMapped={false}
      />
    </sprite>
  );
}

/** Sets the pointer cursor while hovering a landmark. */
export const hoverCursor = {
  onPointerOver: (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
  },
  onPointerOut: () => {
    document.body.style.cursor = '';
  },
};
