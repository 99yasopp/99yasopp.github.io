import type { Theme } from '../store';

/**
 * Scene colors. Night is the default look; day keeps the same geometry and
 * swaps warmth for daylight. Keep these close to src/index.css tokens.
 */
export type Palette = {
  wall: string;
  floor: string;
  desk: string;
  deskEdge: string;
  metal: string;
  dark: string;
  paper: string;
  ink: string;
  accent: string;
  hot: string;
  green: string;
  screen: string;
  lamp: string;
  ambient: number;
  sun: string;
  sky: [string, string];
};

const night: Palette = {
  wall: '#151c27',
  floor: '#0b1017',
  desk: '#2c3442',
  deskEdge: '#212833',
  metal: '#3d4756',
  dark: '#0a0e14',
  paper: '#e7e3da',
  ink: '#0d1219',
  accent: '#2f81f7',
  hot: '#ff7a1a',
  green: '#34d399',
  screen: '#0a1220',
  lamp: '#cfe2ff',
  ambient: 0.3,
  sun: '#8fb6ff',
  sky: ['#0a1220', '#1d3b63'],
};

const day: Palette = {
  wall: '#d8e1ec',
  floor: '#c3cfdd',
  desk: '#f1f4f9',
  deskEdge: '#dde4ee',
  metal: '#9aa9bb',
  dark: '#1b2430',
  paper: '#ffffff',
  ink: '#0b1220',
  accent: '#1f5fd0',
  hot: '#d9640a',
  green: '#0f9f6e',
  screen: '#101a2a',
  lamp: '#eaf3ff',
  ambient: 0.62,
  sun: '#eef4ff',
  sky: ['#bcd7f5', '#f2f7fd'],
};

export const palette = (theme: Theme): Palette => (theme === 'day' ? day : night);
