import { ref, watch } from 'vue'
import type { Ref } from 'vue'
import { parseListParams } from '../../../shared/listParams'
import type { RegistrationsApi } from '../../../shared/api'
import type { RegistrationListResult } from '../../../shared/listParams'

export function useRegistrationList(
  api: RegistrationsApi,
  activeEvent: Readonly<Ref<string>>,
  search: Readonly<Ref<string>>,
  cancelPrevious: boolean,
) {
  const attempt = ref(0)
  const result = ref<RegistrationListResult>()
  const error = ref('')
  const loading = ref(false)
  const status = ref('')

  watch([activeEvent, search, attempt], async ([eventId, query], _previous, onCleanup) => {
    const controller = new AbortController()
    onCleanup(() => {
      if (cancelPrevious) controller.abort()
    })
    const requested = parseListParams(new URLSearchParams(query))
    loading.value = true
    error.value = ''
    status.value = 'Запрашиваем: ' + (requested.q || 'все')

    try {
      const value = await api.getRegistrations(eventId, requested, controller.signal)
      if (controller.signal.aborted) return
      result.value = value
      status.value = 'Показана выдача: ' + (requested.q || 'все')
    } catch (reason) {
      if (!controller.signal.aborted) error.value = reason instanceof Error ? reason.message : 'Ошибка чтения'
    } finally {
      if (!controller.signal.aborted) loading.value = false
    }
  }, { immediate: true })

  function retry() {
    attempt.value++
  }

  return { result, error, loading, status, retry }
}
