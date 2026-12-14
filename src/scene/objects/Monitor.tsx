import { RoundedBox } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import { ANCHOR, MODELS } from '../../config';
import { useStore } from '../../store';
import { Interactive } from '../interactive';
import { palette } from '../palette';
import { codeScreen } from '../textures';
import { ModelSlot } from './_model';

export const MONITOR = { standH: 0.19, panelH: 0.68, panelW: 1.16 };

function ProceduralMonitor() {
  const theme = useStore((s) => s.theme);
  const shadows = useStore((s) => s.quality === 'high');
  const p = palette(theme);
  const screen = useMemo(() => codeScreen(p), [p]);
  useEffect(() => () => screen.dispose(), [screen]);

  const panelY = MONITOR.standH + MONITOR.panelH / 2;

  return (
    <group>
      <RoundedBox args={[0.3, 0.018, 0.18]} radius={0.006} smoothness={3} position={[0, 0.009, 0]} receiveShadow>
        <meshStandardMaterial color={p.metal} roughness={0.5} metalness={0.5} />
      </RoundedBox>
      <mesh position={[0, MONITOR.standH / 2 + 0.015, -0.02]} castShadow={shadows}>
        <boxGeometry args={[0.055, MONITOR.standH, 0.05]} />
        <meshStandardMaterial color={p.metal} roughness={0.5} metalness={0.5} />
      </mesh>

      <RoundedBox
        args={[MONITOR.panelW, MONITOR.panelH, 0.032]}
        radius={0.012}
        smoothness={3}
        position={[0, panelY, 0]}
        castShadow={shadows}
        receiveShadow
      >
        <meshStandardMaterial color={p.dark} roughness={0.42} metalness={0.35} />
      </RoundedBox>

      {/* Screen. toneMapped={false} keeps it bright enough for the bloom pass. */}
      <mesh position={[0, panelY, 0.018]}>
        <planeGeometry args={[MONITOR.panelW - 0.05, MONITOR.panelH - 0.05]} />
        <meshBasicMaterial map={screen} toneMapped={false} />
      </mesh>

      {/* Monitor glow on the desk */}
      <mesh position={[0, 0.002, 0.24]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.9, 0.3]} />
        <meshBasicMaterial color={p.accent} transparent opacity={0.05} depthWrite={false} toneMapped={false} />
      </mesh>

      <mesh position={[0.52, panelY - 0.3, 0.018]}>
        <circleGeometry args={[0.006, 12]} />
        <meshBasicMaterial color={p.green} toneMapped={false} />
      </mesh>
    </group>
  );
}

export function Monitor() {
  if (MODELS.projects) {
    return (
      <group position={ANCHOR.monitor}>
        <ModelSlot src={MODELS.projects} />
      </group>
    );
  }
  return (
    <Interactive id="projects" position={ANCHOR.monitor} hitbox={[1.2, 0.92, 0.32]}>
      <ProceduralMonitor />
    </Interactive>
  );
}
