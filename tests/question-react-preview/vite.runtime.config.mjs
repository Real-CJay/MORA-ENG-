import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    emptyOutDir: false,
    outDir: fileURLToPath(new URL('../../vendor/react-question', import.meta.url)),
    lib: {
      entry: fileURLToPath(new URL('src/react-runtime.ts', import.meta.url)),
      name: 'MoraReactRuntimeBundle',
      formats: ['iife'],
      fileName: () => 'react-runtime.min.js'
    }
  }
});
