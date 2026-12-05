import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [tailwindcss()],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    emptyOutDir: false,
    outDir: fileURLToPath(new URL('../../vendor/react-question', import.meta.url)),
    assetsInlineLimit: 0,
    lib: {
      entry: fileURLToPath(new URL('src/live-account.tsx', import.meta.url)),
      name: 'MoraAccount',
      formats: ['iife'],
      fileName: () => 'account.min.js'
    }
  }
});
