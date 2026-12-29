import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    open: false,
    watch: {
      ignored: [
        '**/Faixa para site_files/**',
        '**/elementos site somave/**',
        '**/public/images/**',
        '**/*.crdownload',
        '**/*.tmp'
      ]
    }
  }
});
