import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // <-- Check karein yahan 'plugin-react' hona chahiye
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
