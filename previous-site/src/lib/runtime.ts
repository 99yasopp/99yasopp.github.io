import type { Theme } from '../store';

/**
 * Mutable mirror of the store for the render loop and 3D landmarks.
 * Avoids re-rendering dozens of meshes on every scroll tick.
 */
export const runtime = {
  chapter: null as number | null,
  theme: 'city' as Theme,
  loaded: false,
  /** 0 = terrain palette, 1 = city palette. Eased in the scene. */
  env: 1,
};

/** Tiny seeded value noise + fbm for the terrain. */
export function makeNoise(seed = 7) {
  const hash = (x: number, y: number) => {
    const h = Math.sin(x * 127.1 + y * 311.7 + seed * 17.13) * 43758.5453;
    return h - Math.floor(h);
  };
  const value = (x: number, y: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi);
    const b = hash(xi + 1, yi);
    const c = hash(xi, yi + 1);
    const d = hash(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  const fbm = (x: number, y: number, octaves = 4) => {
    let sum = 0;
    let amp = 0.5;
    let freq = 1;
    for (let i = 0; i < octaves; i++) {
      sum += value(x * freq, y * freq) * amp;
      freq *= 2;
      amp *= 0.5;
    }
    return sum;
  };
  return { value, fbm };
}

/** Ground height at a world position: flat corridor along the camera path, hills to the sides. */
const noise = makeNoise(11);
export function terrainHeight(x: number, z: number) {
  const corridor = Math.min(1, Math.max(0, (Math.abs(x) - 16) / 44));
  const side = noise.fbm(x * 0.018, z * 0.018, 4) * 10 * corridor;
  const far = Math.pow(corridor, 2) * noise.fbm(x * 0.006 + 40, z * 0.006, 3) * 34;
  const ring = Math.max(0, (Math.hypot(x + 10, z + 150) - 170) / 90);
  return side + far + Math.min(1, ring) * noise.fbm(x * 0.01, z * 0.01, 2) * 26;
}

/** Deterministic random in [0,1). */
export function rand(seed: number) {
  const x = Math.sin(seed * 128.71 + 3.17) * 43758.5453;
  return x - Math.floor(x);
}
