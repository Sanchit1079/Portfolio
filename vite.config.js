import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// NOTE: `base` matters for GitHub Pages (set to '/<repo-name>/').
// For Vercel/Netlify keep it as '/'. We'll finalize at deploy time.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1600,
  },
})
