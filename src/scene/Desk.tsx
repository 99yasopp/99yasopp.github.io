import { RoundedBox } from '@react-three/drei';
import { DESK } from '../config';
import { useStore } from '../store';
import { palette } from './palette';

export function Desk() {
  const theme = useStore((s) => s.theme);
  const p = palette(theme);

  const legs: [number, number, number][] = [
    [-DESK.w / 2 + 0.09, DESK.h / 2, -DESK.d / 2 + 0.09],
    [DESK.w / 2 - 0.09, DESK.h / 2, -DESK.d / 2 + 0.09],
    [-DESK.w / 2 + 0.09, DESK.h / 2, DESK.d / 2 - 0.07],
    [DESK.w / 2 - 0.09, DESK.h / 2, DESK.d / 2 - 0.07],
  ];

  return (
    <group>
      <RoundedBox
        args={[DESK.w, 0.035, DESK.d]}
        radius={0.008}
        smoothness={3}
        position={[0, DESK.h - 0.0175, 0]}
        receiveShadow
      >
        <meshStandardMaterial color={p.desk} roughness={0.62} metalness={0.06} />
      </RoundedBox>

      {/* front lip, catches the monitor glow */}
      <mesh position={[0, DESK.h - 0.036, DESK.d / 2 - 0.004]}>
        <boxGeometry args={[DESK.w - 0.02, 0.008, 0.008]} />
        <meshStandardMaterial color={p.accent} emissive={p.accent} emissiveIntensity={0.35} roughness={0.5} />
      </mesh>

      {legs.map((position, i) => (
        <mesh key={i} position={position} castShadow>
          <boxGeometry args={[0.045, DESK.h - 0.035, 0.045]} />
          <meshStandardMaterial color={p.deskEdge} roughness={0.55} metalness={0.35} />
        </mesh>
      ))}
    </group>
  );
}
