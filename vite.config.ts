import fs from 'fs';
import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';

/**
 * GitHub Pages serves only files that exist, so opening /programs/acca-e5
 * directly (or reloading it) would return 404. After the build, copy
 * index.html to every app route, plus a 404.html fallback for anything else.
 * Course ids are read from src/data/content.ts.
 */
function staticRoutes(): Plugin {
  let outDir = 'dist';
  return {
    name: 'static-routes',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const html = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      const content = fs.readFileSync(path.resolve(import.meta.dirname, 'src/data/content.ts'), 'utf8');
      const ids = [...content.matchAll(/^ {4}id: "([^"]+)",$/gm)].map((m) => m[1]);
      const routes = ['programs', ...ids.map((id) => `programs/${id}`)];
      for (const route of routes) {
        fs.mkdirSync(path.join(outDir, route), { recursive: true });
        fs.writeFileSync(path.join(outDir, route, 'index.html'), html);
      }
      fs.writeFileSync(path.join(outDir, '404.html'), html);
    },
  };
}

export default defineConfig({
  // "/" for a <username>.github.io repository or a custom domain.
  // For a project page (<username>.github.io/<repo>/) build with BASE_PATH=/<repo>/
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss(), staticRoutes()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
    dedupe: ['react', 'react-dom'],
  },
  server: {
    port: 5173,
  },
});
