import { createApp } from 'vue'
import KeysDemo from './KeysDemo.vue'

export function mount(root: HTMLElement) {
  createApp(KeysDemo).mount(root)
}
