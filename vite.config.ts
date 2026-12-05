import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages project site: https://tenguu0.github.io/fearless-board/
  base: '/fearless-board/',
})
