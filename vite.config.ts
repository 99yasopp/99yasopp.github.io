import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * GitHub Pages base path.
 * - User site (repo `99yasopp.github.io`) -> '/' (default, nothing to do)
 * - Project site (repo `my-repo`)        -> '/my-repo/'
 * Set it at build time:
 *   VITE_BASE_PATH=/my-repo/ npm run build
 */
const base = process.env.VITE_BASE_PATH || '/';

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    // three + drei land in one chunk; the lazy postprocessing chunk is separate.
    chunkSizeWarningLimit: 1500,
  },
});
