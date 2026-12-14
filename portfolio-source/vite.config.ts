import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// base './' so the built site works from the root of the GitHub Pages repo
export default defineConfig({ plugins: [react()], base: './', build: { outDir: 'dist', assetsDir: 'assets', sourcemap: false } });
