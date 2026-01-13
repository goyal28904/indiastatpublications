import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  base: '/indiastatpublications/',
  plugins: [react()],
   resolve: {
    alias: {
      // "@": path.resolve(__dirname, "./src"),
      "@images": path.resolve(__dirname, "src/assets/images"),
      // "@components": path.resolve(__dirname, "src/components"),
    },
  },
})