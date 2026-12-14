import { create } from 'zustand';
import { facts } from './content';

export type Section = 'projects' | 'about' | 'skills' | 'contact' | 'terminal' | 'mug';
export type HoverTarget = Section | 'window';
export type Theme = 'night' | 'day';

export const SECTIONS: Section[] = ['projects', 'about', 'skills', 'contact', 'terminal', 'mug'];

const read = <T extends string>(key: string, fallback: T): T => {
  try {
    const v = localStorage.getItem(key);
    return (v as T) ?? fallback;
  } catch {
    return fallback;
  }
};

const detectQuality = (): 'high' | 'low' => {
  if (typeof window === 'undefined') return 'high';
  const small = window.matchMedia('(max-width: 767px)').matches;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const cores = navigator.hardwareConcurrency ?? 8;
  return small || coarse || cores <= 4 ? 'low' : 'high';
};

type Store = {
  section: Section | null;
  hovered: HoverTarget | null;
  theme: Theme;
  sound: boolean;
  ready: boolean;
  plain: boolean;
  quality: 'high' | 'low';
  fact: number;
  open: (section: Section | null) => void;
  hover: (target: HoverTarget | null) => void;
  toggleTheme: () => void;
  toggleSound: () => void;
  setReady: (ready: boolean) => void;
  setPlain: (plain: boolean) => void;
  nextFact: () => void;
};

export const useStore = create<Store>()((set, get) => ({
  section: null,
  hovered: null,
  // index.html already resolved stored theme + system preference before paint.
  theme: (document.documentElement.dataset.mode as Theme) || 'night',
  sound: read<string>('lw-sound', 'off') === 'on',
  ready: false,
  plain: false,
  quality: detectQuality(),
  fact: 0,

  open: (section) => set({ section }),
  hover: (hovered) => set({ hovered }),

  toggleTheme: () => {
    const theme: Theme = get().theme === 'night' ? 'day' : 'night';
    try {
      localStorage.setItem('lw-theme', theme);
    } catch {
      /* storage blocked */
    }
    set({ theme });
  },

  toggleSound: () => {
    const sound = !get().sound;
    try {
      localStorage.setItem('lw-sound', sound ? 'on' : 'off');
    } catch {
      /* storage blocked */
    }
    set({ sound });
  },

  setReady: (ready) => set({ ready }),
  setPlain: (plain) => set({ plain }),
  nextFact: () => set({ fact: (get().fact + 1) % facts.length }),
}));
