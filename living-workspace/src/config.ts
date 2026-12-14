import type { Section } from './store';

/** Base URL for public assets, so every path survives a GitHub Pages subpath. */
export const BASE = import.meta.env.BASE_URL;

/**
 * Model slots. Leave empty to use the procedural mesh.
 * Drop a file in public/models/ and point to it:
 *   monitor: `${BASE}models/monitor.glb`,
 * The object component picks it up, loads it with useGLTF and keeps the
 * interactive hit area and camera target exactly as they are.
 */
export const MODELS: Partial<Record<Section | 'window' | 'lamp', string>> = {};

/** Desk geometry, in metres. The camera targets below are derived from it. */
export const DESK = { w: 2.7, d: 0.86, h: 0.76 };
export const WALL_Z = -0.95;

export const ANCHOR = {
  monitor: [0, DESK.h, -0.44],
  keyboard: [0, DESK.h + 0.005, 0.1],
  mouse: [0.45, DESK.h + 0.005, 0.13],
  notebook: [-0.72, DESK.h + 0.006, 0.15],
  laptop: [-0.99, DESK.h, -0.3],
  phone: [0.63, DESK.h, -0.2],
  mug: [0.94, DESK.h, 0.2],
  lamp: [-1.24, DESK.h, -0.34],
  plant: [1.16, DESK.h, -0.28],
  shelf: [0.78, 1.42, WALL_Z + 0.09],
  window: [-1.1, 1.6, WALL_Z + 0.03],
  frame: [1.45, 1.6, WALL_Z + 0.03],
  led: [0, DESK.h + 0.035, WALL_Z + 0.03],
} as const;

export type View = { px: number; py: number; pz: number; tx: number; ty: number; tz: number };

export const OVERVIEW: View = { px: 0, py: 1.6, pz: 2.4, tx: 0, ty: 1.08, tz: -0.4 };

/** Portrait screens need a different frame: closer in, tilted down a touch less. */
export const OVERVIEW_MOBILE: View = { px: 0, py: 2.1, pz: 3.5, tx: 0, ty: 1.05, tz: -0.42 };

/** Where the camera flies on a click. 1.2s of eased motion, no cuts. */
export const VIEWS: Record<Section, View> = {
  projects: { px: 0, py: 1.27, pz: 1.35, tx: 0, ty: 1.27, tz: -0.44 },
  about: { px: -0.72, py: 1.38, pz: 1.0, tx: -0.72, ty: 0.78, tz: 0.15 },
  skills: { px: 0.78, py: 1.8, pz: 0.75, tx: 0.78, ty: 1.78, tz: -0.9 },
  contact: { px: 0.63, py: 1.06, pz: 0.22, tx: 0.63, ty: 0.86, tz: -0.2 },
  terminal: { px: -0.99, py: 1.14, pz: 0.2, tx: -0.99, ty: 0.9, tz: -0.28 },
  mug: { px: 0.94, py: 1.02, pz: 0.62, tx: 0.94, ty: 0.8, tz: 0.2 },
};

/** Where the intro sweep starts. */
export const INTRO_START: View = { px: 2.1, py: 1.05, pz: 3.3, tx: -0.4, ty: 1.3, tz: -0.7 };

export const FLY_DURATION = 1.2;
