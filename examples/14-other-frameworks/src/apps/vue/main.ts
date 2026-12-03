import { createApp } from 'vue'
import type { RegistrationsApi } from '../../shared/api'
import App from './App.vue'
import { createRegistrationsRouter } from './router'

export function mount(root: HTMLElement, api: RegistrationsApi, cancelPrevious = true) {
  const router = createRegistrationsRouter(api, cancelPrevious)
  createApp(App).use(router).mount(root)
}
