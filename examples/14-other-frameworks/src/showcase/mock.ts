import { createRegistrationsApi } from '../shared/api'

async function registerMock() {
  if (!('serviceWorker' in navigator)) throw new Error('Для HTTP-примера откройте localhost или HTTPS')
  const worker = navigator.serviceWorker
  await worker.register('./mock-worker.js')
  await worker.ready
  if (worker.controller) return

  await new Promise<void>((resolve, reject) => {
    const timeout = window.setTimeout(() => {
      worker.removeEventListener('controllerchange', connected)
      reject(new Error('Мок не подключился. Обновите страницу.'))
    }, 5000)
    function connected() {
      if (!worker.controller) return
      window.clearTimeout(timeout)
      worker.removeEventListener('controllerchange', connected)
      resolve()
    }
    worker.addEventListener('controllerchange', connected)
    connected()
  })
}

export async function connectMock(options: URLSearchParams) {
  await registerMock()
  const scenario = new URLSearchParams({ session: crypto.randomUUID() })
  if (options.get('read') === 'fail') scenario.set('read', 'fail')
  if (options.get('write') === 'fail') scenario.set('write', 'fail')
  if (options.get('dataset') === 'empty') scenario.set('dataset', 'empty')

  return createRegistrationsApi(new URL('./mock-api/', location.href), (url, init) => {
    scenario.forEach((value, key) => url.searchParams.set(key, value))
    return fetch(url, init)
  })
}
