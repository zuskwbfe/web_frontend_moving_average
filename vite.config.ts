import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import fs from 'node:fs'

export default defineConfig(({ mode }) => {
  const base = mode === 'pages' ? '/web_frontend_moving_average/' : '/'
  const hasCerts = fs.existsSync('certs/cert.pem') && fs.existsSync('certs/key.pem')
  return {
    base,
    plugins: [
      react(),
      (mode === 'tauri' ? [] : [VitePWA({
        registerType: 'autoUpdate',
        manifest: {
          name: 'AM Forecast',
          short_name: 'AM Forecast',
          description: 'Прогноз выручки методом скользящего среднего',
          lang: 'ru',
          start_url: base,
          scope: base,
          display: 'standalone',
          background_color: '#ffffff',
          theme_color: '#1f6feb',
          icons: [
            { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
            { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          ],
        },
        workbox: {
          // в предкэш: код и маленькие картинки интерфейса
          globPatterns: [
            '**/*.{js,css,html,svg}',
            'icon-*.png',
            'img/{like,unlike,next}.png',
          ],
          navigateFallbackDenylist: [/^\/api/, /^\/s3/],
          // большие картинки кэшируются при первом показе
          runtimeCaching: [
            {
              urlPattern: ({ url }) => /\/img\/.*\.(png|jpg)$/.test(url.pathname),
              handler: 'CacheFirst',
              options: {
                cacheName: 'period-images',
                expiration: { maxEntries: 30 },
              },
            },
          ],
        },
         devOptions: { enabled: true },
      })]),
    ],
    server: {
      host: true,
      port: 3000,
      https: hasCerts
        ? { key: fs.readFileSync('certs/key.pem'), cert: fs.readFileSync('certs/cert.pem') }
        : undefined,
      proxy: {
        '/api': {
          target: 'http://localhost:8000',
          changeOrigin: true,
        },
        '/s3': {
          target: 'http://localhost:9000',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/s3/, ''),
        },
      },
    },
  }
})
