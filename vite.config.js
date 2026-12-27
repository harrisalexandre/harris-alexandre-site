import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true'
    ? '/harris-alexandre-project/'
    : '/',
  plugins: [react()],
  // uma página por idioma: português na raiz e os outros em /en/, /es/, /fr/ e /ru/
  build: { rollupOptions: { input: ['index.html', 'en/index.html', 'es/index.html', 'fr/index.html', 'ru/index.html'] } },
})