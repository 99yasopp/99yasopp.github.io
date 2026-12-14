import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { STOPS, NEON } from '../../config';
import { about, projects } from '../../content';
import { rand, runtime } from '../../lib/runtime';
import { useStore } from '../../store';
import { Glow, hoverCursor } from '../shared';
import { billboardTexture, signTexture, windowTexture } from '../textures';

function useActive(index: number) {
  return () => runtime.chapter === index;
}

function Highway() {
  const stop = STOPS[0];
  return (
    <group position={[stop.x, 0, stop.z]}>
      <mesh position={[0, 5, 2]} castShadow>
        <boxGeometry args={[9, 0.8, 64]} />
        <meshStandardMaterial color="#111a24" roughness={0.5} metalness={0.6} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 4.4, 5.75, 2]}>
          <boxGeometry args={[0.16, 0.12, 64]} />
          <meshBasicMaterial color={NEON.cyan} toneMapped={false} />
        </mesh>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0, 2.3, 26 - i * 16]}>
          <boxGeometry args={[1.4, 4.6, 1.4]} />
          <meshStandardMaterial color="#0e1620" roughness={0.6} metalness={0.5} />
        </mesh>
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <mesh key={`dash-${i}`} position={[0, 5.42, 28 - i * 6]}>
          <boxGeometry args={[0.16, 0.04, 2.4]} />
          <meshBasicMaterial color="#cfe9ef" transparent opacity={0.5} toneMapped={false} />
        </mesh>
      ))}
      <Glow color={NEON.cyan} size={8} opacity={0.4} position={[0, 6, -24]} />
    </group>
  );
}

function Rooftop() {
  const stop = STOPS[1];
  const active = useActive(1);
  const win = useRef<THREE.MeshStandardMaterial>(null);
  const windows = useMemo(() => windowTexture([NEON.cyan, NEON.amber, NEON.white]), []);

  useFrame((_, delta) => {
    if (win.current)
      win.current.emissiveIntensity = THREE.MathUtils.damp(win.current.emissiveIntensity, active() ? 2.4 : 1.2, 3, delta);
  });

  return (
    <group position={[stop.x - 11, stop.y, stop.z + 4]}>
      <mesh position={[0, 4, 0]} castShadow>
        <boxGeometry args={[11, 8, 9]} />
        <meshStandardMaterial color="#0d1722" roughness={0.55} metalness={0.6} />
      </mesh>
      <mesh position={[0, 4, 4.52]}>
        <planeGeometry args={[9, 6.4]} />
        <meshStandardMaterial
          ref={win}
          color="#0b1420"
          map={windows}
          emissive="#ffffff"
          emissiveMap={windows}
          emissiveIntensity={1.2}
        />
      </mesh>
      {/* rooftop details */}
      <mesh position={[0, 8.2, 0]}>
        <boxGeometry args={[11.4, 0.35, 9.4]} />
        <meshStandardMaterial color="#1a2733" roughness={0.5} metalness={0.6} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 5.4, 9, 0]}>
          <boxGeometry args={[0.12, 1.4, 9]} />
          <meshBasicMaterial color={NEON.cyan} toneMapped={false} />
        </mesh>
      ))}
      <mesh position={[2.8, 9.4, 1.6]} castShadow>
        <boxGeometry args={[2, 1.6, 2]} />
        <meshStandardMaterial color="#202c38" roughness={0.6} metalness={0.4} />
      </mesh>
      <mesh position={[-2.5, 10.6, -1]}>
        <cylinderGeometry args={[0.1, 0.1, 6, 6]} />
        <meshBasicMaterial color={NEON.amber} toneMapped={false} />
      </mesh>
      <Glow color={NEON.cyan} size={9} opacity={0.35} position={[0, 12, 0]} />
    </group>
  );
}

function ServerDistrict() {
  const stop = STOPS[2];
  const active = useActive(2);
  const mesh = useRef<THREE.InstancedMesh>(null);
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  const windows = useMemo(() => windowTexture([NEON.cyan, NEON.amber, NEON.white]), []);

  const towers = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const r = 9 + rand(i * 2.7 + 1) * 5;
        return {
          x: Math.cos(a) * r,
          z: Math.sin(a) * r,
          h: 4 + rand(i * 4.3 + 2) * 6,
          w: 1.4 + rand(i * 1.9 + 4) * 1.2,
        };
      }),
    [],
  );

  useEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    towers.forEach((t, i) => {
      m.compose(new THREE.Vector3(t.x, t.h / 2, t.z), q, new THREE.Vector3(t.w, t.h, t.w));
      mesh.current?.setMatrixAt(i, m);
    });
    if (mesh.current) mesh.current.instanceMatrix.needsUpdate = true;
  }, [towers]);

  useFrame((state, delta) => {
    if (!mat.current) return;
    const on = active();
    const pulse = 1 + Math.max(0, Math.sin(state.clock.elapsedTime * 2)) * 0.4;
    mat.current.emissiveIntensity = THREE.MathUtils.damp(mat.current.emissiveIntensity, on ? 0.85 * pulse : 0.5, 3, delta);
  });

  return (
    <group position={[stop.x, stop.y, stop.z]}>
      <instancedMesh ref={mesh} args={[undefined, undefined, towers.length]} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          ref={mat}
          color="#1a2733"
          roughness={0.5}
          metalness={0.6}
          map={windows}
          emissive="#ffffff"
          emissiveMap={windows}
          emissiveIntensity={0.5}
        />
      </instancedMesh>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[3, 3, 0.2, 24]} />
        <meshBasicMaterial color={NEON.cyan} transparent opacity={0.35} toneMapped={false} />
      </mesh>
      <Glow color={NEON.cyan} size={16} opacity={0.4} position={[0, 3, 0]} />
    </group>
  );
}

function Billboards() {
  const stop = STOPS[3];
  const active = useActive(3);
  const openProject = useStore((s) => s.openProject);
  const boardMats = useRef<THREE.MeshBasicMaterial[]>([]);
  const boards = useMemo(
    () =>
      projects.map((p, i) => ({
        texture: billboardTexture(p.name, p.tagline, [NEON.cyan, NEON.amber, NEON.blue][i]),
        x: [-21, 0, 20][i],
        z: [3, 9, -5][i],
        h: [10, 8, 9][i],
      })),
    [],
  );

  useFrame((state, delta) => {
    const on = active();
    boards.forEach((_, i) => {
      const mat = boardMats.current[i];
      if (!mat) return;
      const flicker = 0.82 + Math.sin(state.clock.elapsedTime * 7 + i * 2) * 0.06;
      const target = on ? flicker : 0.45;
      mat.opacity = THREE.MathUtils.damp(mat.opacity, target, 4, delta);
    });
  });

  return (
    <group position={[stop.x, stop.y, stop.z]}>
      {boards.map((b, i) => (
        <group
          key={b.x}
          position={[b.x, 0, b.z]}
          onClick={(e) => {
            e.stopPropagation();
            openProject(projects[i].id);
          }}
          onPointerOver={hoverCursor.onPointerOver}
          onPointerOut={hoverCursor.onPointerOut}
        >
          <mesh position={[0, b.h / 2, 0]} castShadow>
            <boxGeometry args={[3.2, b.h, 3.2]} />
            <meshStandardMaterial color="#0b1420" roughness={0.5} metalness={0.6} />
          </mesh>
          <mesh position={[0, b.h + 2.4, 0.1]}>
            <planeGeometry args={[8.2, 4.1]} />
            <meshBasicMaterial
              ref={(el) => { if (el) boardMats.current[i] = el; }}
              map={b.texture}
              transparent
              opacity={0.9}
              toneMapped={false}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh position={[0, b.h + 2.4, 0.1]} scale={[1.06, 1.1, 1]}>
            <planeGeometry args={[8.2, 4.1]} />
            <meshBasicMaterial
              color={[NEON.cyan, NEON.amber, NEON.blue][i]}
              transparent
              opacity={0.12}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh position={[0, b.h / 2 + 4, 0]} visible={false}>
            <boxGeometry args={[5, b.h + 6, 5]} />
            <meshBasicMaterial />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Maglev() {
  const stop = STOPS[4];
  const active = useActive(4);
  const dots = useRef<THREE.MeshBasicMaterial[]>([]);
  const signs = useMemo(
    () => about.timeline.map((m) => signTexture(m.year, m.title, NEON.cyan)),
    [],
  );

  useFrame((state, delta) => {
    const on = active();
    dots.current.forEach((mat, i) => {
      if (!mat) return;
      const target = on ? 0.7 + Math.max(0, Math.sin(state.clock.elapsedTime * 3 - i * 0.8)) * 0.5 : 0.25;
      mat.opacity = THREE.MathUtils.damp(mat.opacity, target, 3, delta);
    });
  });

  return (
    <group position={[stop.x, stop.y, stop.z]}>
      <mesh position={[0, 5, 0]} castShadow>
        <boxGeometry args={[3.4, 0.5, 72]} />
        <meshStandardMaterial color="#0d1620" roughness={0.4} metalness={0.7} />
      </mesh>
      <mesh position={[0, 5.4, 0]}>
        <boxGeometry args={[0.18, 0.08, 72]} />
        <meshBasicMaterial color={NEON.cyan} toneMapped={false} />
      </mesh>
      {about.timeline.map((m, i) => (
        <group key={`${m.year}-${i}`} position={[(i % 2 === 0 ? -1 : 1) * 3.6, 0, 30 - i * 11]}>
          <mesh position={[0, 2.2, 0]}>
            <boxGeometry args={[0.3, 4.4, 0.3]} />
            <meshStandardMaterial color="#13202c" roughness={0.5} metalness={0.6} />
          </mesh>
          <mesh position={[0, 4.8, 0]}>
            <sphereGeometry args={[0.3, 12, 12]} />
            <meshBasicMaterial
              ref={(el) => { if (el) dots.current[i] = el; }}
              color={NEON.cyan}
              transparent
              opacity={0.4}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[0, 2.4, 0.35]}>
            <planeGeometry args={[2.6, 1.3]} />
            <meshBasicMaterial map={signs[i]} toneMapped={false} transparent opacity={0.95} />
          </mesh>
        </group>
      ))}
      <Glow color={NEON.cyan} size={18} opacity={0.28} position={[0, 6, 0]} />
    </group>
  );
}

function Beacon() {
  const stop = STOPS[5];
  const active = useActive(5);
  const beacon = useRef<THREE.Group>(null);
  const core = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state, delta) => {
    if (beacon.current) beacon.current.rotation.y = state.clock.elapsedTime * 1.1;
    if (core.current)
      core.current.emissiveIntensity = THREE.MathUtils.damp(
        core.current.emissiveIntensity,
        active() ? 3.6 : 1.6,
        3,
        delta,
      );
  });

  return (
    <group position={[stop.x, stop.y, stop.z]}>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[11, 11, 0.2, 32]} />
        <meshBasicMaterial color={NEON.cyan} transparent opacity={0.22} toneMapped={false} />
      </mesh>
      <mesh position={[0, 9.5, 0]} castShadow>
        <cylinderGeometry args={[0.5, 1.4, 19, 8]} />
        <meshStandardMaterial color="#1b2b3a" roughness={0.4} metalness={0.75} />
      </mesh>
      {[0.9, -0.9].map((x) =>
        [0.65, -0.65].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 9.5, z]}>
            <boxGeometry args={[0.1, 17, 0.1]} />
            <meshBasicMaterial color={NEON.cyan} transparent opacity={0.7} toneMapped={false} />
          </mesh>
        )),
      )}
      {[4, 8, 12, 16].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.9 - y * 0.02, 0.07, 8, 32]} />
          <meshBasicMaterial color={y % 10 === 0 ? NEON.amber : NEON.cyan} toneMapped={false} />
        </mesh>
      ))}
      <mesh position={[0, 19.6, 0]}>
        <sphereGeometry args={[1.1, 16, 16]} />
        <meshStandardMaterial ref={core} color="#dffbff" emissive={NEON.cyan} emissiveIntensity={2} />
      </mesh>
      <group ref={beacon} position={[0, 19.6, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 6, 0]}>
          <coneGeometry args={[1.6, 14, 12, 1, true]} />
          <meshBasicMaterial
            color={NEON.cyan}
            transparent
            opacity={0.16}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </mesh>
      </group>
      <Glow color={NEON.cyan} size={14} opacity={0.55} position={[0, 19.6, 0]} />
      <pointLight position={[0, 19, 0]} color={NEON.cyan} intensity={44} distance={100} decay={2} />
    </group>
  );
}

export function CityLandmarks() {
  return (
    <group>
      <Highway />
      <Rooftop />
      <ServerDistrict />
      <Billboards />
      <Maglev />
      <Beacon />
    </group>
  );
}
