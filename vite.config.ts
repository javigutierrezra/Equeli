import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['equeli-icon.jpg', 'equeli-logo-full.jpg'],
      manifest: {
        name: 'Equeli · Tu mundo ecuestre, conectado',
        short_name: 'Equeli',
        description: 'Plataforma de comunicación, agenda, clases, pagos y gestión para centros ecuestres, profesores y alumnos.',
        theme_color: '#650D1B',
        background_color: '#FAF8F4',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/app',
        lang: 'es-CL',
        icons: [
          {
            src: '/equeli-icon.jpg',
            sizes: '192x192',
            type: 'image/jpeg',
          },
          {
            src: '/equeli-icon.jpg',
            sizes: '512x512',
            type: 'image/jpeg',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
      },
    }),
  ],
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
  },
});
