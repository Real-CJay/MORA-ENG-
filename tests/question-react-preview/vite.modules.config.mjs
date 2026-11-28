import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    emptyOutDir: false,
    outDir: fileURLToPath(new URL('../../vendor/react-question', import.meta.url)),
    lib: {
      entry: fileURLToPath(new URL('src/live-modules.tsx', import.meta.url)),
      name: 'MoraModules',
      formats: ['iife'],
      fileName: () => 'modules.min.js'
    }
  }
});
