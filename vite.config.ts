import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  build: {
    // Enable file hashing for cache busting
    rollupOptions: {
      output: {
        // Ensure all assets get hashed filenames
        assetFileNames: 'assets/[name].[hash].[ext]',
        chunkFileNames: 'assets/[name].[hash].js',
        entryFileNames: 'assets/[name].[hash].js',
      },
    },
    // Generate source maps for production debugging
    sourcemap: true,
  },
  // Define environment variables
  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version || '1.0.0'),
    'process.env': {},
  },
  // Configure dev server
  server: {
    port: 3000,
    open: true,
  },
  // Preview server configuration
  preview: {
    port: 4173,
    open: true,
  },
})
