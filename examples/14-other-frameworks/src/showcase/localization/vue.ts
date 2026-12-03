import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import LocaleVue from './LocaleVue.vue'

const ruPlural = new Intl.PluralRules('ru')

export function mount(root: HTMLElement) {
  const i18n = createI18n({
    legacy: false,
    locale: 'ru',
    pluralRules: {
      ru: value => {
        const category = ruPlural.select(value)
        return category === 'one' ? 0 : category === 'few' ? 1 : 2
      },
    },
    messages: {
      ru: {
        name: 'Имя', count: 'Число мест', invalidCount: 'Укажите от {min} до {max} мест.',
        seats: '{count} место | {count} места | {count} мест',
      },
      en: {
        name: 'Name', count: 'Seats', invalidCount: 'Enter between {min} and {max} seats.',
        seats: '{count} seat | {count} seats',
      },
    },
  })
  createApp(LocaleVue).use(i18n).mount(root)
}
