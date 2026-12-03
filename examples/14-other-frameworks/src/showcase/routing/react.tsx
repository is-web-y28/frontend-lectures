import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { useNavigate, useParams, useSearchParams } from 'react-router'
import { App } from '../../apps/react/App'
import { Pagination } from '../../apps/react/components/Pagination'
import { firstPage, getEmptyMessage, getLastPage, parseListParams, toSearch } from '../../shared/listParams'
import { defaultSearch, eventId, listingPath, pathForEvent } from '../../shared/routes'
import type { ListParams } from '../../shared/listParams'
import { getPreviewPage } from './fixture'

function RoutePreview() {
  const navigate = useNavigate()
  const { eventId: activeEvent = eventId } = useParams()
  const path = pathForEvent(activeEvent)
  const [query] = useSearchParams()
  const params = parseListParams(query)
  const [local, setLocal] = useState(false)
  const [localFilter, setLocalFilter] = useState(false)
  const filter = local ? localFilter : params.minSeats === 2
  const result = getPreviewPage(filter ? 2 : 1, params.page)
  const lastPage = getLastPage(result.total)
  const heading = useRef<HTMLHeadingElement>(null)

  function update(next: ListParams) {
    void navigate(path + toSearch(next))
  }

  useEffect(() => { heading.current?.focus() }, [])

  return (
    <section className="card" aria-labelledby="list-title">
      <h2 id="list-title" ref={heading} tabIndex={-1}>Выдача по адресу</h2>
      <div className="toolbar">
        <label><input type="checkbox" checked={filter} onChange={event => {
          const checked = event.target.checked
          if (local) setLocalFilter(checked)
          else update({ ...params, minSeats: checked ? 2 : 1, page: firstPage })
        }} /> От двух мест</label>
        <label><input type="checkbox" checked={local} onChange={event => setLocal(event.target.checked)} /> Локальный фильтр</label>
        <span>Страница {params.page}</span>
      </div>
      {result.items.length ? <ul className="rows" aria-label="Заявки">
        {result.items.map(row => <li key={row.id}><span>{row.name}</span> · {row.count}</li>)}
      </ul> : result.total > 0 ? <div>
        <p>Такой страницы нет. Найдено заявок: {result.total}</p>
        <button type="button" onClick={() => update({ ...params, page: lastPage })}>На последнюю страницу</button>
      </div> : <p>{getEmptyMessage(result.totalUnfiltered)}</p>}
      <Pagination page={params.page} lastPage={lastPage} onPageChange={page => update({ ...params, page })}>
        <a href={'#' + listingPath + defaultSearch} target="_blank" rel="noopener">Открыть страницу 2 в новой вкладке</a>
      </Pagination>
    </section>
  )
}

export function mount(root: HTMLElement) {
  createRoot(root).render(<App listing={<RoutePreview />} />)
}
