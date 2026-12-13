import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // Inject scoped styles in dev so Vite never serves component markup as CSS
  plugins: [svelte({ emitCss: command === 'build' })],
}))
