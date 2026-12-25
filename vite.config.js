import { pages } from './src/content.js'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  build: { rolldownOptions: { input: Object.keys(pages).map(key => (key === 'home' ? 'index' : key) + '.html') } },
  plugins: [react()],
})
