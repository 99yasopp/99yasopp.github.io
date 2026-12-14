import { RoundedBox } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import { ANCHOR, MODELS } from '../../config';
import { useStore } from '../../store';
import { Interactive } from '../interactive';
import { palette } from '../palette';
import { phoneScreen } from '../textures';
import { ModelSlot } from './_model';

function ProceduralPhone() {
  const theme = useStore((s) => s.theme);
  const p = palette(theme);
  const screen = useMemo(() => phoneScreen(p), [p]);
  useEffect(() => () => screen.dispose(), [screen]);

  return (
    <group rotation={[-0.18, 0.25, 0]}>
      <RoundedBox args={[0.082, 0.166, 0.012]} radius={0.012} smoothness={4} position={[0, 0.083, 0]} castShadow>
        <meshStandardMaterial color={p.dark} roughness={0.35} metalness={0.5} />
      </RoundedBox>
      <mesh position={[0, 0.083, 0.0072]}>
        <planeGeometry args={[0.072, 0.152]} />
        <meshBasicMaterial map={screen} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.084, 0.0078]}>
        <circleGeometry args={[0.0035, 10]} />
        <meshBasicMaterial color="#05080c" />
      </mesh>
      {/* lean-back stand */}
      <mesh position={[0, 0.048, -0.032]} rotation={[0.5, 0, 0]}>
        <boxGeometry args={[0.07, 0.1, 0.008]} />
        <meshStandardMaterial color={p.metal} roughness={0.6} metalness={0.3} />
      </mesh>
    </group>
  );
}

export function Phone() {
  if (MODELS.contact) {
    return (
      <group position={ANCHOR.phone}>
        <ModelSlot src={MODELS.contact} />
      </group>
    );
  }
  return (
    <Interactive id="contact" position={ANCHOR.phone} hitbox={[0.2, 0.22, 0.16]}>
      <ProceduralPhone />
    </Interactive>
  );
}
