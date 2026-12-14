import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { WORLDS } from '../config';
import { facts } from '../content';
import { runtime } from '../lib/runtime';
import { useStore, type Theme } from '../store';
import { Sky } from './Sky';
import { CameraRig } from './CameraRig';
import { TerrainWorld } from './Terrain';
import { CityWorld } from './City';
import { Glow } from './shared';

const Effects = lazy(() => import('./Effects'));

function Atmosphere() {
  const scene = useThree((s) => s.scene);
  const theme = useStore((s) => s.theme);
  const reduced = useStore((s) => s.reduced);
  const quality = useStore((s) => s.quality);

  const fog = useMemo(() => new THREE.FogExp2(WORLDS.city.fog, WORLDS.city.density), []);
  useEffect(() => {
    scene.fog = fog;
    return () => {
      scene.fog = null;
    };
  }, [scene, fog]);

  const hemi = useRef<THREE.HemisphereLight>(null);
  const dir = useRef<THREE.DirectionalLight>(null);
  const amb = useRef<THREE.AmbientLight>(null);

  const colors = useMemo(() => {
    const c = (hex: string) => new THREE.Color(hex);
    return {
      fogT: c(WORLDS.terrain.fog),
      fogC: c(WORLDS.city.fog),
      skyT: c('#cfe6ff'),
      skyC: c('#1b2a44'),
      groundT: c('#8f9c72'),
      groundC: c('#05070c'),
      sunT: c('#ffe3c0'),
      sunC: c('#7fb6d8'),
    };
  }, []);

  useFrame((state, delta) => {
    const goal = theme === 'terrain' ? 0 : 1;
    runtime.env = THREE.MathUtils.damp(
      runtime.env,
      goal,
      reduced ? 30 : 2.4,
      Math.min(delta, 0.1),
    );
    const m = runtime.env;
    const t = WORLDS.terrain;
    const c = WORLDS.city;

    fog.color.copy(colors.fogT).lerp(colors.fogC, m);
    fog.density = THREE.MathUtils.lerp(t.density, c.density, m);
    if (hemi.current) {
      hemi.current.color.copy(colors.skyT).lerp(colors.skyC, m);
      hemi.current.groundColor.copy(colors.groundT).lerp(colors.groundC, m);
      hemi.current.intensity = THREE.MathUtils.lerp(1.15, 0.85, m);
    }
    if (dir.current) {
      dir.current.color.copy(colors.sunT).lerp(colors.sunC, m);
      dir.current.intensity = THREE.MathUtils.lerp(2.4, 1.0, m);
      const cam = state.camera;
      dir.current.position.set(cam.position.x + 35, cam.position.y + 55, cam.position.z + 20);
      dir.current.target.position.set(cam.position.x, 0, cam.position.z - 25);
      dir.current.target.updateMatrixWorld();
    }
    if (amb.current) amb.current.intensity = THREE.MathUtils.lerp(0.18, 0.2, m);
  });

  const shadows = quality === 'high';

  return (
    <>
      <hemisphereLight ref={hemi} args={['#cfe6ff', '#8f9c72', 1.15]} />
      <directionalLight
        ref={dir}
        position={[40, 70, 20]}
        intensity={2.4}
        color="#ffe3c0"
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-camera-left={-60}
        shadow-camera-right={60}
        shadow-camera-top={60}
        shadow-camera-bottom={-60}
        shadow-camera-near={1}
        shadow-camera-far={220}
      />
      <ambientLight ref={amb} intensity={0.16} />
    </>
  );
}

function Worlds() {
  const theme = useStore((s) => s.theme);
  const morph = useStore((s) => s.morph);
  const reduced = useStore((s) => s.reduced);
  const terrain = useRef<THREE.Group>(null);
  const city = useRef<THREE.Group>(null);
  const initial = useRef<Theme>(useStore.getState().theme).current;

  useEffect(() => {
    if (morph || !terrain.current || !city.current) return;
    terrain.current.visible = theme === 'terrain';
    city.current.visible = theme === 'city';
  }, [theme, morph]);

  useEffect(() => {
    if (!morph || !terrain.current || !city.current) return;
    const from = morph.from === 'terrain' ? terrain.current : city.current;
    const to = morph.to === 'terrain' ? terrain.current : city.current;
    const duration = reduced ? 0.24 : 0.8;

    to.visible = true;
    to.position.y = -70;

    const tl = gsap.timeline({
      onComplete: () => {
        from.visible = false;
        from.position.y = 0;
        to.position.y = 0;
        useStore.getState().finishMorph();
      },
    });
    tl.to(from.position, { y: -70, duration, ease: 'power2.in' }, 0);
    tl.to(to.position, { y: 0, duration, ease: 'power2.out' }, 0);
    return () => {
      tl.kill();
    };
  }, [morph, reduced]);

  return (
    <>
      <group ref={terrain} visible={initial === 'terrain'}>
        <TerrainWorld />
      </group>
      <group ref={city} visible={initial === 'city'}>
        <CityWorld />
      </group>
    </>
  );
}

function Creature() {
  const theme = useStore((s) => s.theme);
  const showToast = useStore((s) => s.showToast);
  const group = useRef<THREE.Group>(null);
  const fox = theme === 'terrain';

  useFrame((state) => {
    if (group.current) group.current.position.y = 0.1 + Math.sin(state.clock.elapsedTime * 1.8) * 0.08;
  });

  return (
    <group
      ref={group}
      position={[9, 0.1, 11]}
      onClick={(e) => {
        e.stopPropagation();
        showToast(fox ? `You found the fox. ${facts[2]}` : `You found the robot cat. ${facts[1]}`);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = '';
      }}
    >
      {fox ? (
        <group scale={0.75}>
          <mesh position={[0, 0.45, 0]}>
            <boxGeometry args={[1.1, 0.55, 0.55]} />
            <meshStandardMaterial color="#d97a2b" roughness={0.8} flatShading />
          </mesh>
          <mesh position={[0.65, 0.75, 0]}>
            <boxGeometry args={[0.42, 0.42, 0.42]} />
            <meshStandardMaterial color="#d97a2b" roughness={0.8} flatShading />
          </mesh>
          <mesh position={[0.82, 1.02, 0]}>
            <boxGeometry args={[0.12, 0.24, 0.12]} />
            <meshStandardMaterial color="#b8621f" flatShading />
          </mesh>
          <mesh position={[-0.75, 0.55, 0]} rotation={[0, 0, 0.5]}>
            <boxGeometry args={[0.7, 0.16, 0.16]} />
            <meshStandardMaterial color="#f2b98a" flatShading />
          </mesh>
          {[-0.35, 0.35].map((z) => (
            <mesh key={z} position={[-0.3, 0.18, z]}>
              <boxGeometry args={[0.14, 0.36, 0.14]} />
              <meshStandardMaterial color="#b8621f" flatShading />
            </mesh>
          ))}
        </group>
      ) : (
        <group scale={0.8}>
          <mesh position={[0, 0.55, 0]}>
            <boxGeometry args={[0.6, 0.6, 0.5]} />
            <meshStandardMaterial color="#8f9aa5" metalness={0.6} roughness={0.4} flatShading />
          </mesh>
          <mesh position={[0.1, 1, 0]}>
            <boxGeometry args={[0.45, 0.4, 0.45]} />
            <meshStandardMaterial color="#c8d2dc" metalness={0.5} roughness={0.4} flatShading />
          </mesh>
          {[-0.12, 0.12].map((z) => (
            <mesh key={z} position={[0.34, 1.04, z]}>
              <boxGeometry args={[0.06, 0.08, 0.1]} />
              <meshBasicMaterial color="#4be3ff" toneMapped={false} />
            </mesh>
          ))}
          <mesh position={[-0.45, 0.75, 0]} rotation={[0, 0, 0.7]}>
            <boxGeometry args={[0.5, 0.08, 0.08]} />
            <meshStandardMaterial color="#8f9aa5" metalness={0.6} roughness={0.4} />
          </mesh>
        </group>
      )}
      <Glow color={fox ? '#ffb066' : '#4be3ff'} size={2.4} opacity={0.45} position={[0, 1, 0]} />
    </group>
  );
}

function Comet() {
  const [active, setActive] = useState(false);
  const start = useRef(0);
  const group = useRef<THREE.Group>(null);

  useEffect(() => {
    const on = () => {
      start.current = performance.now();
      setActive(true);
    };
    window.addEventListener('journey-egg', on);
    return () => window.removeEventListener('journey-egg', on);
  }, []);

  useFrame((state) => {
    if (!active || !group.current) return;
    const t = (state.clock.elapsedTime * 1000 - start.current) / 1000;
    if (t > 9) {
      setActive(false);
      return;
    }
    const k = t / 9;
    group.current.position.set(-140 + k * 300, 62 + Math.sin(k * 3) * 8, -240 - k * 90);
    group.current.rotation.z = -0.4;
  });

  if (!active) return null;

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[1.6, 16, 16]} />
        <meshBasicMaterial color="#eaf6ff" toneMapped={false} />
      </mesh>
      <mesh position={[-7, 0.6, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.12, 0.9, 14, 8, 1, true]} />
        <meshBasicMaterial
          color="#ffa63d"
          transparent
          opacity={0.45}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>
      <Glow color="#ffd9a8" size={14} opacity={0.7} />
    </group>
  );
}

export function Scene() {
  const quality = useStore((s) => s.quality);
  const loaded = useStore((s) => s.isLoaded);

  return (
    <>
      <Sky />
      <Atmosphere />
      <Worlds />
      <Creature />
      <Comet />
      <CameraRig />
      <Suspense fallback={null}>
        {quality === 'high' && loaded ? <Effects /> : null}
      </Suspense>
    </>
  );
}
