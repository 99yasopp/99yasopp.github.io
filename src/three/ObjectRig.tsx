import { Suspense, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import {
  MODELS,
  OBJECT_STATES,
  SECTION_ORDER,
  palettes,
  type ObjectState,
  type ThemeName,
} from '../config';
import { scrollState } from '../lib/scroll';
import { usePrefersReducedMotion } from '../lib/hooks';
import { useStore } from '../store';
import { clamp } from '../lib/color';
import { createObjectGeometry, shapeWeights } from './morph';

const LAST = SECTION_ORDER.length - 1;

function stateAt(c: number): { i: number; t: number; a: ObjectState; b: ObjectState } {
  const value = clamp(c, 0, LAST);
  const i = Math.min(Math.floor(value), LAST - 1);
  return {
    i,
    t: value - i,
    a: OBJECT_STATES[SECTION_ORDER[i]],
    b: OBJECT_STATES[SECTION_ORDER[i + 1]],
  };
}

function objectColor(theme: ThemeName, section: number, project: number) {
  const id = SECTION_ORDER[section];
  const look = palettes[theme][id];
  if (id === 'projects') {
    return palettes[theme].projectObjects[project] ?? look.object;
  }
  return look.object;
}

const texCache: { glow?: THREE.CanvasTexture } = {};

function glowTexture() {
  if (texCache.glow) return texCache.glow;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,255,0.85)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.22)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texCache.glow = texture;
  return texture;
}

function GltfModel({ src }: { src: string }) {
  const { scene } = useGLTF(src);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const scale = 1.05 / (Math.max(size.x, size.y, size.z) || 1);
    clone.scale.setScalar(scale);
    const center = box.getCenter(new THREE.Vector3()).multiplyScalar(scale);
    clone.position.sub(center);
    return clone;
  }, [scene]);
  return <primitive object={model} />;
}

export function ObjectRig() {
  const { size } = useThree();
  const reduce = usePrefersReducedMotion();
  const mesh = useRef<THREE.Mesh>(null);
  const group = useRef<THREE.Group>(null);
  const sprite = useRef<THREE.Sprite>(null);
  const orbiters = useRef<THREE.InstancedMesh>(null);

  const mobile = size.width < 1024;
  const detail = mobile ? 9 : 14;

  const geometry = useMemo(() => createObjectGeometry(detail), [detail]);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDistort: { value: 0.2 },
    }),
    [],
  );

  const material = useMemo(() => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: '#2f6e59',
      roughness: 0.16,
      metalness: 0.08,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.1,
    });
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = uniforms.uTime;
      shader.uniforms.uDistort = uniforms.uDistort;
      shader.vertexShader = `uniform float uTime;\nuniform float uDistort;\n${shader.vertexShader}`;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <morphtarget_vertex>',
        `#include <morphtarget_vertex>
        {
          vec3 dir = normalize(position);
          float wobble =
            sin(dir.x * 4.0 + uTime * 0.85) *
            cos(dir.y * 3.0 - uTime * 0.65) *
            sin(dir.z * 3.5 + uTime * 0.45);
          transformed += normalize(normal) * wobble * uDistort * 0.42;
          transformed += dir * sin(uTime * 1.2 + dir.y * 2.0) * uDistort * 0.12;
        }`,
      );
    };
    return mat;
  }, [uniforms]);

  const orbGeo = useMemo(() => new THREE.IcosahedronGeometry(0.15, 1), []);
  const orbMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({ roughness: 0.2, metalness: 0.1, clearcoat: 1 }),
    [],
  );

  const smooth = useRef({
    x: OBJECT_STATES.hero.x,
    y: 0,
    scale: OBJECT_STATES.hero.scale,
    distort: OBJECT_STATES.hero.distort,
    weights: [0, 0, 0] as [number, number, number],
    spin: 0,
    color: new THREE.Color(palettes.light.hero.object),
  });

  const scratch = useMemo(
    () => ({ a: new THREE.Color(), b: new THREE.Color(), target: new THREE.Color() }),
    [],
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state, delta) => {
    const dt = Math.min(0.05, delta);
    const time = state.clock.elapsedTime;
    const { theme, activeProject } = useStore.getState();
    const elapsed = reduce ? 0 : time;

    const { i, t, a, b } = stateAt(scrollState.continuous);
    const targetX = mobile ? 0 : a.x + (b.x - a.x) * t;
    const targetY = mobile ? 1.32 : a.y + (b.y - a.y) * t;
    const layout = size.width < 1200 ? 0.78 : 1;
    const targetScale =
      (a.scale + (b.scale - a.scale) * t) * (mobile ? 0.52 : layout);
    const targetDistort = a.distort + (b.distort - a.distort) * t;

    const wa = shapeWeights(a.shape);
    const wb = shapeWeights(b.shape);
    const targetWeights: [number, number, number] = [
      wa[0] + (wb[0] - wa[0]) * t,
      wa[1] + (wb[1] - wa[1]) * t,
      wa[2] + (wb[2] - wa[2]) * t,
    ];

    scratch.a.set(objectColor(theme, i, activeProject));
    scratch.b.set(objectColor(theme, i + 1, activeProject));
    scratch.target.copy(scratch.a).lerp(scratch.b, t);

    const s = smooth.current;
    const k = 3.4;
    s.x = THREE.MathUtils.damp(s.x, targetX, k, dt);
    s.y = THREE.MathUtils.damp(s.y, targetY, k, dt);
    s.scale = THREE.MathUtils.damp(s.scale, targetScale, k, dt);
    s.distort = THREE.MathUtils.damp(s.distort, targetDistort, k, dt);
    for (let n = 0; n < 3; n++) {
      s.weights[n] = THREE.MathUtils.damp(s.weights[n], targetWeights[n], k * 1.15, dt);
    }
    s.color.lerp(scratch.target, 1 - Math.exp(-3.2 * dt));
    s.spin = THREE.MathUtils.damp(s.spin, activeProject * (Math.PI / 2), k, dt);

    const pulse = 1 + Math.sin(elapsed * 2.1) * 0.018 * (scrollState.continuous > 4.6 ? 1 : 0);

    if (group.current) {
      const px = reduce ? 0 : state.pointer.x * 0.16;
      const py = reduce ? 0 : state.pointer.y * 0.1;
      // Let the ring and ribbon keep facing the camera more than the blob does.
      const idle = 1 - 0.8 * s.weights[1] - 0.45 * s.weights[2];
      group.current.position.set(
        s.x + px,
        s.y + py + (reduce ? 0 : Math.sin(elapsed * 0.8) * 0.06),
        0,
      );
      group.current.scale.setScalar(s.scale * pulse);
      group.current.rotation.y =
        (reduce ? 0 : elapsed * 0.16 * idle) + s.spin + (reduce ? 0 : state.pointer.x * 0.15);
      group.current.rotation.x =
        (reduce ? 0.3 : Math.sin(elapsed * 0.24) * 0.12) + (reduce ? 0 : -state.pointer.y * 0.12);
    }

    const influences = mesh.current?.morphTargetInfluences;
    if (influences) {
      influences[0] = s.weights[0];
      influences[1] = s.weights[1];
      influences[2] = s.weights[2];
    }

    uniforms.uTime.value = elapsed;
    uniforms.uDistort.value = s.distort;

    material.color.copy(s.color);
    orbMat.color.copy(s.color);
    orbMat.emissive.copy(s.color).multiplyScalar(0.25);

    if (sprite.current) {
      const sm = sprite.current.material as THREE.SpriteMaterial;
      sm.color.copy(s.color);
      sm.opacity = theme === 'dark' ? 0.5 : 0.34;
    }

    if (orbiters.current) {
      const ring = s.weights[1];
      for (let n = 0; n < 3; n++) {
        const angle = (reduce ? 0.8 : elapsed * 0.45) + (n * Math.PI * 2) / 3;
        const radius = 1.6;
        dummy.position.set(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius * 0.86,
          Math.sin(angle * 2) * 0.3,
        );
        dummy.scale.setScalar(Math.max(0.0001, 0.15 * ring));
        dummy.rotation.set(angle, angle * 0.7, 0);
        dummy.updateMatrix();
        orbiters.current.setMatrixAt(n, dummy.matrix);
      }
      orbiters.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={group}>
      <sprite ref={sprite} position={[0, 0, -1.1]} scale={3.6}>
        <spriteMaterial
          map={glowTexture()}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>

      {MODELS.object ? (
        <Suspense fallback={null}>
          <GltfModel src={`${import.meta.env.BASE_URL}${MODELS.object}`} />
        </Suspense>
      ) : (
        <mesh ref={mesh} args={[geometry, material]} />
      )}

      <instancedMesh ref={orbiters} args={[orbGeo, orbMat, 3]} frustumCulled={false} />
    </group>
  );
}
