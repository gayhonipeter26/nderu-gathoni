import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { fileURLToPath, URL } from 'node:url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],

  build: {
    // Target modern browsers only — smaller output
    target: 'es2020',

    // Warn if any chunk exceeds 500 KB
    chunkSizeWarningLimit: 500,

    // Don't inline small assets — serve them from /assets instead
    assetsInlineLimit: 4096,

    rollupOptions: {
      output: {
        // Manually split code into logical chunks so Vue, app-logic and
        // portal code are loaded independently
        manualChunks(id) {
          // Vendor: Vue runtime
          if (id.includes('node_modules/vue') || id.includes('node_modules/@vue')) {
            return 'vendor-vue';
          }
          // Everything else in node_modules goes to a shared vendor chunk
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },

        // Content-hash filenames for aggressive caching
        entryFileNames:  'js/[name].[hash].js',
        chunkFileNames:  'js/[name].[hash].js',
        assetFileNames:  'assets/[name].[hash][extname]',
      },
    },
  },

  // Resolve @ alias for cleaner imports in components
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
})
