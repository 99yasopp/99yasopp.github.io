import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ANCHOR, MODELS } from '../../config';
import { useReducedMotion } from '../../hooks';
import { useStore } from '../../store';
import { Interactive } from '../interactive';
import { palette } from '../palette';
import { ModelSlot } from './_model';

const PUFFS = 9;

function Steam({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const mat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#cfe0f2', transparent: true, opacity: 0.1, depthWrite: false }),
    [],
  );
  const phases = useMemo(() => Array.from({ length: PUFFS }, (_, i) => i / PUFFS), []);

  useFrame(({ clock }) => {
    if (reduce) return;
    const t = clock.elapsedTime;
    const speed = active ? 1.5 : 1;
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const p = (t * 0.18 * speed + phases[i]) % 1;
      mesh.position.y = 0.1 + p * 0.13;
      mesh.position.x = Math.sin(p * 7 + i) * 0.012 * p;
      const s = Math.sin(p * Math.PI) * (0.9 + (i % 3) * 0.2);
      mesh.scale.setScalar(Math.max(0.001, s));
    });
  });

  return (
    <group position={[0, 0, 0]}>
      {phases.map((_, i) => (
        <mesh
          key={i}
          ref={(m) => {
            refs.current[i] = m;
          }}
          material={mat}
        >
          <sphereGeometry args={[0.0085, 6, 6]} />
        </mesh>
      ))}
    </group>
  );
}

function ProceduralMug() {
  const theme = useStore((s) => s.theme);
  const section = useStore((s) => s.section);
  const p = palette(theme);

  return (
    <group>
      <mesh position={[0, 0.048, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.046, 0.041, 0.096, 28, 1, true]} />
        <meshStandardMaterial color={p.paper} roughness={0.55} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.002, 0]}>
        <cylinderGeometry args={[0.041, 0.041, 0.004, 28]} />
        <meshStandardMaterial color={p.paper} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.09, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.043, 28]} />
        <meshStandardMaterial color="#2a1a10" roughness={0.25} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.051, 0]}>
        <cylinderGeometry args={[0.047, 0.047, 0.012, 28, 1, true]} />
        <meshStandardMaterial color={p.hot} roughness={0.5} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.048, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.026, 0.006, 8, 20, Math.PI]} />
        <meshStandardMaterial color={p.paper} roughness={0.55} />
      </mesh>
      <Steam active={section === 'mug'} />
    </group>
  );
}

export function Mug() {
  if (MODELS.mug) {
    return (
      <group position={ANCHOR.mug}>
        <ModelSlot src={MODELS.mug} />
      </group>
    );
  }
  return (
    <Interactive id="mug" position={ANCHOR.mug} hitbox={[0.18, 0.22, 0.18]}>
      <ProceduralMug />
    </Interactive>
  );
}
