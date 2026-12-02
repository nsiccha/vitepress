import vue from '@vitejs/plugin-vue'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

const dir = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [vue()],
  resolve: {
    // Git dependency store paths can contain a literal # before the commit.
    // Keep package symlinks so vite-node does not treat it as a URL fragment.
    preserveSymlinks: true,
    alias: [
      { find: '@siteData', replacement: resolve(dir, './shims.ts') },
      { find: 'client', replacement: resolve(dir, '../../src/client') },
      { find: 'node', replacement: resolve(dir, '../../src/node') },
      {
        find: /^vitepress$/,
        replacement: resolve(dir, '../../src/client/index.js')
      },
      {
        find: /^vitepress\/theme$/,
        replacement: resolve(dir, '../../src/client/theme-default/index.js')
      }
    ]
  },
  test: {
    globals: true
  }
})
