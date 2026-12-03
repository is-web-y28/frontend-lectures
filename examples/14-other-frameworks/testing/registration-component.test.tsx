import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { flushPromises, mount } from '@vue/test-utils'
import { MemoryRouter, Route, Routes } from 'react-router'
import { afterEach, expect, test } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import { RegistrationDetailPage } from '../src/apps/react/pages/RegistrationDetailPage'
import VueDetail from '../src/apps/vue/pages/RegistrationDetailPage.vue'
import { detailsRoute, listingPath } from '../src/shared/routes'
import type { RegistrationsApi } from '../src/shared/api'

const path = listingPath + '/boris'

function apiWithFailedSave(): RegistrationsApi {
  return {
    async getRegistration() {
      return { id: 'boris', name: 'Борис', count: 3 }
    },
    async getRegistrations() {
      throw new Error('В тесте деталей не запрашиваем список')
    },
    async saveRegistration() {
      throw new Error('Сбой API (503)')
    },
  }
}

afterEach(() => cleanup())

test('Vue сохраняет число мест в поле после ошибки', async () => {
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: detailsRoute, component: VueDetail }] })
  await router.push(path)
  const wrapper = mount(VueDetail, { props: { api: apiWithFailedSave() }, global: { plugins: [router] } })

  try {
    await flushPromises()
    const field = wrapper.get<HTMLInputElement>('input[type=number]')
    await field.setValue('4')
    await wrapper.get('form').trigger('submit')
    await flushPromises()

    expect(wrapper.get('[role=alert]').text()).toBe('Сбой API (503)')
    expect(field.element.value).toBe('4')
  } finally {
    wrapper.unmount()
  }
})

test('React сохраняет число мест в поле после ошибки', async () => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes><Route path={detailsRoute} element={<RegistrationDetailPage api={apiWithFailedSave()} />} /></Routes>
    </MemoryRouter>,
  )

  const field = await screen.findByRole<HTMLInputElement>('spinbutton', { name: 'Число мест' })
  fireEvent.change(field, { target: { value: '4' } })
  fireEvent.click(screen.getByRole('button', { name: 'Сохранить' }))

  expect((await screen.findByRole('alert')).textContent).toBe('Сбой API (503)')
  expect(field.value).toBe('4')
})
