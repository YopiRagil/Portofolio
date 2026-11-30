import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base keeps asset paths working on GitHub Pages
// regardless of the repository name (single-page site, no router).
export default defineConfig({
  base: './',
  plugins: [react()],
})
