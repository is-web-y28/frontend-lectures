import { createRoot } from 'react-dom/client'
import type { RegistrationsApi } from '../../shared/api'
import { App } from './App'
import { RegistrationDetailPage } from './pages/RegistrationDetailPage'
import { RegistrationsPage } from './pages/RegistrationsPage'

export function mount(root: HTMLElement, api: RegistrationsApi, cancelPrevious = true) {
  createRoot(root).render(
    <App
      listing={<RegistrationsPage api={api} cancelPrevious={cancelPrevious} />}
      details={<RegistrationDetailPage api={api} />}
    />,
  )
}
