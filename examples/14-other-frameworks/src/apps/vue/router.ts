import { h } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { detailsRoute, listingRoute } from '../../shared/routes'
import type { RegistrationsApi } from '../../shared/api'
import RegistrationDetailPage from './pages/RegistrationDetailPage.vue'
import RegistrationsPage from './pages/RegistrationsPage.vue'

export function createMeetupRouter(routes: RouteRecordRaw[]) {
  return createRouter({
    history: createWebHashHistory(),
    routes: [
      { path: '/', component: { render: () => h('p', 'Расписание Frontend Meetup') } },
      ...routes,
    ],
  })
}

export function createRegistrationsRouter(api: RegistrationsApi, cancelPrevious: boolean) {
  return createMeetupRouter([
    { path: listingRoute, component: RegistrationsPage, props: { api, cancelPrevious } },
    { path: detailsRoute, component: RegistrationDetailPage, props: { api } },
  ])
}
