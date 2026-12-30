import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const fromSrc = (path: string) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@app': fromSrc('_app'),
      '@features': fromSrc('features'),
      '@shared': fromSrc('shared'),
    },
  },
  // Fixed port: the plan is saved in the browser per address, so another port would look empty
  server: { port: 5180, strictPort: true },
  preview: { port: 5180, strictPort: true },
});
