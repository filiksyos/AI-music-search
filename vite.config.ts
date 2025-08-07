import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load environment variables based on the current mode
  const env = loadEnv(mode, process.cwd(), '')
  
  return {
    plugins: [react()],
    define: {
      // Make environment variables available to the app
      'process.env.NODE_ENV': JSON.stringify(mode),
    },
    // Expose environment variables with VITE_ prefix to the client
    envPrefix: 'VITE_',
  css: {
    modules: {
      localsConvention: 'camelCaseOnly',
      generateScopedName: '[name]__[local]___[hash:base64:5]'
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  },
    server: {
      port: 3000,
      open: true
    }
  }
})