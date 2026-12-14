import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { NEON } from '../config';
import { rand } from '../lib/runtime';
import { windowTexture } from './textures';
import { CityLandmarks } from './landmarks/CityLandmarks';

function Ground() {
  const grid = useMemo(() => {
    const points: number[] = [];
    for (let x = -260; x <= 260; x += 26) points.push(x, 0.02, 60, x, 0.02, -380);
    for (let z = 60; z >= -380; z -= 26) points.push(-260, 0.02, z, 260, 0.02, z);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    return g;
  }, []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -145]} receiveShadow>
        <planeGeometry args={[520, 640]} />
        <meshStandardMaterial color="#060a10" roughness={0.24} metalness={0.82} />
      </mesh>
      <lineSegments geometry={grid} position={[0, 0, 0]}>
        <lineBasicMaterial color="#164a5e" transparent opacity={0.5} />
      </lineSegments>
    </group>
  );
}

function Puddles() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const puddles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        x: (rand(i * 2.3) - 0.5) * 180,
        z: 20 - rand(i * 7.1 + 3) * 350,
        w: 6 + rand(i * 4.7 + 1) * 16,
        d: 10 + rand(i * 9.1 + 5) * 30,
        color: i % 3 === 0 ? NEON.amber : i % 3 === 1 ? NEON.cyan : NEON.blue,
        o: 0.1 + rand(i * 3.9 + 2) * 0.16,
      })),
    [],
  );

  useEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
    const c = new THREE.Color();
    puddles.forEach((p, i) => {
      m.compose(new THREE.Vector3(p.x, 0.04, p.z), q, new THREE.Vector3(p.w, p.d, 1));
      mesh.current?.setMatrixAt(i, m);
      c.set(p.color);
      mesh.current?.setColorAt(i, c);
    });
    if (mesh.current) {
      mesh.current.instanceMatrix.needsUpdate = true;
      if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true;
    }
  }, [puddles]);

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, puddles.length]} frustumCulled={false}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial
        color="#ffffff"
        transparent
        opacity={0.22}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </instancedMesh>
  );
}

function Towers() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const map = useMemo(() => windowTexture(), []);
  const towers = useMemo(() => {
    const list: { x: number; z: number; w: number; h: number; d: number; tone: number }[] = [];
    let i = 0;
    while (list.length < 120 && i < 3000) {
      const x = (rand(i * 4.1 + 2) - 0.5) * 300;
      const z = -145 + (rand(i * 8.3 + 5) - 0.5) * 480;
      const nearPath = Math.abs(x) < 24 && z > -345;
      const nearStop = Math.abs(x - 12) < 20 || Math.abs(x + 12) < 20;
      if (!nearPath && !nearStop) {
        const h = 10 + rand(i * 2.7 + 6) * 55;
        list.push({ x, z, w: 4 + rand(i * 5.9 + 4) * 9, h, d: 4 + rand(i * 3.1 + 8) * 9, tone: rand(i * 1.3 + 7) });
      }
      i++;
    }
    return list;
  }, []);

  useEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const c = new THREE.Color();
    towers.forEach((t, i) => {
      m.compose(
        new THREE.Vector3(t.x, t.h / 2, t.z),
        q.identity(),
        new THREE.Vector3(t.w, t.h, t.d),
      );
      mesh.current?.setMatrixAt(i, m);
      c.set('#0d1722').lerp(new THREE.Color('#132b3d'), t.tone);
      mesh.current?.setColorAt(i, c);
    });
    if (mesh.current) {
      mesh.current.instanceMatrix.needsUpdate = true;
      if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true;
    }
  }, [towers]);

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, towers.length]} frustumCulled={false} receiveShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color="#243547"
        roughness={0.45}
        metalness={0.55}
        emissive="#ffffff"
        emissiveMap={map}
        emissiveIntensity={0.9}
      />
    </instancedMesh>
  );
}

function NeonBars() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const bars = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => ({
        x: (rand(i * 6.1 + 4) - 0.5) * 280,
        z: 20 - rand(i * 3.7 + 8) * 360,
        h: 8 + rand(i * 2.9 + 1) * 34,
        color: i % 3 === 0 ? NEON.amber : i % 3 === 1 ? NEON.cyan : NEON.blue,
      })).filter((b) => Math.abs(b.x) > 32),
    [],
  );

  useEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const c = new THREE.Color();
    bars.forEach((b, i) => {
      m.compose(new THREE.Vector3(b.x, b.h / 2, b.z), q, new THREE.Vector3(0.28, b.h, 0.28));
      mesh.current?.setMatrixAt(i, m);
      c.set(b.color).multiplyScalar(0.72);
      mesh.current?.setColorAt(i, c);
    });
    if (mesh.current) {
      mesh.current.instanceMatrix.needsUpdate = true;
      if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true;
    }
  }, [bars]);

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, bars.length]} frustumCulled={false}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color="#ffffff" toneMapped={false} />
    </instancedMesh>
  );
}

function Rain() {
  const material = useRef<THREE.ShaderMaterial>(null);
  const geometry = useMemo(() => {
    const count = 1100;
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand(i * 1.7 + 1) - 0.5) * 200;
      positions[i * 3 + 1] = rand(i * 3.9 + 2) * 44;
      positions[i * 3 + 2] = 40 - rand(i * 5.3 + 3) * 400;
      speeds[i] = 18 + rand(i * 7.7 + 4) * 26;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    g.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    return g;
  }, []);

  useFrame((state) => {
    if (material.current) material.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={material}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={{ uTime: { value: 0 } }}
        vertexShader={/* glsl */ `
          uniform float uTime;
          attribute float aSpeed;
          varying float vA;
          void main() {
            vec3 p = position;
            p.y = mod(p.y - uTime * aSpeed, 44.0);
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = clamp(120.0 / max(1.0, -mv.z), 1.0, 3.5);
            vA = smoothstep(0.0, 3.0, p.y);
          }
        `}
        fragmentShader={/* glsl */ `
          varying float vA;
          void main() {
            gl_FragColor = vec4(0.62, 0.86, 1.0, vA * 0.5);
          }
        `}
      />
    </points>
  );
}

function Drones() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const drones = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        radius: 10 + rand(i * 2.2 + 1) * 34,
        height: 12 + rand(i * 4.4 + 3) * 20,
        speed: 0.12 + rand(i * 6.6 + 5) * 0.25,
        phase: rand(i * 8.8 + 7) * Math.PI * 2,
        cz: -20 - rand(i * 3.3 + 2) * 300,
      })),
    [],
  );

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3(0.5, 0.5, 0.5);
    drones.forEach((d, i) => {
      const a = t * d.speed + d.phase;
      m.compose(
        new THREE.Vector3(Math.cos(a) * d.radius, d.height + Math.sin(a * 2) * 1.4, d.cz + Math.sin(a) * d.radius),
        q.identity(),
        s,
      );
      mesh.current!.setMatrixAt(i, m);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, drones.length]} frustumCulled={false}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color={NEON.cyan} toneMapped={false} />
    </instancedMesh>
  );
}

function Traffic() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const cars = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        x: i % 2 === 0 ? -46 - rand(i * 2.1) * 24 : 38 + rand(i * 2.1) * 26,
        y: 17 + (i % 3) * 7,
        offset: rand(i * 5.5 + 1) * 420,
        speed: 20 + rand(i * 3.3 + 2) * 34,
      })),
    [],
  );

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3(1.1, 0.45, 3.2);
    cars.forEach((c, i) => {
      const z = 40 - ((t * c.speed + c.offset) % 420);
      m.compose(new THREE.Vector3(c.x, c.y, z), q, s);
      mesh.current!.setMatrixAt(i, m);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, cars.length]} frustumCulled={false}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color={NEON.amber} toneMapped={false} />
    </instancedMesh>
  );
}

export function CityWorld() {
  return (
    <group>
      <Ground />
      <Puddles />
      <Towers />
      <NeonBars />
      <Rain />
      <Drones />
      <Traffic />
      <CityLandmarks />
    </group>
  );
}
