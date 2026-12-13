import { defineConfig } from 'vite';

// User site repo (99yasopp.github.io) serves from the domain root.
export default defineConfig({
  base: '/',
  build: { target: 'es2022' },
});
