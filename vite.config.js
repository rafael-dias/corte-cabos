import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite' // <-- Adicione isso

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(), // <-- E isso
  ],
})