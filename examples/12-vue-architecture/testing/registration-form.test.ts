// @vitest-environment happy-dom
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, expect, test } from 'vitest'
import RegistrationForm from '../src/features/registrations/ui/RegistrationForm.vue'
import { makeI18n } from '../src/i18n'

enableAutoUnmount(afterEach)

function mountForm() {
  return mount(RegistrationForm, {
    global: { plugins: [makeI18n()] },
  })
}

test('отправляет нормализованное имя и число мест', async () => {
  const wrapper = mountForm()
  const name = wrapper.get('input[autocomplete="name"]')
  const seats = wrapper.get('input[name="seats"]')

  await name.setValue('  Глеб  ')
  await seats.setValue('2')
  await wrapper.get('form').trigger('submit')

  expect(wrapper.emitted('submit')).toEqual([
    [{ name: 'Глеб', count: 2 }],
  ])
})

test('отклоняет имя из пробелов', async () => {
  const wrapper = mountForm()
  const name = wrapper.get('input[autocomplete="name"]')
  const seats = wrapper.get('input[name="seats"]')

  await name.setValue('   ')
  await seats.setValue('2')
  expect(wrapper.get('button').element.disabled).toBe(true)

  await wrapper.get('form').trigger('submit')
  expect(wrapper.emitted('submit')).toBeUndefined()
})
