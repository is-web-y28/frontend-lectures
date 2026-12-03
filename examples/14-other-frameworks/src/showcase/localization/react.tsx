import i18next from 'i18next'
import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { I18nextProvider, useTranslation } from 'react-i18next'
import { isSeatCountValid } from '../../shared/registrations'

function Locale() {
  const { t, i18n } = useTranslation()
  const [name, setName] = useState('')
  const [count, setCount] = useState<number | ''>(1)
  const invalid = !isSeatCountValid(count)
  useEffect(() => { document.documentElement.lang = i18n.language }, [i18n.language])

  return <>
    <h1>Frontend Meetup · React</h1>
    <label className="toolbar">Язык / Language
      <select value={i18n.language} onChange={event => { void i18n.changeLanguage(event.target.value) }}>
        <option value="ru">Русский</option><option value="en">English</option>
      </select>
    </label>
    <div className="card toolbar">
      <label className="field field-name">{t('name')}
        <input value={name} onChange={event => setName(event.target.value)} />
      </label>
      <label className="field field-count">{t('count')}
        <input type="number" min="1" max="5" value={count} aria-invalid={invalid}
          aria-describedby={invalid ? 'count-error' : undefined}
          onChange={event => setCount(event.currentTarget.value === '' ? '' : event.currentTarget.valueAsNumber)} />
      </label>
      {invalid && <p className="error" id="count-error" role="status">{t('invalidCount', { min: 1, max: 5 })}</p>}
    </div>
    <ul className="rows">{[1, 2, 5].map(count => <li key={count}>{t('seats', { count })}</li>)}</ul>
  </>
}

export async function mount(root: HTMLElement) {
  const i18n = i18next.createInstance()
  await i18n.init({
    lng: 'ru',
    resources: {
      ru: { translation: {
        name: 'Имя', count: 'Число мест', invalidCount: 'Укажите от {{min}} до {{max}} мест.',
        seats_one: '{{count}} место', seats_few: '{{count}} места', seats_many: '{{count}} мест',
      } },
      en: { translation: {
        name: 'Name', count: 'Seats', invalidCount: 'Enter between {{min}} and {{max}} seats.',
        seats_one: '{{count}} seat', seats_other: '{{count}} seats',
      } },
    },
  })
  createRoot(root).render(<I18nextProvider i18n={i18n}><Locale /></I18nextProvider>)
}
