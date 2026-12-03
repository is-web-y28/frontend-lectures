import { useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { makeDraft } from '../../../shared/registrations'
import type { Draft } from '../../../shared/registrations'

export function RegistrationForm({ eventName, snapshot, initial, pending, onSubmitDraft }: {
  eventName: string
  snapshot?: boolean
  initial?: Draft
  pending?: boolean
  onSubmitDraft: (draft: Draft) => void
}) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const [name, setName] = useState(initial?.name ?? '')
  const [count, setCount] = useState<number | ''>(initial?.count ?? 1)
  const [trace, setTrace] = useState('')
  const draft = makeDraft(name, count)

  function setFive() {
    setCount(5)
    setTrace('В обработчике: ' + count)
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft || pending) return
    onSubmitDraft(draft)
    if (initial) return
    setName('')
    setCount(1)
    input.current?.focus()
  }

  return (
    <form className="toolbar" aria-label={eventName} onSubmit={submit}>
      <div className="field field-name">
        <label htmlFor={id + '-name'}>Имя</label>
        <input id={id + '-name'} ref={input} value={name} onChange={event => setName(event.target.value)} required autoComplete="off" />
      </div>
      <div className="field field-count">
        <label htmlFor={id + '-count'}>Число мест</label>
        <input id={id + '-count'} type="number" min="1" max="5" value={count} required
          onChange={event => setCount(event.target.value === '' ? '' : event.target.valueAsNumber)} />
      </div>
      <button type="submit" disabled={!draft || pending}>{initial ? 'Сохранить' : 'Добавить'}</button>
      {snapshot && <>
        <button type="button" onClick={setFive}>Установить 5</button>
        <output aria-live="polite">{trace}</output>
      </>}
    </form>
  )
}
