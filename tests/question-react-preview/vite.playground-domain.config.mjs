import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { externalReactRollup } from './vite.shared-react.mjs';

const domain = String(process.env.MORA_PLAYGROUND_DOMAIN || '').trim();
if (!domain) {
  throw new Error('MORA_PLAYGROUND_DOMAIN environment variable is required (e.g., mechanics, math, materials, fluids, electrical, cs).');
}

export default defineConfig({
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    emptyOutDir: false,
    outDir: fileURLToPath(new URL('../../vendor/react-question/playgrounds', import.meta.url)),
    rollupOptions: externalReactRollup,
    lib: {
      entry: fileURLToPath(new URL(`src/playgrounds/domains/${domain}.tsx`, import.meta.url)),
      name: `MoraPlaygroundDomain_${domain}`,
      formats: ['iife'],
      fileName: () => `${domain}.min.js`
    }
  }
});
