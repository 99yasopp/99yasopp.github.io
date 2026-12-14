import { Instance, Instances, RoundedBox } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { ANCHOR, DESK, MODELS } from '../../config';
import { useStore } from '../../store';
import { palette } from '../palette';
import { poster } from '../textures';
import { ModelSlot } from './_model';

/* ---------------------------------- lamp --------------------------------- */
export function Lamp() {
  const theme = useStore((s) => s.theme);
  const p = palette(theme);
  const metal = { color: p.metal, roughness: 0.4, metalness: 0.6 };

  if (MODELS.lamp) {
    return (
      <group position={ANCHOR.lamp}>
        <ModelSlot src={MODELS.lamp} />
      </group>
    );
  }

  return (
    <group position={ANCHOR.lamp}>
      <mesh position={[0, 0.01, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.078, 0.085, 0.02, 24]} />
        <meshStandardMaterial {...metal} />
      </mesh>

      {/* upright arm */}
      <mesh position={[0.014, 0.23, 0]} rotation={[0, 0, -0.06]} castShadow>
        <cylinderGeometry args={[0.011, 0.011, 0.44, 12]} />
        <meshStandardMaterial {...metal} />
      </mesh>
      <mesh position={[0.027, 0.448, 0]}>
        <sphereGeometry args={[0.019, 12, 12]} />
        <meshStandardMaterial {...metal} />
      </mesh>

      {/* horizontal arm */}
      <mesh position={[0.195, 0.458, 0]} rotation={[0, 0, -1.47]} castShadow>
        <cylinderGeometry args={[0.01, 0.01, 0.34, 12]} />
        <meshStandardMaterial {...metal} />
      </mesh>

      {/* shade, opening downwards */}
      <group position={[0.362, 0.448, 0]} rotation={[0, 0, 0.26]}>
        <mesh castShadow>
          <coneGeometry args={[0.068, 0.105, 22, 1, true]} />
          <meshStandardMaterial color={p.deskEdge} roughness={0.5} metalness={0.4} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.042, 0]}>
          <sphereGeometry args={[0.021, 12, 12]} />
          <meshBasicMaterial color={p.lamp} toneMapped={false} />
        </mesh>
      </group>

      <pointLight
        position={[0.37, 0.37, 0.01]}
        color={p.lamp}
        intensity={theme === 'night' ? 4.2 : 0.9}
        distance={2.6}
        decay={2}
      />
    </group>
  );
}

/* -------------------------------- keyboard -------------------------------- */
const ROWS = 5;
const COLS = 13;

export function Keyboard() {
  const theme = useStore((s) => s.theme);
  const p = palette(theme);

  const keys = useMemo(() => {
    const list: { x: number; z: number }[] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        list.push({ x: (c - (COLS - 1) / 2) * 0.044, z: (r - (ROWS - 1) / 2) * 0.036 });
      }
    }
    return list;
  }, []);

  return (
    <group position={[ANCHOR.keyboard[0], DESK.h, ANCHOR.keyboard[2]]} rotation={[0, 0, 0]}>
      <RoundedBox args={[0.62, 0.016, 0.2]} radius={0.006} smoothness={3} position={[0, 0.008, 0]} castShadow>
        <meshStandardMaterial color={p.dark} roughness={0.6} />
      </RoundedBox>
      <Instances limit={ROWS * COLS} range={ROWS * COLS} position={[0, 0.017, 0]}>
        <boxGeometry args={[0.037, 0.008, 0.03]} />
        <meshStandardMaterial color={p.metal} roughness={0.55} />
        {keys.map((k, i) => (
          <Instance key={i} position={[k.x, 0, k.z]} />
        ))}
      </Instances>
      <mesh position={[0, 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.68, 0.24]} />
        <meshBasicMaterial color={p.accent} transparent opacity={0.2} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.012, 0.101]}>
        <boxGeometry args={[0.6, 0.003, 0.003]} />
        <meshBasicMaterial color={p.hot} toneMapped={false} />
      </mesh>
    </group>
  );
}

/* --------------------------------- mouse ---------------------------------- */
export function Mouse() {
  const theme = useStore((s) => s.theme);
  const p = palette(theme);
  return (
    <group position={ANCHOR.mouse} rotation={[0, -0.3, 0]}>
      <RoundedBox args={[0.058, 0.026, 0.1]} radius={0.012} smoothness={4} position={[0, 0.013, 0]} castShadow>
        <meshStandardMaterial color={p.dark} roughness={0.5} metalness={0.2} />
      </RoundedBox>
      <mesh position={[0, 0.027, -0.012]}>
        <boxGeometry args={[0.003, 0.002, 0.03]} />
        <meshBasicMaterial color={p.accent} toneMapped={false} />
      </mesh>
    </group>
  );
}

/* --------------------------------- plant ---------------------------------- */
export function Plant() {
  const theme = useStore((s) => s.theme);
  const p = palette(theme);
  const leaves = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        rot: (i / 7) * Math.PI * 2,
        tilt: 0.5 + (i % 3) * 0.18,
        h: 0.1 + (i % 4) * 0.025,
      })),
    [],
  );

  return (
    <group position={ANCHOR.plant}>
      <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.05, 0.038, 0.08, 20]} />
        <meshStandardMaterial color={p.deskEdge} roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.079, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.046, 16]} />
        <meshStandardMaterial color="#1c1710" roughness={1} />
      </mesh>
      {leaves.map((leaf, i) => (
        <mesh
          key={i}
          position={[Math.cos(leaf.rot) * 0.012, 0.08 + leaf.h / 2, Math.sin(leaf.rot) * 0.012]}
          rotation={[leaf.tilt * Math.sin(leaf.rot), 0, -leaf.tilt * Math.cos(leaf.rot)]}
          castShadow
        >
          <coneGeometry args={[0.014, leaf.h, 5]} />
          <meshStandardMaterial color={p.green} roughness={0.65} />
        </mesh>
      ))}
    </group>
  );
}

/* -------------------------------- LED strip ------------------------------- */
export function LedStrip() {
  const theme = useStore((s) => s.theme);
  const p = palette(theme);
  return (
    <group position={ANCHOR.led}>
      <mesh>
        <boxGeometry args={[2.3, 0.009, 0.009]} />
        <meshBasicMaterial color={p.accent} transparent opacity={0.75} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.06, -0.02]} rotation={[0, 0, 0]}>
        <planeGeometry args={[2.5, 0.34]} />
        <meshBasicMaterial color={p.accent} transparent opacity={0.07} depthWrite={false} toneMapped={false} />
      </mesh>
      <pointLight color={p.accent} intensity={0.9} distance={2.2} decay={2} />
    </group>
  );
}

/* --------------------------------- poster --------------------------------- */
export function Frame() {
  const theme = useStore((s) => s.theme);
  const p = palette(theme);
  const art = useMemo(() => poster(p), [p]);
  useEffect(() => () => art.dispose(), [art]);

  return (
    <group position={ANCHOR.frame} rotation={[0, 0.1, 0]}>
      <mesh castShadow>
        <boxGeometry args={[0.4, 0.5, 0.025]} />
        <meshStandardMaterial color={p.dark} roughness={0.65} />
      </mesh>
      <mesh position={[0, 0, 0.014]}>
        <planeGeometry args={[0.355, 0.455]} />
        <meshBasicMaterial map={art} toneMapped={false} />
      </mesh>
    </group>
  );
}
