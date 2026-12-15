import { create } from 'zustand';
import type { ThemeName } from './config';

type Store = {
  theme: ThemeName;
  section: number;
  activeProject: number;
  openProject: number | null;
  setTheme: (theme: ThemeName) => void;
  toggleTheme: () => void;
  setSection: (section: number) => void;
  setActiveProject: (index: number) => void;
  open: (index: number) => void;
  close: () => void;
};

const initialTheme = (): ThemeName =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

export const useStore = create<Store>((set, get) => ({
  theme: initialTheme(),
  section: 0,
  activeProject: 0,
  openProject: null,
  setTheme: (theme) => set({ theme }),
  toggleTheme: () => set({ theme: get().theme === 'light' ? 'dark' : 'light' }),
  setSection: (section) => set({ section }),
  setActiveProject: (activeProject) => set({ activeProject }),
  open: (index) => set({ openProject: index }),
  close: () => set({ openProject: null }),
}));
