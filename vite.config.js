import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// "base" is the folder the site lives in on GitHub Pages:
// https://hannastiekolnikova.github.io/trust-kit/
export default defineConfig({
  plugins: [react()],
  base: '/trust-kit/',
})
