import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  appType: 'mpa',
  plugins: [react()],
  define: {
    'import.meta.env.VITE_COPYRIGHT_YEAR': JSON.stringify(
      new Date().getFullYear(),
    ),
  },
})
