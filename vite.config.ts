import { defineConfig } from 'vite';

// En GitHub Pages el sitio vive en /Omnifon/
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/Omnifon/' : '/',
}));
