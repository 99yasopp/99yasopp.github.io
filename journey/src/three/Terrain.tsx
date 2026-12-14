import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WORLDS } from '../config';
import { rand, terrainHeight } from '../lib/runtime';
import { Glow } from './shared';
import { TerrainLandmarks } from './landmarks/TerrainLandmarks';

const T = WORLDS.terrain;

function Ground() {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(520, 640, 104, 120);
    g.rotateX(-Math.PI / 2);
    g.translate(0, 0, -145);
    const pos = g.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const grass = new THREE.Color(T.ground);
    const rock = new THREE.Color(T.rock);
    const sand = new THREE.Color(T.sand);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const h = terrainHeight(x, z);
      pos.setY(i, h);
      const n = rand(i * 1.37 + 4);
      if (h < 0.9) c.copy(sand).lerp(grass, 0.45 + n * 0.2);
      else c.copy(grass).lerp(rock, Math.min(1, Math.max(0, (h - 4) / 22)));
      c.offsetHSL(0, 0, (n - 0.5) * 0.05);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial vertexColors flatShading roughness={0.95} metalness={0} />
    </mesh>
  );
}

function riverPoints() {
  const pts: THREE.Vector3[] = [];
  for (let z = 70; z >= -370; z -= 10) {
    pts.push(new THREE.Vector3(-20 + Math.sin(z * 0.015) * 8, 0.12, z));
  }
  return pts;
}

function Water() {
  const texture = useMemo(() => {
    const el = document.createElement('canvas');
    el.width = 128;
    el.height = 128;
    const c = el.getContext('2d')!;
    c.fillStyle = '#346f7d';
    c.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 90; i++) {
      c.strokeStyle = `rgba(210,240,240,${0.05 + Math.random() * 0.12})`;
      c.beginPath();
      const y = Math.random() * 128;
      c.moveTo(0, y);
      c.bezierCurveTo(40, y + Math.random() * 4, 90, y - Math.random() * 4, 128, y);
      c.stroke();
    }
    const tex = new THREE.CanvasTexture(el);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 18);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  const river = useMemo(() => {
    const pts = riverPoints();
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];
    pts.forEach((p, i) => {
      positions.push(p.x - 3, p.y, p.z, p.x + 3, p.y, p.z);
      uvs.push(0, i / pts.length, 1, i / pts.length);
      if (i < pts.length - 1) {
        const a = i * 2;
        indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setIndex(indices);
    g.computeVertexNormals();
    return g;
  }, []);

  useFrame((state) => {
    texture.offset.y = -state.clock.elapsedTime * 0.012;
  });

  return (
    <group>
      <mesh geometry={river} receiveShadow>
        <meshStandardMaterial
          map={texture}
          color={T.water}
          roughness={0.22}
          metalness={0.35}
          transparent
          opacity={0.88}
        />
      </mesh>
      <mesh position={[-36, 0.14, -62]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[24, 48]} />
        <meshStandardMaterial
          map={texture}
          color={T.water}
          roughness={0.18}
          metalness={0.4}
          transparent
          opacity={0.9}
        />
      </mesh>
    </group>
  );
}

function Trees() {
  const trunks = useRef<THREE.InstancedMesh>(null);
  const leaves = useRef<THREE.InstancedMesh>(null);

  const trees = useMemo(() => {
    const list: { x: number; y: number; z: number; s: number; tone: number }[] = [];
    let i = 0;
    while (list.length < 150 && i < 4000) {
      const x = (rand(i * 3.1) - 0.5) * 420;
      const z = -145 + (rand(i * 7.7 + 2) - 0.5) * 600;
      const y = terrainHeight(x, z);
      const nearLake = Math.hypot(x + 36, z + 62) < 30;
      const nearPath = Math.abs(x) < 24 && z > -340;
      const nearStop = Math.abs(x - 12) < 16 || Math.abs(x + 12) < 16;
      if (!nearLake && !nearPath && !nearStop && y < 30) {
        list.push({ x, y, z, s: 0.7 + rand(i * 5.3 + 9) * 1.1, tone: rand(i * 2.9 + 1) });
      }
      i++;
    }
    return list;
  }, []);

  useEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const c = new THREE.Color();
    // Lift the instanced geometry so the trunk sits on the ground.
    trunks.current?.geometry.translate(0, 1.7, 0);
    leaves.current?.geometry.translate(0, 4.9, 0);
    trees.forEach((t, i) => {
      m.compose(
        new THREE.Vector3(t.x, t.y, t.z),
        q.identity(),
        new THREE.Vector3(t.s, t.s, t.s),
      );
      trunks.current?.setMatrixAt(i, m);
      leaves.current?.setMatrixAt(i, m);
      c.set(T.leaf).lerp(new THREE.Color(T.leaf2), t.tone);
      leaves.current?.setColorAt(i, c);
    });
    if (trunks.current) trunks.current.instanceMatrix.needsUpdate = true;
    if (leaves.current) {
      leaves.current.instanceMatrix.needsUpdate = true;
      if (leaves.current.instanceColor) leaves.current.instanceColor.needsUpdate = true;
    }
  }, [trees]);

  return (
    <group>
      <instancedMesh ref={trunks} args={[undefined, undefined, trees.length]} frustumCulled={false}>
        <cylinderGeometry args={[0.26, 0.36, 3.4, 6]} />
        <meshStandardMaterial color={T.trunk} roughness={0.9} flatShading />
      </instancedMesh>
      <instancedMesh ref={leaves} args={[undefined, undefined, trees.length]} frustumCulled={false}>
        <coneGeometry args={[2.1, 6.4, 7]} />
        <meshStandardMaterial color={T.leaf} roughness={0.85} flatShading vertexColors />
      </instancedMesh>
    </group>
  );
}

function Rocks() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const rocks = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => {
        const x = (rand(i * 4.3 + 5) - 0.5) * 460;
        const z = -145 + (rand(i * 8.9 + 7) - 0.5) * 610;
        return {
          x,
          y: terrainHeight(x, z),
          z,
          s: 0.5 + rand(i * 6.7 + 3) * 2.2,
          r: rand(i * 1.9 + 2) * Math.PI,
        };
      }),
    [],
  );

  useEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    rocks.forEach((r, i) => {
      q.setFromEuler(new THREE.Euler(0, r.r, 0));
      m.compose(new THREE.Vector3(r.x, r.y + r.s * 0.3, r.z), q, new THREE.Vector3(r.s, r.s * 0.7, r.s));
      mesh.current?.setMatrixAt(i, m);
    });
    if (mesh.current) mesh.current.instanceMatrix.needsUpdate = true;
  }, [rocks]);

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, rocks.length]} frustumCulled={false}>
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color={T.rock} roughness={0.9} flatShading />
    </instancedMesh>
  );
}

function Clouds() {
  const group = useRef<THREE.Group>(null);
  const clouds = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        x: (rand(i * 3.7) - 0.5) * 380,
        y: 34 + rand(i * 5.1 + 4) * 26,
        z: -150 + (rand(i * 9.3 + 6) - 0.5) * 420,
        s: 6 + rand(i * 2.2 + 8) * 9,
        phase: rand(i * 4.4 + 1) * Math.PI * 2,
      })),
    [],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    group.current?.children.forEach((child, i) => {
      child.position.x = clouds[i].x + Math.sin(t * 0.03 + clouds[i].phase) * 14;
    });
  });

  return (
    <group ref={group}>
      {clouds.map((c, i) => (
        <group key={i} position={[c.x, c.y, c.z]}>
          {[0, 1, 2].map((k) => (
            <mesh key={k} position={(k - 1) * c.s * 0.55} scale={[c.s * (1 - k * 0.18), c.s * 0.3, c.s * 0.45]}>
              <sphereGeometry args={[1, 10, 8]} />
              <meshBasicMaterial color="#fff8ea" transparent opacity={0.42} depthWrite={false} fog />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function Pollen() {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(420 * 3);
    for (let i = 0; i < 420; i++) {
      arr[i * 3] = (rand(i * 2.1 + 3) - 0.5) * 180;
      arr[i * 3 + 1] = 0.6 + rand(i * 3.3 + 8) * 22;
      arr[i * 3 + 2] = 40 - rand(i * 5.7 + 1) * 380;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!points.current) return;
    const t = state.clock.elapsedTime;
    points.current.rotation.y = Math.sin(t * 0.02) * 0.06;
    points.current.position.y = Math.sin(t * 0.25) * 0.35;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.16}
        color="#fff3d4"
        transparent
        opacity={0.75}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function Birds() {
  const group = useRef<THREE.Group>(null);
  const birds = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => ({
        radius: 16 + i * 4,
        height: 22 + i * 2.5,
        speed: 0.16 + i * 0.02,
        phase: i * 1.7,
      })),
    [],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    group.current?.children.forEach((bird, i) => {
      const b = birds[i];
      bird.position.set(
        Math.cos(t * b.speed + b.phase) * b.radius,
        b.height + Math.sin(t * 0.6 + b.phase) * 0.6,
        -110 + Math.sin(t * b.speed + b.phase) * b.radius,
      );
      bird.rotation.y = -t * b.speed - b.phase;
      bird.children.forEach((wing, k) => {
        wing.rotation.z = Math.sin(t * 5 + b.phase) * 0.5 * (k === 0 ? 1 : -1);
      });
    });
  });

  return (
    <group ref={group}>
      {birds.map((_, i) => (
        <group key={i}>
          <mesh position={[-0.55, 0, 0]}>
            <planeGeometry args={[1.2, 0.3]} />
            <meshBasicMaterial color="#243028" side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0.55, 0, 0]}>
            <planeGeometry args={[1.2, 0.3]} />
            <meshBasicMaterial color="#243028" side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Sun() {
  return (
    <group position={[-120, 92, -350]}>
      <Glow color="#ffb066" size={58} opacity={0.4} />
      <mesh>
        <sphereGeometry args={[4.4, 16, 16]} />
        <meshBasicMaterial color="#ffe0b8" toneMapped={false} />
      </mesh>
    </group>
  );
}

export function TerrainWorld() {
  return (
    <group>
      <Sun />
      <Ground />
      <Water />
      <Trees />
      <Rocks />
      <Clouds />
      <Pollen />
      <Birds />
      <TerrainLandmarks />
    </group>
  );
}
