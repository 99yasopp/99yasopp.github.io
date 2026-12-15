/**
 * Look and feel knobs: section palettes, the object's state per section, and
 * the .glb swap point. Copy lives in content.ts.
 */

import type { SectionId } from './content';

export type ThemeName = 'light' | 'dark';
export type ShapeId = 'sphere' | 'cube' | 'ring' | 'knot';

/** What the object does in a section. Shared by both themes. */
export type ObjectState = {
  shape: ShapeId;
  /** Desktop scale and offset in world units. */
  scale: number;
  x: number;
  y: number;
  /** Distortion amount for the glossy blob. */
  distort: number;
};

export const OBJECT_STATES: Record<SectionId, ObjectState> = {
  hero: { shape: 'sphere', scale: 1.25, x: 1.4, y: 0, distort: 0.16 },
  about: { shape: 'sphere', scale: 0.8, x: -1.25, y: 0, distort: 0.07 },
  skills: { shape: 'ring', scale: 0.9, x: -1.3, y: 0.05, distort: 0.1 },
  projects: { shape: 'cube', scale: 0.78, x: -1.5, y: -1.15, distort: 0.04 },
  experience: { shape: 'knot', scale: 0.95, x: 1.25, y: 0, distort: 0.1 },
  contact: { shape: 'sphere', scale: 1.15, x: 1.2, y: 0, distort: 0.14 },
};

export type SectionLook = {
  /** Background gradient stops. */
  bg: [string, string, string];
  /** Two drifting blurred blobs. */
  blob: [string, string];
  /** Object colour. */
  object: string;
};

type ThemeLooks = Record<SectionId, SectionLook> & { projectObjects: string[] };

/* LIGHT — natural, warm, airy. Sand, sage, sky, soft peach. */
const light: ThemeLooks = {
  hero: { bg: ['#f8f1e7', '#edf3ef', '#dbe9f1'], blob: ['#f2cfae', '#bcdacd'], object: '#5c9e86' },
  about: { bg: ['#f2f5ef', '#e9f1f2', '#dfeaf1'], blob: ['#c6ded3', '#cfe2f0'], object: '#4f93b4' },
  skills: { bg: ['#faf2e5', '#f6e9da', '#efe4d8'], blob: ['#f3cda6', '#dbe4bf'], object: '#d18a4e' },
  projects: { bg: ['#eff4ef', '#e6eff1', '#dde8ee'], blob: ['#b9d6c9', '#c9d8e8'], object: '#3f8a71' },
  experience: { bg: ['#f5f3e7', '#eef1e3', '#e6ecdd'], blob: ['#d6e1b8', '#e7dcc0'], object: '#8ca558' },
  contact: { bg: ['#fbf3e9', '#f9e9dd', '#f3e4e1'], blob: ['#f4c8a7', '#e8cdd5'], object: '#df9059' },
  projectObjects: ['#3f8a71', '#4f93b4', '#cf8448'],
};

/* DARK — neo city night. Navy base, cyan, amber, magenta. */
const dark: ThemeLooks = {
  hero: { bg: ['#060a13', '#0a1120', '#101b30'], blob: ['#0f3d4a', '#341538'], object: '#58e2ee' },
  about: { bg: ['#070b15', '#0a1224', '#0d1932'], blob: ['#12304f', '#1d2a5c'], object: '#7f9dff' },
  skills: { bg: ['#0a0912', '#110e1c', '#191223'], blob: ['#4a2a0e', '#2a1030'], object: '#ffb24a' },
  projects: { bg: ['#0a0714', '#120a1f', '#190e2a'], blob: ['#3a1030', '#101d3d'], object: '#ff5fa2' },
  experience: { bg: ['#060c12', '#08141b', '#0b1c21'], blob: ['#0f3a34', '#1a2e14'], object: '#3ee0a8' },
  contact: { bg: ['#070b14', '#0b1323', '#121a30'], blob: ['#123448', '#2a1438'], object: '#58e2ee' },
  projectObjects: ['#ff5fa2', '#58e2ee', '#ffb24a'],
};

export const palettes: Record<ThemeName, ThemeLooks> = { light, dark };

export const SECTION_ORDER: SectionId[] = [
  'hero',
  'about',
  'skills',
  'projects',
  'experience',
  'contact',
];

export const CAMERA_Z = 6;

/**
 * Swap the procedural object for a model: drop a .glb in public/ and set,
 * e.g. `object: 'models/thing.glb'`. The procedural object stays as fallback.
 */
export const MODELS: { object: string | null } = { object: null };
