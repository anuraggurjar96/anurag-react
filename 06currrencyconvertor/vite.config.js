import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // 1. यहाँ यह नया इम्पोर्ट जोड़ें

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // 2. यहाँ प्लगइन को एक्टिव करें
  ],
})
