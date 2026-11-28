import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        // Libraries in their own long-cached files, so site updates don't re-download them.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[/\\](react|react-dom|scheduler)[/\\]/, priority: 30 },
            { name: 'router', test: /node_modules[/\\](react-router|cookie|set-cookie-parser)[/\\]/, priority: 20 },
            { name: 'motion', test: /node_modules[/\\](gsap|lenis)[/\\]/, priority: 20 },
            { name: 'artists-data', test: /src[/\\]data[/\\]/, priority: 10 },
          ],
        },
      },
    },
  },
})
