import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/V.Back_Original_Aesthethic_Center/',
  plugins: [react(), tailwindcss()],
})
