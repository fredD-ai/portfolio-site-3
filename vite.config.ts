import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  server: { port: 3000, host: '0.0.0.0' },
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, '.') } },
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('vite/preload-helper') || id.includes('vite/modulepreload-polyfill')) return 'react';
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react';
          if (/[\\/]node_modules[\\/](three|@react-three|meshline|@dimforge)[\\/]/.test(id)) return 'badge';
          if (/[\\/]node_modules[\\/](gsap|lenis|ogl)[\\/]/.test(id)) return 'motion';
        },
      },
    },
  },
});
