import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // имя твоего репо ↓↓↓
  base: '/Hillel-HW-29.2.2/',
})