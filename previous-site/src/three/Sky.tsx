import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WORLDS } from '../config';
import { runtime } from '../lib/runtime';

const vertex = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragment = /* glsl */ `
  varying vec3 vDir;
  uniform vec3 topA; uniform vec3 horA; uniform vec3 botA;
  uniform vec3 topB; uniform vec3 horB; uniform vec3 botB;
  uniform float uMix;

  float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  void main() {
    vec3 d = normalize(vDir);
    vec3 top = mix(topA, topB, uMix);
    vec3 hor = mix(horA, horB, uMix);
    vec3 bot = mix(botA, botB, uMix);
    float y = d.y;
    vec3 col = y > 0.0
      ? mix(hor, top, pow(clamp(y, 0.0, 1.0), 0.55))
      : mix(hor, bot, pow(clamp(-y, 0.0, 1.0), 0.5));

    float sun = pow(max(0.0, dot(d, normalize(vec3(-0.15, 0.12, -1.0)))), 22.0);
    col += mix(vec3(1.0, 0.62, 0.32), vec3(0.16, 0.7, 0.95), uMix) * sun * mix(0.85, 0.3, uMix);

    vec2 sp = floor(d.xz * 340.0 / max(0.15, d.y + 0.35));
    float star = step(0.9965, h(sp)) * smoothstep(0.02, 0.45, y);
    col += vec3(0.82, 0.92, 1.0) * star * uMix * 0.85;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function Sky() {
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => {
    const c = (hex: string) => new THREE.Color(hex);
    const t = WORLDS.terrain;
    const city = WORLDS.city;
    return {
      topA: { value: c(t.skyTop) },
      horA: { value: c(t.skyHorizon) },
      botA: { value: c(t.skyBottom) },
      topB: { value: c(city.skyTop) },
      horB: { value: c(city.skyHorizon) },
      botB: { value: c(city.skyBottom) },
      uMix: { value: runtime.env },
    };
  }, []);

  useFrame(() => {
    if (material.current) material.current.uniforms.uMix.value = runtime.env;
  });

  return (
    <mesh position={[0, 0, -140]} renderOrder={-1} frustumCulled={false}>
      <sphereGeometry args={[620, 32, 24]} />
      <shaderMaterial
        ref={material}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        side={THREE.BackSide}
        depthWrite={false}
        toneMapped={false}
        fog={false}
      />
    </mesh>
  );
}
