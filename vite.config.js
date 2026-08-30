import { defineConfig } from 'vite';

export default defineConfig({
  // Static multi-file vanilla JS site — no framework plugins needed.
  // Vercel auto-detects Vite and runs `npm run build` -> outputs to /dist.
  build: {
    outDir: 'dist',
  },
});
