import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `vite build --mode single` gộp cả ứng dụng vào một file HTML để xem thử nhanh.
export default defineConfig(({ mode }) => ({
  base: './',
  build:
    mode === 'single'
      ? { outDir: 'dist-single', copyPublicDir: false, chunkSizeWarningLimit: 3000 }
      : { chunkSizeWarningLimit: 600 },
  plugins: [
    react(),
    tailwindcss(),
    mode === 'single'
      ? viteSingleFile()
      : VitePWA({
          registerType: 'autoUpdate',
          includeAssets: ['icons/*.png', 'icons/icon.svg'],
          workbox: {
            globPatterns: ['**/*.{js,css,html,woff2,svg,png}'],
            navigateFallback: 'index.html',
            runtimeCaching: [
              {
                urlPattern: ({ url }) => /\/videos\/.*\.jpg$/.test(url.pathname),
                handler: 'CacheFirst',
                options: { cacheName: 'video-posters', expiration: { maxEntries: 100 } },
              },
              {
                urlPattern: /^https:\/\/i\.ytimg\.com\/.*/,
                handler: 'CacheFirst',
                options: {
                  cacheName: 'youtube-thumbnails',
                  expiration: { maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 30 },
                  cacheableResponse: { statuses: [0, 200] },
                },
              },
            ],
          },
          manifest: {
            name: 'FitPlan VN',
            short_name: 'FitPlan VN',
            description: 'Lịch tập gym, thực đơn Việt và theo dõi tiến độ theo thể trạng của bạn.',
            lang: 'vi',
            start_url: './',
            scope: './',
            display: 'standalone',
            orientation: 'portrait',
            background_color: '#14202a',
            theme_color: '#14202a',
            icons: [
              { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
              { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
              { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
            ],
          },
        }),
  ],
}))
