import type { Registration } from './registrations'

export function initialRows(): Registration[] {
  return [
    { id: 'anna', name: 'Анна', count: 2 },
    { id: 'boris', name: 'Борис', count: 3 },
    { id: 'vera', name: 'Вера', count: 1 },
  ]
}
