import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// VITE_BASE is only set when the site is hosted in a sub-folder (GitHub Pages). Everywhere else it is '/'.
export default defineConfig({
  base: import.meta.env.VITE_BASE || '/V.Back_Original_Aesthethic_Center/',
  plugins: [react(), tailwindcss()],
})
