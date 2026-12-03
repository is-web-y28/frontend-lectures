import type { ReactNode } from 'react'
import { firstPage } from '../../../shared/listParams'

export function Pagination({ page, lastPage, onPageChange, children }: {
  page: number
  lastPage: number
  onPageChange: (page: number) => void
  children?: ReactNode
}) {
  return (
    <div className="toolbar">
      <button type="button" disabled={page === firstPage} onClick={() => onPageChange(page - 1)}>Назад по списку</button>
      <button type="button" disabled={page >= lastPage} onClick={() => onPageChange(page + 1)}>Дальше по списку</button>
      {children}
    </div>
  )
}
