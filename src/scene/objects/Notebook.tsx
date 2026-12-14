import { RoundedBox } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import { ANCHOR, MODELS } from '../../config';
import { useStore } from '../../store';
import { Interactive } from '../interactive';
import { palette } from '../palette';
import { notebookCover } from '../textures';
import { ModelSlot } from './_model';

function ProceduralNotebook() {
  const theme = useStore((s) => s.theme);
  const p = palette(theme);
  const cover = useMemo(() => notebookCover(p), [p]);
  useEffect(() => () => cover.dispose(), [cover]);

  return (
    <group rotation={[0, 0.2, 0]}>
      <RoundedBox args={[0.34, 0.014, 0.44]} radius={0.004} smoothness={3} position={[0, 0.007, 0]} receiveShadow>
        <meshStandardMaterial color={p.dark} roughness={0.75} />
      </RoundedBox>
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[0.32, 0.012, 0.415]} />
        <meshStandardMaterial color={p.paper} roughness={0.9} />
      </mesh>
      <RoundedBox args={[0.34, 0.012, 0.44]} radius={0.004} smoothness={3} position={[0, 0.031, 0]} castShadow>
        <meshStandardMaterial color={p.dark} roughness={0.7} />
      </RoundedBox>

      <mesh position={[0, 0.0375, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.3, 0.4]} />
        <meshStandardMaterial map={cover} roughness={0.7} />
      </mesh>

      {/* elastic band */}
      <mesh position={[0.09, 0.032, 0]}>
        <boxGeometry args={[0.008, 0.038, 0.442]} />
        <meshStandardMaterial color={p.hot} roughness={0.8} />
      </mesh>

      {/* pen */}
      <group position={[0.23, 0.024, 0.06]} rotation={[0, 0.35, Math.PI / 2]}>
        <mesh>
          <cylinderGeometry args={[0.005, 0.005, 0.15, 12]} />
          <meshStandardMaterial color={p.metal} roughness={0.35} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <coneGeometry args={[0.005, 0.02, 12]} />
          <meshStandardMaterial color={p.hot} roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}

export function Notebook() {
  if (MODELS.about) {
    return (
      <group position={ANCHOR.notebook}>
        <ModelSlot src={MODELS.about} />
      </group>
    );
  }
  return (
    <Interactive id="about" position={ANCHOR.notebook} hitbox={[0.46, 0.1, 0.52]}>
      <ProceduralNotebook />
    </Interactive>
  );
}
