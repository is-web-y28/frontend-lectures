import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { initialRows } from '../../shared/fixtures'
import { venue } from '../../shared/routes'
import type { Registration } from '../../shared/registrations'

function KeyRow({ row, onRemove }: { row: Registration; onRemove: (id: string) => void }) {
  const [note, setNote] = useState('')
  return (
    <li className="key-row">
      <label className="field field-name">{row.name} · черновик
        <input value={note} onChange={event => setNote(event.target.value)} />
      </label>
      <button type="button" onClick={() => onRemove(row.id)}>Удалить {row.name}</button>
    </li>
  )
}

function KeysDemo() {
  const [rows, setRows] = useState(initialRows)
  const [position, setPosition] = useState(false)
  const [hideBoris, setHideBoris] = useState(false)
  const shown = rows.filter(row => !hideBoris || row.id !== 'boris')

  function restoreRows() {
    setRows(initialRows())
    setHideBoris(false)
  }

  return (
    <>
      <h1>{venue} · React</h1>
      <div className="toolbar">
        <label><input type="checkbox" checked={position} onChange={event => setPosition(event.target.checked)} /> Ключ по позиции</label>
        <label><input type="checkbox" checked={hideBoris} onChange={event => setHideBoris(event.target.checked)} /> Скрыть Бориса</label>
        <button type="button" onClick={restoreRows}>Восстановить строки</button>
      </div>
      <ul className="rows" key={String(position)}>
        {shown.map((row, i) => <KeyRow key={position ? i : row.id} row={row}
          onRemove={id => setRows(rows => rows.filter(item => item.id !== id))} />)}
      </ul>
    </>
  )
}

export function mount(root: HTMLElement) {
  createRoot(root).render(<KeysDemo />)
}
