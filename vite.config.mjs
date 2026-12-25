import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  envPrefix: ['VITE_', 'SHOW_ALL_GAMES'],
  plugins: [react({ include: /\.[jt]sx?$/ })],
  server: {
    port: 5173,
    strictPort: true,
  },
  build: {
    outDir: 'build',
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
  },
});
