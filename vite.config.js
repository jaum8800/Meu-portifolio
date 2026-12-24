import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// O GitHub Pages serve a pasta docs, por isso o resultado sai nela.
export default defineConfig({
  base: '/Meu-portifolio/',
  plugins: [react()],
  build: {
    outDir: 'docs',
    assetsDir: 'arquivos',
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      input: ['index.html', 'curriculo.html'],
      // Nomes fixos: cada build substitui os arquivos anteriores
      output: {
        entryFileNames: 'arquivos/[name].js',
        chunkFileNames: 'arquivos/[name].js',
        assetFileNames: 'arquivos/[name][extname]'
      }
    }
  }
});
