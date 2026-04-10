import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    proxy: {
      // /api ile başlayan tüm istekleri yerel API sunucusuna (3001) yönlendir
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        secure: false,
      }
    }
  }
});
