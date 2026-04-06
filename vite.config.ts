import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path";

export default defineConfig({
  base: '/indiastatpublications/',
  plugins: [react()],
  resolve: {
    alias: {
      "@images": path.resolve(__dirname, "src/assets/images"),
    },
  },
  server: {
    proxy: {
      '/upload': {        
        target: "https://ebook.cloudpulsetech.in",
        //target: "https://localhost:7087",
        changeOrigin: true,
      },
    },
  },
})
