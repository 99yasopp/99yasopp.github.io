import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Base path for this site. It is served from a subfolder of the Pages site:
 *   https://<user>.github.io/<repo>/living-workspace/
 * Change the default here (or set VITE_BASE_PATH at build time) if the repo
 * name changes. The deploy workflow passes it explicitly.
 */
const base = process.env.VITE_BASE_PATH || '/living-workspace/';

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    // three + drei land in one chunk; the lazy postprocessing chunk is separate.
    chunkSizeWarningLimit: 1500,
  },
});
