import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
  ],
  server: {
    proxy: {
      '/api/crypto': {
        target: 'https://api.coincap.io/v2',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/crypto/, ''),
      },
    },
  },
})
