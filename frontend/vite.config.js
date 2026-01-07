import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  
  // Path aliases for clean imports
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@/components': resolve(__dirname, 'src/components'),
      '@/views': resolve(__dirname, 'src/views'),
      '@/store': resolve(__dirname, 'src/store'),
      '@/services': resolve(__dirname, 'src/services'),
      '@/models': resolve(__dirname, 'src/models'),
      '@/utils': resolve(__dirname, 'src/utils'),
      '@/styles': resolve(__dirname, 'src/styles')
    }
  },
  
  // Development server configuration
  server: {
    port: 3002,
    host: true, // Allow external connections
    strictPort: true, // Exit if port is already in use
    proxy: {
      // Proxy API requests to backend
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        secure: false
      },
      // Proxy WebSocket connections
      '/socket.io': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        ws: true
      }
    }
  },
  
  // Build configuration
  build: {
    outDir: 'dist',
    sourcemap: true,
    
    // Optimize bundle splitting
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunk for large dependencies
          vendor: ['vue', 'vuex', 'vue-router', 'axios'],
          
          // OpenLayers in separate chunk due to size
          openlayers: ['ol'],
          
          // UI components chunk
          ui: ['@headlessui/vue', '@heroicons/vue', 'lucide-vue-next']
        }
      }
    },
    
    // Optimize for production
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    }
  },
  
  // Optimize dependencies
  optimizeDeps: {
    include: [
      'vue',
      'vuex', 
      'vue-router',
      'axios',
      'ol',
      'ol/Map',
      'ol/View',
      'ol/layer/Tile',
      'ol/layer/Vector',
      'ol/source/OSM',
      'ol/source/Vector',
      'ol/Feature',
      'ol/geom/Point',
      'ol/geom/Polygon',
      'ol/style/Style',
      'ol/style/Fill',
      'ol/style/Stroke',
      'ol/style/Circle',
      'ol/interaction/Select',
      'ol/interaction/Modify'
    ]
  },
  
  // CSS configuration is handled by postcss.config.js
})
