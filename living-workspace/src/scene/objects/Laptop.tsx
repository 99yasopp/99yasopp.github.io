import { RoundedBox } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import { ANCHOR, MODELS } from '../../config';
import { useStore } from '../../store';
import { Interactive } from '../interactive';
import { palette } from '../palette';
import { terminalScreen } from '../textures';
import { ModelSlot } from './_model';

function ProceduralLaptop() {
  const theme = useStore((s) => s.theme);
  const p = palette(theme);
  const screen = useMemo(() => terminalScreen(p), [p]);
  useEffect(() => () => screen.dispose(), [screen]);

  return (
    <group rotation={[0, 0.34, 0]}>
      <RoundedBox args={[0.36, 0.014, 0.25]} radius={0.006} smoothness={3} position={[0, 0.007, 0.01]} castShadow receiveShadow>
        <meshStandardMaterial color={p.metal} roughness={0.45} metalness={0.55} />
      </RoundedBox>
      <mesh position={[0, 0.0145, 0.03]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.3, 0.16]} />
        <meshStandardMaterial color={p.dark} roughness={0.85} />
      </mesh>

      <group position={[0, 0.012, -0.115]} rotation={[-0.34, 0, 0]}>
        <RoundedBox args={[0.36, 0.24, 0.012]} radius={0.006} smoothness={3} position={[0, 0.12, 0]} castShadow>
          <meshStandardMaterial color={p.metal} roughness={0.45} metalness={0.55} />
        </RoundedBox>
        <mesh position={[0, 0.12, 0.007]}>
          <planeGeometry args={[0.322, 0.205]} />
          <meshBasicMaterial map={screen} toneMapped={false} />
        </mesh>
      </group>

      <mesh position={[0, 0.002, 0.14]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.3, 0.1]} />
        <meshBasicMaterial color={p.green} transparent opacity={0.06} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

export function Laptop() {
  if (MODELS.terminal) {
    return (
      <group position={ANCHOR.laptop}>
        <ModelSlot src={MODELS.terminal} />
      </group>
    );
  }
  return (
    <Interactive id="terminal" position={ANCHOR.laptop} hitbox={[0.46, 0.34, 0.36]}>
      <ProceduralLaptop />
    </Interactive>
  );
}
