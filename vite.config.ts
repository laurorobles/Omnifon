import { defineConfig } from 'vite';

// En GitHub Pages el sitio vive en /Omnifon/ (index.html = Landing moderna, app.html = Omnifón Virtual interactivo)
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/Omnifon/' : '/',
  build: {
    rollupOptions: {
      input: {
        main: new URL('./index.html', import.meta.url).pathname,
        app: new URL('./app.html', import.meta.url).pathname,
      },
    },
  },
}));
