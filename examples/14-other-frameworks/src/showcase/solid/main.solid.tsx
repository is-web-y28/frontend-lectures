/** @jsxImportSource solid-js */
import { createMemo, createSignal, For } from 'solid-js'
import { render } from 'solid-js/web'
import { initialRows } from '../../shared/fixtures'
import { makeDraft } from '../../shared/registrations'

function Form({ freezeDraft }: { freezeDraft: boolean }) {
  const [name, setName] = createSignal('')
  const [count, setCount] = createSignal(5)
  const [rows, setRows] = createSignal(initialRows())
  const [status, setStatus] = createSignal('')
  const frozen = makeDraft(name(), count()) !== null
  const canSubmit = createMemo(() => makeDraft(name(), count()) !== null)
  const allowed = () => freezeDraft ? frozen : canSubmit()

  console.info('Форма SolidJS создана')

  function submit(event: SubmitEvent) {
    event.preventDefault()
    const draft = makeDraft(name(), count())
    if (!allowed() || !draft) return
    const row = { ...draft, id: crypto.randomUUID() }
    setRows(rows => [...rows, row])
    setStatus('Добавлена заявка: ' + row.name)
    setName('')
    setCount(5)
  }

  return (
    <>
      <h1>Frontend Meetup · SolidJS</h1>
      <section class="card">
        <h2>Карточка события</h2>
        <form class="toolbar" onSubmit={submit}>
          <label class="field field-name">Имя
            <input value={name()} onInput={event => setName(event.currentTarget.value)} required />
          </label>
          <label class="field field-count">Число мест
            <input type="number" min="1" max="5" value={count()}
              onInput={event => setCount(event.currentTarget.valueAsNumber)} required />
          </label>
          <button type="submit" disabled={!allowed()}>Добавить</button>
        </form>
      </section>
      <p class="status" role="status">{status()}</p>
      <h2>Локальные заявки</h2>
      <ul class="rows"><For each={rows()}>{row => <li>{row.name} · {row.count}</li>}</For></ul>
    </>
  )
}

export function mount(root: HTMLElement, freezeDraft: boolean) {
  render(() => <Form freezeDraft={freezeDraft} />, root)
}
