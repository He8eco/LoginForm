import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1', // или true, если нужно слушать все интерфейсы
    port: 5173,
    open: true,
    strictPort: true,
    hmr: {
      clientPort: 5173, // иногда спасает, если VPN/proxy портит WS
    },
  },
});
