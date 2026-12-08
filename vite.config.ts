import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { portfolioJsonLd } from './scripts/portfolioJsonLd'

export default defineConfig({
  plugins: [react(), tailwindcss(), portfolioJsonLd()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
