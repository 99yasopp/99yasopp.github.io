import { WALL_Z } from '../config';
import { useStore } from '../store';
import { palette } from './palette';

export function Room() {
  const theme = useStore((s) => s.theme);
  const p = palette(theme);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 14]} />
        <meshStandardMaterial color={p.floor} roughness={0.92} />
      </mesh>

      <mesh position={[0, 2.2, WALL_Z - 0.02]} receiveShadow>
        <planeGeometry args={[18, 4.4]} />
        <meshStandardMaterial color={p.wall} roughness={0.95} />
      </mesh>

      <mesh position={[-3.4, 2.2, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[14, 4.4]} />
        <meshStandardMaterial color={p.wall} roughness={0.95} />
      </mesh>

      {/* baseboard */}
      <mesh position={[0, 0.06, WALL_Z + 0.005]}>
        <boxGeometry args={[18, 0.12, 0.02]} />
        <meshStandardMaterial color={p.deskEdge} roughness={0.8} />
      </mesh>
    </group>
  );
}
