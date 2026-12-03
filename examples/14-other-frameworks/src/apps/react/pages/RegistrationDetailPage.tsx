import { useEffect, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { parseListParams, toSearch } from '../../../shared/listParams'
import { eventId, pathForEvent, venue } from '../../../shared/routes'
import type { RegistrationsApi } from '../../../shared/api'
import type { Draft, Registration } from '../../../shared/registrations'
import { RegistrationForm } from '../components/RegistrationForm'

export function RegistrationDetailPage({ api }: { api: RegistrationsApi }) {
  const { eventId: activeEvent = eventId, registrationId = '' } = useParams()
  const [search] = useSearchParams()
  const [row, setRow] = useState<Registration>()
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const controller = new AbortController()
    setRow(undefined)
    setError('')
    setMessage('')
    heading.current?.focus()
    void api.getRegistration(activeEvent, registrationId, controller.signal).then(value => {
      if (!controller.signal.aborted) setRow(value)
    }).catch(reason => {
      if (!controller.signal.aborted) setError(reason instanceof Error ? reason.message : 'Ошибка чтения')
    })
    return () => controller.abort()
  }, [api, activeEvent, registrationId])

  async function save(draft: Draft) {
    setPending(true)
    setError('')
    setMessage('')
    try {
      setRow(await api.saveRegistration(activeEvent, registrationId, draft))
      setMessage('Заявка сохранена')
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Ошибка сохранения')
    } finally {
      setPending(false)
    }
  }

  return (
    <section className="card">
      <h2 ref={heading} tabIndex={-1}>Детали заявки{row && ' · ' + row.name}</h2>
      {row && <>
        <p>Сохранено мест: {row.count}</p>
        <RegistrationForm key={row.id} eventName={venue} initial={row} pending={pending} onSubmitDraft={save} />
      </>}
      {!row && !error && <p role="status">Загрузка заявки…</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {message && <p role="status">{message}</p>}
      <Link to={pathForEvent(activeEvent) + toSearch(parseListParams(search))}>К заявкам</Link>
    </section>
  )
}
