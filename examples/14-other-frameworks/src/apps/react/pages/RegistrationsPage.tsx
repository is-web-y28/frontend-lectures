import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'
import { debounceDelay, firstPage, getEmptyMessage, getLastPage, parseListParams, toSearch } from '../../../shared/listParams'
import { eventId, pathForEvent } from '../../../shared/routes'
import type { RegistrationsApi } from '../../../shared/api'
import type { ListParams } from '../../../shared/listParams'
import { Pagination } from '../components/Pagination'
import { useRegistrationList } from '../hooks/useRegistrationList'

export function RegistrationsPage({ api, cancelPrevious = true }: {
  api: RegistrationsApi
  cancelPrevious?: boolean
}) {
  const navigate = useNavigate()
  const { eventId: activeEvent = eventId } = useParams()
  const path = pathForEvent(activeEvent)
  const [query] = useSearchParams()
  const search = query.toString()
  const params = parseListParams(query)
  const { result, error, loading, status, retry } = useRegistrationList(api, activeEvent, search, cancelPrevious)
  const total = result?.total ?? 0
  const lastPage = getLastPage(total)

  const [draft, setDraft] = useState(params.q)
  const timer = useRef<number | undefined>(undefined)
  const heading = useRef<HTMLHeadingElement>(null)

  function update(next: ListParams) {
    void navigate(path + toSearch(next))
  }

  function changeDraft(input: string) {
    setDraft(input)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      const q = input.trim()
      if (params.q !== q) update({ ...params, q, page: firstPage })
    }, debounceDelay)
  }

  useEffect(() => {
    setDraft(parseListParams(new URLSearchParams(search)).q)
    return () => window.clearTimeout(timer.current)
  }, [search])

  useEffect(() => { heading.current?.focus() }, [])

  return (
    <section className="card" aria-labelledby="list-title">
      <h2 id="list-title" ref={heading} tabIndex={-1}>Заявки из API</h2>
      <div className="toolbar">
        <label className="field field-name">Поиск по имени
          <input value={draft} type="search" onChange={event => changeDraft(event.target.value)} />
        </label>
        <label><input type="checkbox" checked={params.minSeats === 2} onChange={event => {
          update({ ...params, minSeats: event.target.checked ? 2 : 1, page: firstPage })
        }} /> От двух мест</label>
        <span>Страница {params.page}</span>
      </div>
      {loading ? <div>
        <p role="status">Загрузка заявок…</p>
        <div className="skeleton" aria-hidden="true" />
      </div>
        : error ? <div>
          <p className="error" role="alert">{error}</p>
          <button type="button" onClick={retry}>Повторить</button>
        </div>
        : result?.items.length ? <ul className="rows" aria-label="Заявки">
          {result.items.map(row => <li key={row.id}>
            <Link to={path + '/' + row.id + toSearch(params)}
              aria-label={'Открыть заявку: ' + row.name}>{row.name}</Link>
            {' · '}{row.count}
          </li>)}
        </ul>
        : total > 0 ? <div>
          <p>Такой страницы нет. Найдено заявок: {total}</p>
          <button type="button" onClick={() => update({ ...params, page: lastPage })}>На последнюю страницу</button>
        </div>
        : <p>{getEmptyMessage(result?.totalUnfiltered ?? 0)}</p>}
      <Pagination page={params.page} lastPage={lastPage} onPageChange={page => update({ ...params, page })} />
      <p className="status" role="status">{status}</p>
    </section>
  )
}
