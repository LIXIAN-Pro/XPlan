import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/xplan/',
  server: {
    proxy: {
      '/xplan-api': 'http://localhost:3001',
    },
  },
})
