import type { Registration } from './registrations'

export type ListParams = { q: string; minSeats: 1 | 2; page: number }
export type RegistrationListResult = {
  items: Registration[]
  total: number
  totalUnfiltered: number
}

export const firstPage = 1
export const pageSize = 3
export const debounceDelay = 300

export function parseListParams(query: URLSearchParams): ListParams {
  const value = Number(query.get('page'))
  return {
    q: query.get('q')?.trim() ?? '',
    minSeats: query.get('minSeats') === '2' ? 2 : 1,
    page: Number.isSafeInteger(value) && value >= firstPage ? value : firstPage,
  }
}

export function toSearch(params: ListParams) {
  const query = new URLSearchParams()
  if (params.q) query.set('q', params.q)
  query.set('minSeats', String(params.minSeats))
  query.set('page', String(params.page))
  return '?' + query.toString()
}

export function getLastPage(total: number) {
  return Math.max(firstPage, Math.ceil(total / pageSize))
}

export function getEmptyMessage(totalUnfiltered: number) {
  return totalUnfiltered === 0 ? 'Пока нет заявок' : 'Нет совпадений'
}
