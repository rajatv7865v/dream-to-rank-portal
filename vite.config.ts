import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // allow external access
    port: 5177,
    allowedHosts: ['admin.dreamtorank.com']
  }
})