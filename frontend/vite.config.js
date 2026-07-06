import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // This forces Vite to bundle just one copy of React and React-DOM
    dedupe: ['react', 'react-dom', 'react-router-dom'],
  },
  theme: {
    extend: {
      colors: {
        "topbar": "#ffd54f",
      },
    },
  }
})
