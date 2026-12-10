import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { offerPaths } from './src/data/offersData.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'preview-prerendered-offers',
      configurePreviewServer(server) {
        const routes = new Set(['/offers', '/en/offers', ...Object.values(offerPaths).flatMap(paths => Object.values(paths))]);
        server.middlewares.use((req, res, next) => {
          const url = new URL(req.url, 'http://localhost');
          const pathname = url.pathname.replace(/\/+$/, '');
          if (routes.has(pathname)) req.url = `${pathname}/index.html${url.search}`;
          next();
        });
      },
    },
  ],
})
