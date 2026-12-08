import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { externalReactRollup } from './vite.shared-react.mjs';

export default defineConfig({
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    emptyOutDir: false,
    outDir: fileURLToPath(new URL('../../vendor/react-question', import.meta.url)),
    assetsInlineLimit: 0,
    rollupOptions: externalReactRollup,
    lib: {
      entry: fileURLToPath(new URL('src/live-settings.tsx', import.meta.url)),
      name: 'MoraSettingsUIBundle',
      formats: ['iife'],
      fileName: () => 'settings.min.js'
    }
  }
});
