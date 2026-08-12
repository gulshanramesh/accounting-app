import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the app from /accounting-app/; dev stays at /
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/accounting-app/' : '/',
  plugins: [react()]
}));
