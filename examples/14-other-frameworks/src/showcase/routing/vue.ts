import { createApp } from 'vue'
import App from '../../apps/vue/App.vue'
import { createMeetupRouter } from '../../apps/vue/router'
import { listingRoute } from '../../shared/routes'
import RoutePreview from './RoutePreview.vue'

export function mount(root: HTMLElement) {
  const router = createMeetupRouter([{ path: listingRoute, component: RoutePreview }])
  createApp(App).use(router).mount(root)
}
