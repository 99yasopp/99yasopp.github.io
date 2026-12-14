import { create } from 'zustand';
import { SOUND_KEY, SCROLL_KEY } from './config';

export type Theme = 'terrain' | 'city';

const prefersLight = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: light)').matches;

const storedTheme = (): Theme => {
  try {
    const v = localStorage.getItem(SCROLL_KEY);
    if (v === 'terrain' || v === 'city') return v;
  } catch {
    /* private mode */
  }
  return prefersLight() ? 'terrain' : 'city';
};

const storedSound = () => {
  try {
    return localStorage.getItem(SOUND_KEY) === 'on';
  } catch {
    return false;
  }
};

export const detectQuality = (): 'high' | 'low' => {
  if (typeof window === 'undefined') return 'high';
  const small = window.matchMedia('(max-width: 767px)').matches;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const cores = navigator.hardwareConcurrency ?? 8;
  return small || coarse || cores <= 4 ? 'low' : 'high';
};

type Morph = { from: Theme; to: Theme; x: number; y: number };

type Store = {
  theme: Theme;
  morph: Morph | null;
  progress: number;
  isLoaded: boolean;
  sound: boolean;
  plain: boolean;
  reduced: boolean;
  quality: 'high' | 'low';
  project: string | null;
  toast: string | null;

  setTheme: (theme: Theme, origin?: { x: number; y: number }) => void;
  toggleTheme: (origin?: { x: number; y: number }) => void;
  finishMorph: () => void;
  setProgress: (p: number) => void;
  setLoaded: () => void;
  setSound: (on: boolean) => void;
  setPlain: (on: boolean) => void;
  setReduced: (on: boolean) => void;
  openProject: (id: string) => void;
  closeProject: () => void;
  showToast: (text: string | null) => void;
};

export const useStore = create<Store>((set, get) => ({
  theme: storedTheme(),
  morph: null,
  progress: 0,
  isLoaded: false,
  sound: storedSound(),
  plain: false,
  reduced: false,
  quality: detectQuality(),
  project: null,
  toast: null,

  setTheme: (theme, origin) => {
    const { theme: current, morph } = get();
    if (theme === current || morph) return;
    set({
      theme,
      morph: {
        from: current,
        to: theme,
        x: origin?.x ?? window.innerWidth / 2,
        y: origin?.y ?? window.innerHeight / 2,
      },
    });
  },

  toggleTheme: (origin) => {
    const theme = get().theme === 'city' ? 'terrain' : 'city';
    get().setTheme(theme, origin);
  },

  finishMorph: () => set({ morph: null }),
  setProgress: (progress) => set({ progress }),
  setLoaded: () => set({ isLoaded: true }),
  setSound: (sound) => {
    try {
      localStorage.setItem(SOUND_KEY, sound ? 'on' : 'off');
    } catch {
      /* ignore */
    }
    set({ sound });
  },
  setPlain: (plain) => set({ plain }),
  setReduced: (reduced) => set({ reduced }),
  openProject: (project) => set({ project }),
  closeProject: () => set({ project: null }),
  showToast: (toast) => set({ toast }),
}));
