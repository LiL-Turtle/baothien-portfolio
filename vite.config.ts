import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// `base: './'` keeps asset URLs relative so the built site works both from a
// static host root and from a project subpath (e.g. GitHub Pages).
export default defineConfig({
  plugins: [react()],
  base: './',
})
