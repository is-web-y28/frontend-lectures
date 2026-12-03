import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import solid from 'vite-plugin-solid'

export default defineConfig({
  base: './',
  plugins: [vue(), svelte(), solid({ include: /\.solid\.tsx$/ })],
})
