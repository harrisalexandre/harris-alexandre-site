import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true'
    ? '/harris-alexandre-project/'
    : '/',
  plugins: [react()],
  // duas páginas: português na raiz e inglês em /en/
  build: { rollupOptions: { input: ['index.html', 'en/index.html'] } },
})