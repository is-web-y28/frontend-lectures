const api = new URL('mock-api/', self.registration.scope)
const sessions = new Map()
const pageSize = 3

function createSession(empty) {
  return {
    readFailed: false,
    writeFailed: false,
    rows: empty ? [] : [
      { id: 'anna', name: 'Анна', count: 2 },
      { id: 'boris', name: 'Борис', count: 3 },
      { id: 'vera', name: 'Вера', count: 1 },
      { id: 'gleb', name: 'Глеб', count: 2 },
      { id: 'daria', name: 'Дарья', count: 5 },
      { id: 'ivan', name: 'Иван', count: 2 },
      { id: 'marina', name: 'Марина', count: 4 },
    ],
  }
}

self.addEventListener('install', event => event.waitUntil(self.skipWaiting()))
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url)
  if (url.origin === api.origin && url.pathname.startsWith(api.pathname)) {
    event.respondWith(handle(event.request, url))
  }
})

async function handle(request, url) {
  const parts = url.pathname.slice(api.pathname.length).split('/')
  if (parts[0] !== 'events' || parts[1] !== 'frontend-meetup' || parts[2] !== 'registrations') {
    return Response.json({ error: 'Событие не найдено' }, { status: 404 })
  }

  const query = url.searchParams
  const key = query.get('session')
  if (!sessions.has(key)) {
    if (sessions.size >= 100) sessions.delete(sessions.keys().next().value)
    sessions.set(key, createSession(query.get('dataset') === 'empty'))
  }
  const session = sessions.get(key)
  const id = parts[3]

  if (id) {
    const row = session.rows.find(row => row.id === id)
    if (!row) return Response.json({ error: 'Заявка не найдена' }, { status: 404 })
    if (request.method === 'GET') return Response.json(row)
    if (request.method !== 'PATCH') return Response.json({ error: 'Метод недоступен' }, { status: 405 })
    await delay(240)
    if (query.get('write') === 'fail' && !session.writeFailed) {
      session.writeFailed = true
      return Response.json({ error: 'Сбой записи' }, { status: 503 })
    }
    const draft = await request.json().catch(() => null)
    if (!draft || typeof draft.name !== 'string' || !draft.name.trim()
      || !Number.isInteger(draft.count) || draft.count < 1 || draft.count > 5) {
      return Response.json({ error: 'Неверная заявка' }, { status: 422 })
    }

    row.name = draft.name.trim()
    row.count = draft.count
    return Response.json(row)
  }

  if (request.method !== 'GET') return Response.json({ error: 'Метод недоступен' }, { status: 405 })
  const shouldFail = query.get('read') === 'fail' && !session.readFailed
  if (shouldFail) session.readFailed = true
  const q = query.get('q')?.toLocaleLowerCase('ru') ?? ''
  const minSeats = Number(query.get('minSeats')) === 2 ? 2 : 1
  const page = Math.max(1, Number(query.get('page')) || 1)
  await delay(q === 'ан' ? 3600 : 180)
  if (shouldFail) return Response.json({ error: 'Сбой чтения' }, { status: 503 })

  const matches = session.rows.filter(row => row.count >= minSeats && row.name.toLocaleLowerCase('ru').includes(q))
  return Response.json({
    items: matches.slice((page - 1) * pageSize, page * pageSize),
    total: matches.length,
    totalUnfiltered: session.rows.length,
  })
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}
