import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { externalReactRollup } from './vite.shared-react.mjs';

export default defineConfig({
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    emptyOutDir: false,
    outDir: fileURLToPath(new URL('../../vendor/react-question', import.meta.url)),
    rollupOptions: externalReactRollup,
    lib: {
      entry: fileURLToPath(new URL('src/playgrounds/live-playgrounds.tsx', import.meta.url)),
      name: 'MoraPlaygroundsBundle',
      formats: ['iife'],
      fileName: () => 'playgrounds.min.js'
    }
  }
});
