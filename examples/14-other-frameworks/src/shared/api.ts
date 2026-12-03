import { toSearch } from './listParams'
import { isSeatCountValid } from './registrations'
import type { ListParams, RegistrationListResult } from './listParams'
import type { Draft, Registration } from './registrations'

export interface RegistrationsApi {
  getRegistrations(eventId: string, params: ListParams, signal?: AbortSignal): Promise<RegistrationListResult>
  getRegistration(eventId: string, registrationId: string, signal?: AbortSignal): Promise<Registration>
  saveRegistration(eventId: string, registrationId: string, draft: Draft): Promise<Registration>
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isRegistration(value: unknown): value is Registration {
  return isObject(value)
    && typeof value.id === 'string'
    && typeof value.name === 'string'
    && isSeatCountValid(value.count)
}

function isCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
}

function parseResult(value: unknown): RegistrationListResult {
  if (isObject(value) && Array.isArray(value.items) && value.items.every(isRegistration)
    && isCount(value.total) && isCount(value.totalUnfiltered)) {
    return { items: value.items, total: value.total, totalUnfiltered: value.totalUnfiltered }
  }
  throw new Error('В ответе API неожиданная структура')
}

const resource = (id: string) => 'events/' + encodeURIComponent(id) + '/registrations'

export function createRegistrationsApi(
  base: URL,
  send: (url: URL, init?: RequestInit) => Promise<Response> = fetch,
): RegistrationsApi {
  async function request(path: string, search: string, init?: RequestInit): Promise<unknown> {
    const response = await send(new URL(path + search, base), init)
    if (!response.ok) {
      throw new Error(response.status === 404 ? 'Заявка не найдена' : 'Сбой API (' + response.status + ')')
    }
    return response.json()
  }

  return {
    async getRegistrations(eventId, params, signal) {
      return parseResult(await request(resource(eventId), toSearch(params), { signal }))
    },
    async getRegistration(eventId, registrationId, signal) {
      const row = await request(resource(eventId) + '/' + encodeURIComponent(registrationId), '', { signal })
      if (!isRegistration(row)) throw new Error('Не удалось прочитать заявку')
      return row
    },
    async saveRegistration(eventId, registrationId, draft) {
      const row = await request(resource(eventId) + '/' + encodeURIComponent(registrationId), '', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      })
      if (!isRegistration(row)) throw new Error('Не удалось прочитать сохранённую заявку')
      return row
    },
  }
}
