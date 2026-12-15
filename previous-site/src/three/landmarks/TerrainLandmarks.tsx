import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { STOPS, NEON, WORLDS } from '../../config';
import { about, projects } from '../../content';
import { rand, runtime } from '../../lib/runtime';
import { useStore } from '../../store';
import { Glow, hoverCursor } from '../shared';
import { signTexture } from '../textures';

const T = WORLDS.terrain;

function useActive(index: number) {
  return () => runtime.chapter === index;
}

function Arrival() {
  const stop = STOPS[0];
  return (
    <group position={[stop.x, stop.y, stop.z]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 4]}>
        <planeGeometry args={[3.6, 62]} />
        <meshStandardMaterial color={T.sand} roughness={0.95} />
      </mesh>
      {[0, 1].map((side) => (
        <group key={side} position={[side === 0 ? -3 : 3, 0, 6]}>
          {[0.5, 1.4, 2.2].map((y, i) => (
            <mesh key={i} position={[i * 0.2, y, 0]} rotation={[0, i * 0.7, 0]} castShadow>
              <icosahedronGeometry args={[0.55 - i * 0.1, 0]} />
              <meshStandardMaterial color={T.rock} flatShading roughness={0.9} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function Cabin() {
  const stop = STOPS[1];
  const active = useActive(1);
  const glow = useRef<THREE.PointLight>(null);
  const windowMat = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((_, delta) => {
    const on = active();
    if (glow.current) glow.current.intensity = THREE.MathUtils.damp(glow.current.intensity, on ? 9 : 3, 3, delta);
    if (windowMat.current)
      windowMat.current.emissiveIntensity = THREE.MathUtils.damp(windowMat.current.emissiveIntensity, on ? 2.6 : 1.1, 3, delta);
  });

  return (
    <group position={[stop.x, stop.y, stop.z]}>
      <mesh position={[0, 0.2, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[4.4, 4.8, 0.5, 8]} />
        <meshStandardMaterial color={T.rock} flatShading roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.8, 0]} castShadow>
        <boxGeometry args={[6, 3, 4.6]} />
        <meshStandardMaterial color="#4d5a4f" roughness={0.85} />
      </mesh>
      <mesh position={[0, 4.1, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[4.9, 2.4, 4]} />
        <meshStandardMaterial color="#2f3a3a" roughness={0.8} flatShading />
      </mesh>
      <mesh position={[1.9, 4.6, 0.4]} castShadow>
        <boxGeometry args={[0.6, 2, 0.6]} />
        <meshStandardMaterial color="#39423f" />
      </mesh>
      {/* window + door on the camera-facing side */}
      <mesh position={[0, 2, 2.33]}>
        <planeGeometry args={[2.4, 1.3]} />
        <meshStandardMaterial ref={windowMat} color="#ffb877" emissive="#ffb877" emissiveIntensity={1.1} />
      </mesh>
      <mesh position={[-1.9, 1.2, 2.33]}>
        <planeGeometry args={[1, 2]} />
        <meshStandardMaterial color="#232b28" />
      </mesh>
      <pointLight ref={glow} position={[0, 2.3, 4]} color="#ffb877" intensity={3} distance={20} decay={2} />

      {/* campfire */}
      <group position={[4.6, 0, 2.4]}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.9, 0.15, Math.sin(a) * 0.9]}>
              <icosahedronGeometry args={[0.26, 0]} />
              <meshStandardMaterial color={T.rock} flatShading />
            </mesh>
          );
        })}
        <mesh position={[0, 0.5, 0]}>
          <coneGeometry args={[0.4, 1.1, 6]} />
          <meshBasicMaterial color="#ffb066" toneMapped={false} />
        </mesh>
        <Glow color="#ffb066" size={4} opacity={0.7} position={[0, 0.7, 0]} />
        <pointLight position={[0, 1, 0]} color="#ffa63d" intensity={4} distance={12} decay={2} />
      </group>
    </group>
  );
}

function StoneCircle() {
  const stop = STOPS[2];
  const active = useActive(2);
  const mesh = useRef<THREE.InstancedMesh>(null);
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  const stones = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return {
          x: Math.cos(a) * 8.5,
          z: Math.sin(a) * 8.5,
          h: 2 + rand(i * 2.3 + 1) * 1.2,
          rot: rand(i * 4.1 + 3) * Math.PI,
        };
      }),
    [],
  );

  useEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    stones.forEach((s, i) => {
      q.setFromEuler(new THREE.Euler(0, s.rot, 0));
      m.compose(new THREE.Vector3(s.x, s.h / 2, s.z), q, new THREE.Vector3(1, s.h / 2.2, 1));
      mesh.current?.setMatrixAt(i, m);
    });
    if (mesh.current) mesh.current.instanceMatrix.needsUpdate = true;
  }, [stones]);

  useFrame((state, delta) => {
    if (!mat.current) return;
    const on = active();
    const pulse = 0.5 + Math.sin(state.clock.elapsedTime * 1.6) * 0.5;
    const target = on ? 0.5 + pulse * 1.6 : 0.08;
    mat.current.emissiveIntensity = THREE.MathUtils.damp(mat.current.emissiveIntensity, target, 2.5, delta);
  });

  return (
    <group position={[stop.x, stop.y, stop.z]}>
      <instancedMesh ref={mesh} args={[undefined, undefined, stones.length]} castShadow>
        <cylinderGeometry args={[0.55, 0.85, 2.2, 5]} />
        <meshStandardMaterial ref={mat} color={T.rock} emissive={NEON.amber} emissiveIntensity={0.08} flatShading roughness={0.9} />
      </instancedMesh>
      <mesh position={[0, 0.15, 0]} receiveShadow>
        <cylinderGeometry args={[2.2, 2.5, 0.3, 8]} />
        <meshStandardMaterial color={T.sand} roughness={0.9} flatShading />
      </mesh>
      <Glow color={NEON.amber} size={7} opacity={0.5} position={[0, 1, 0]} />
    </group>
  );
}

function Peaks() {
  const stop = STOPS[3];
  const active = useActive(3);
  const openProject = useStore((s) => s.openProject);
  const orbs = useRef<THREE.Mesh[]>([]);
  const mats = useRef<THREE.MeshStandardMaterial[]>([]);

  const peaks = useMemo(
    () => [
      { x: -15, z: -8, r: 8, h: 21 },
      { x: 0, z: 6, r: 6.4, h: 16 },
      { x: 12, z: -4, r: 7.2, h: 18.5 },
    ],
    [],
  );

  useFrame((state, delta) => {
    const on = active();
    orbs.current.forEach((orb, i) => {
      if (!orb) return;
      orb.position.y = peaks[i].h + 2.4 + Math.sin(state.clock.elapsedTime * 1.4 + i) * 0.5;
      const mat = mats.current[i];
      if (mat) mat.emissiveIntensity = THREE.MathUtils.damp(mat.emissiveIntensity, on ? 2.6 : 1, 3, delta);
    });
  });

  return (
    <group position={[stop.x, stop.y, stop.z]}>
      {peaks.map((p, i) => {
        const project = projects[i];
        return (
          <group
            key={p.x}
            position={[p.x, 0, p.z]}
            onClick={(e) => {
              e.stopPropagation();
              openProject(project.id);
            }}
            onPointerOver={hoverCursor.onPointerOver}
            onPointerOut={hoverCursor.onPointerOut}
          >
            <mesh position={[0, p.h / 2, 0]} castShadow>
              <coneGeometry args={[p.r, p.h, 6]} />
              <meshStandardMaterial color="#8a8f82" flatShading roughness={0.92} />
            </mesh>
            <mesh position={[0, p.h * 0.78, 0]}>
              <coneGeometry args={[p.r * 0.34, p.h * 0.3, 6]} />
              <meshStandardMaterial color="#eef2ec" flatShading roughness={0.8} />
            </mesh>
            <mesh ref={(el) => { if (el) orbs.current[i] = el; }} position={[0, p.h + 2.4, 0]}>
              <sphereGeometry args={[0.55, 16, 16]} />
              <meshStandardMaterial
                ref={(el) => { if (el) mats.current[i] = el; }}
                color={NEON.cyan}
                emissive={NEON.cyan}
                emissiveIntensity={1}
                toneMapped={false}
              />
            </mesh>
            <Glow color={NEON.cyan} size={4} opacity={0.55} position={[0, p.h + 2.4, 0]} />
            {/* generous invisible hit area */}
            <mesh position={[0, p.h / 2, 0]} visible={false}>
              <cylinderGeometry args={[p.r + 2, p.r + 2, p.h, 8]} />
              <meshBasicMaterial />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function Trail() {
  const stop = STOPS[4];
  const active = useActive(4);
  const dots = useRef<THREE.MeshStandardMaterial[]>([]);
  const signs = useMemo(
    () => about.timeline.map((m) => signTexture(m.year, m.title, T.sand)),
    [],
  );

  useFrame((state, delta) => {
    const on = active();
    dots.current.forEach((mat, i) => {
      if (!mat) return;
      const target = on ? 1.2 + Math.max(0, Math.sin(state.clock.elapsedTime * 2 - i * 0.7)) * 2 : 0.4;
      mat.emissiveIntensity = THREE.MathUtils.damp(mat.emissiveIntensity, target, 3, delta);
    });
  });

  return (
    <group position={[stop.x, stop.y, stop.z]}>
      {about.timeline.map((m, i) => {
        const x = (i % 2 === 0 ? -1 : 1) * (3 + (i % 3) * 1.6);
        const z = 16 - i * 6.4;
        return (
          <group key={`${m.year}-${i}`} position={[x, 0, z]}>
            <mesh position={[0, 1, 0]} castShadow>
              <cylinderGeometry args={[0.12, 0.16, 2, 6]} />
              <meshStandardMaterial color="#3f4a44" roughness={0.9} />
            </mesh>
            <mesh position={[0, 2.2, 0]}>
              <sphereGeometry args={[0.22, 12, 12]} />
              <meshStandardMaterial
                ref={(el) => { if (el) dots.current[i] = el; }}
                color={NEON.amber}
                emissive={NEON.amber}
                emissiveIntensity={0.4}
                toneMapped={false}
              />
            </mesh>
            <mesh position={[0, 1.5, 0.2]}>
              <planeGeometry args={[2.6, 1.3]} />
              <meshBasicMaterial map={signs[i]} toneMapped={false} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function Lighthouse() {
  const stop = STOPS[5];
  const active = useActive(5);
  const beam = useRef<THREE.Group>(null);
  const lantern = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state, delta) => {
    if (beam.current) beam.current.rotation.y = state.clock.elapsedTime * 0.7;
    if (lantern.current) {
      const on = active();
      lantern.current.emissiveIntensity = THREE.MathUtils.damp(
        lantern.current.emissiveIntensity,
        on ? 4.5 : 2,
        3,
        delta,
      );
    }
  });

  return (
    <group position={[stop.x, stop.y, stop.z]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.14, 0]}>
        <circleGeometry args={[80, 48]} />
        <meshStandardMaterial color={T.water} roughness={0.2} metalness={0.4} transparent opacity={0.92} />
      </mesh>
      <mesh position={[0, 2.2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[15, 19, 4.4, 7]} />
        <meshStandardMaterial color={T.rock} flatShading roughness={0.95} />
      </mesh>
      <mesh position={[0, 9.2, 0]} castShadow>
        <cylinderGeometry args={[1.8, 2.9, 13, 12]} />
        <meshStandardMaterial color="#dfe4dc" roughness={0.7} />
      </mesh>
      <mesh position={[0, 12.1, 0]}>
        <cylinderGeometry args={[2.05, 2.05, 1.4, 12]} />
        <meshStandardMaterial color={NEON.amber} emissive={NEON.amber} emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0, 16.4, 0]}>
        <cylinderGeometry args={[2.1, 2.1, 2.2, 12]} />
        <meshStandardMaterial ref={lantern} color="#fff2d8" emissive="#ffcf94" emissiveIntensity={2} />
      </mesh>
      <mesh position={[0, 18.2, 0]} castShadow>
        <coneGeometry args={[2.6, 1.6, 12]} />
        <meshStandardMaterial color="#2f3a3a" flatShading />
      </mesh>
      <Glow color="#ffcf94" size={12} opacity={0.8} position={[0, 16.4, 0]} />
      <pointLight position={[0, 16, 0]} color="#ffcf94" intensity={28} distance={90} decay={2} />
      {/* rotating beam */}
      <group ref={beam} position={[0, 16.4, 0]}>
        <mesh rotation={[0, 0, -Math.PI / 2]} position={[16, 0, 0]}>
          <coneGeometry args={[3.4, 34, 12, 1, true]} />
          <meshBasicMaterial
            color="#ffd9a8"
            transparent
            opacity={0.14}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
}

export function TerrainLandmarks() {
  return (
    <group>
      <Arrival />
      <Cabin />
      <StoneCircle />
      <Peaks />
      <Trail />
      <Lighthouse />
    </group>
  );
}
