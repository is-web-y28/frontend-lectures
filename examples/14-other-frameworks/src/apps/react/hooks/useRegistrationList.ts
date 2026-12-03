import { useEffect, useState } from 'react'
import { parseListParams } from '../../../shared/listParams'
import type { RegistrationsApi } from '../../../shared/api'
import type { RegistrationListResult } from '../../../shared/listParams'

export function useRegistrationList(api: RegistrationsApi, eventId: string, search: string, cancelPrevious: boolean) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<RegistrationListResult>()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const requested = parseListParams(new URLSearchParams(search))
    setLoading(true)
    setError('')
    setStatus('Запрашиваем: ' + (requested.q || 'все'))

    async function load() {
      try {
        const value = await api.getRegistrations(eventId, requested, controller.signal)
        if (controller.signal.aborted) return
        setResult(value)
        setStatus('Показана выдача: ' + (requested.q || 'все'))
      } catch (reason) {
        if (!controller.signal.aborted) setError(reason instanceof Error ? reason.message : 'Ошибка чтения')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void load()
    return () => {
      if (cancelPrevious) controller.abort()
    }
  }, [api, eventId, search, attempt, cancelPrevious])

  function retry() {
    setAttempt(value => value + 1)
  }

  return { result, error, loading, status, retry }
}
