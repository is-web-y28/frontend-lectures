import { initialRows } from '../../shared/fixtures'
import { pageSize } from '../../shared/listParams'
import type { RegistrationListResult } from '../../shared/listParams'

const rows = [
  ...initialRows(),
  { id: 'gleb', name: 'Глеб', count: 2 },
  { id: 'daria', name: 'Дарья', count: 5 },
  { id: 'ivan', name: 'Иван', count: 2 },
  { id: 'marina', name: 'Марина', count: 4 },
]

export function getPreviewPage(minSeats: number, page: number): RegistrationListResult {
  const matchingRows = rows.filter(row => row.count >= minSeats)
  return {
    items: matchingRows.slice((page - 1) * pageSize, page * pageSize),
    total: matchingRows.length,
    totalUnfiltered: rows.length,
  }
}
