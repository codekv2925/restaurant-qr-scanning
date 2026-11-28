import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),

    VitePWA({
      registerType: 'autoUpdate',

      includeAssets: [
        'favicon.ico',
        'apple-touch-icon.jpg',
      ],

      manifest: {
        name: 'Restaurant Management System',
        short_name: 'Restaurant',
        description: 'Restaurant Management Application',

        theme_color: '#0a3053',
        background_color: '#ffffff',

        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',

        icons: [
          {
            src: '/icons/icon-192.jpg',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icons/icon-512.jpg',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/icons/icon-512.jpg',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
    }),
  ],
})