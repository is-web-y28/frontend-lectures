import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { RegistrationForm } from '../../apps/react/components/RegistrationForm'
import { initialRows } from '../../shared/fixtures'
import { venue } from '../../shared/routes'
import type { Draft } from '../../shared/registrations'
import type { LocalMode } from './mode'

function LocalRegistrations({ mode }: { mode: LocalMode }) {
  const [rows, setRows] = useState(initialRows)
  const [added, setAdded] = useState('')
  const [screen, setScreen] = useState<'event' | 'schedule'>('event')

  function add(draft: Draft) {
    const row = { ...draft, id: crypto.randomUUID() }
    setRows(rows => [...rows, row])
    setAdded('Добавлена заявка: ' + draft.name)
  }

  return (
    <>
      <h1>{venue} · React</h1>
      {mode === 'shared' ? <>
        <nav className="toolbar" aria-label="Экраны сводки">
          <button type="button" aria-pressed={screen === 'event'} onClick={() => setScreen('event')}>Карточка</button>
          <button type="button" aria-pressed={screen === 'schedule'} onClick={() => setScreen('schedule')}>Расписание</button>
        </nav>
        <section className="card">
          <h2>{screen === 'event' ? 'Карточка события' : 'Расписание'}</h2>
          {screen === 'event' && <RegistrationForm eventName={venue} onSubmitDraft={add} />}
          <p role="status">Занято мест: {rows.reduce((sum, row) => sum + row.count, 0)}</p>
        </section>
      </> : <>
        <div className="cards">
          <section className="card">
            <h2>Карточка события</h2>
            <RegistrationForm eventName={venue} snapshot={mode === 'snapshot'} onSubmitDraft={add} />
          </section>
          {mode === 'instances' && <section className="card">
            <h2>Расписание</h2>
            <RegistrationForm eventName="Расписание" onSubmitDraft={add} />
          </section>}
        </div>
        <p className="status" role="status">{added}</p>
        <h2>Локальные заявки</h2>
        <ul className="rows">{rows.map(row => <li key={row.id}>{row.name} · {row.count}</li>)}</ul>
      </>}
    </>
  )
}

export function mount(root: HTMLElement, mode: LocalMode) {
  createRoot(root).render(<LocalRegistrations mode={mode} />)
}
