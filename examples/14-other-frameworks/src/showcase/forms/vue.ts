import { createApp } from 'vue'
import LocalRegistrations from './LocalRegistrations.vue'
import type { LocalMode } from './mode'

export function mount(root: HTMLElement, mode: LocalMode) {
  createApp(LocalRegistrations, { mode }).mount(root)
}
