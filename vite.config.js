import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    proxy: {
      '/health-api': {
        target: 'https://statistika.tai.ee',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/health-api/, ''),
      },
      '/charging-api': {
        target: 'https://charging-roaming-data.tesla.com',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/charging-api/, ''),
        headers: {
          Accept: 'application/json',
          'User-Agent': 'Mozilla/5.0',
        },
      },
      '/api': {
        target: 'https://andmed.eesti.ee',
        changeOrigin: true,
        headers: {
          Accept: 'application/json',
          'User-Agent': 'Mozilla/5.0',
        },
      },
    },
  },
});
