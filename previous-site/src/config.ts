/** Layout, camera and palette constants for the Journey. */

export const BASE = import.meta.env.BASE_URL;

/** Where each chapter's landmark stands (shared by both worlds). */
export const STOPS = [
  { x: 0, y: 0, z: 0 },
  { x: -12, y: 0, z: -62 },
  { x: 12, y: 0, z: -124 },
  { x: -12, y: 0, z: -186 },
  { x: 12, y: 0, z: -248 },
  { x: 0, y: 1.2, z: -312 },
] as const;

/** Camera path control points (Catmull-Rom through them). */
export const CAM: [number, number, number][] = [
  [0, 10, 44],
  [-8, 9, -26],
  [8, 9, -88],
  [-8, 9.5, -150],
  [8, 9, -212],
  [0, 10, -272],
];

/** What the camera looks at along the same progress. */
export const LOOK: [number, number, number][] = [
  [0, 3, -14],
  [-12, 3, -62],
  [12, 3, -124],
  [-12, 4, -186],
  [12, 3, -248],
  [0, 5, -312],
];

/** Render distance and fog for both worlds. */
export const WORLDS = {
  terrain: {
    fog: '#dfe6dc',
    density: 0.0042,
    skyTop: '#2c6a92',
    skyHorizon: '#ffc993',
    skyBottom: '#dfe6da',
    sun: '#ffb066',
    ground: '#6f9457',
    rock: '#9aa39a',
    sand: '#d8c8a6',
    water: '#3f8fa3',
    trunk: '#4a3a30',
    leaf: '#315d3c',
    leaf2: '#417a4b',
  },
  city: {
    fog: '#071018',
    density: 0.0135,
    skyTop: '#03050b',
    skyHorizon: '#0d2a44',
    skyBottom: '#02040a',
    sun: '#4be3ff',
    ground: '#05070c',
    rock: '#141a24',
    sand: '#1a2230',
    water: '#0c2b3a',
    trunk: '#101820',
    leaf: '#12313f',
    leaf2: '#1b4a5e',
  },
} as const;

/** Neon accents for the city (no red / pink / purple / yellow by request). */
export const NEON = {
  cyan: '#4be3ff',
  amber: '#ffa63d',
  blue: '#3b82f6',
  white: '#eaf6ff',
  green: '#34d399',
} as const;

/** 3D model slots. Drop a .glb in public/models and point here. */
export const MODELS: Partial<Record<'cabin' | 'beacon' | 'project', string>> = {};

export const SCROLL_KEY = 'journey-theme';
export const SOUND_KEY = 'journey-sound';

/** Total scroll length in viewports. Six chapters, each with room to read. */
export const SCROLL_VH = 760;
