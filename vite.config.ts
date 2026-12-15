import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Site base path. "/" is correct for username.github.io.
 * For a project site (username.github.io/repo) build with
 * VITE_BASE_PATH=/repo/ — every asset and internal link follows it.
 */
const base = process.env.VITE_BASE_PATH || '/';

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 1600,
  },
});
