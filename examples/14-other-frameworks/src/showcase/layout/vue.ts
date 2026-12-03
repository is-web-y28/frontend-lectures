import { createApp } from 'vue'
import LayoutDemo from './LayoutDemo.vue'

export function mount(root: HTMLElement) {
  createApp(LayoutDemo).mount(root)
}
