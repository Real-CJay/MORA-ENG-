import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: [
        fileURLToPath(new URL('./index.html', import.meta.url)),
        fileURLToPath(new URL('./tsx-player.html', import.meta.url)),
        fileURLToPath(new URL('./account-you.html', import.meta.url)),
        fileURLToPath(new URL('./study-surfaces.html', import.meta.url)),
        fileURLToPath(new URL('./playgrounds-sandbox.html', import.meta.url)),
        fileURLToPath(new URL('./quiz-playground.html', import.meta.url)),
        fileURLToPath(new URL('./design-prototypes.html', import.meta.url))
      ]
    }
  },
  server: {
    fs: {
      allow: [
        fileURLToPath(new URL('.', import.meta.url)),
        fileURLToPath(new URL('../../assets', import.meta.url)),
        fileURLToPath(new URL('../../js/question_runtime.js', import.meta.url)),
        fileURLToPath(new URL('../../js/content_schema.js', import.meta.url)),
        fileURLToPath(new URL('../../vendor/inter', import.meta.url)),
        fileURLToPath(new URL('../../quiz_style.css', import.meta.url)),
        fileURLToPath(new URL('../../desktop_shell.css', import.meta.url)),
        fileURLToPath(new URL('../../desktop_ui.css', import.meta.url)),
        fileURLToPath(new URL('../../home_carousel.css', import.meta.url))
      ]
    }
  }
});
