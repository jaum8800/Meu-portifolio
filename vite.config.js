import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// O GitHub Pages serve a pasta docs, por isso o resultado sai nela.
export default defineConfig({
  base: '/Meu-portifolio/',
  plugins: [react()],
  build: {
    outDir: 'docs',
    chunkSizeWarningLimit: 700,
    rollupOptions: { input: ['index.html', 'curriculo.html'] }
  }
});
