import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import { externalReactRollup } from './vite.shared-react.mjs';

export default defineConfig({
  plugins: [tailwindcss()],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    emptyOutDir: false,
    outDir: fileURLToPath(new URL('../../vendor/react-question', import.meta.url)),
    rollupOptions: externalReactRollup,
    lib: {
      entry: fileURLToPath(new URL('src/live-results.tsx', import.meta.url)),
      name: 'MoraResultsUIBundle',
      formats: ['iife'],
      fileName: () => 'results.min.js'
    }
  }
});
