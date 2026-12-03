# Frontend Meetup · сравнение фреймворков

Из корня репозитория запустить стенд на localhost. Встроенные в презентацию примеры используют ту же сборку.

```sh
npm run dev:frameworks-example -- --port 5179
npm run check --workspace examples/14-other-frameworks
npm run test:components --workspace examples/14-other-frameworks
npm run test:frameworks-example -- http://localhost:5179
```

| Вариант | Параметры адреса после `?` |
| --- | --- |
| Форма | `mode=form&framework=vue`. Также `react`, `angular` и `svelte` |
| Снимок значения | `mode=snapshot&framework=react` или `vue` |
| Ключи и черновики | `mode=keys&framework=vue` или `react` |
| Два экземпляра формы | `mode=instances&framework=vue` или `react` |
| Общая сводка | `mode=shared&framework=vue` или `react`. Переключение между карточкой и расписанием сохраняет локальные заявки |
| Список по адресу | `mode=route&framework=vue`, после параметров `#/events/frontend-meetup/registrations?minSeats=2&page=2` |
| Список с HTTP | `mode=api&framework=vue&read=fail`, после параметров тот же маршрут. Для сравнения выбрать `react` |
| Пустая коллекция | `mode=api&dataset=empty`, затем маршрут заявок. Для проверки отсутствующей страницы в обычной коллекции указать `page=999` |
| Ошибка сохранения | `mode=api&framework=vue&write=fail`, затем `#/events/frontend-meetup/registrations/boris` |
| Локализация | `mode=locale&framework=vue` или `react` |
| SolidJS | `mode=solid`. Для разового вычисления добавьте `&race=unsafe` |
| Длинное имя и диалог | `mode=layout` |
| Сравнение диалогов | `mode=dialogs`. Нативный `dialog` и Mantine Modal с одинаковыми действиями |

Для HTTP-мока нужен localhost или HTTPS. Service Worker отвечает только за путь `mock-api` в области стенда. Каждый запуск получает свои данные. `read=fail` и `write=fail` подготавливают одноразовый сбой чтения и записи соответственно. При поиске ввести «Ан», дождаться подписи «Запрашиваем: Ан» и сразу заменить на «Бо». Старый ответ задерживается. Режим `race=unsafe` оставляет запрос без отмены для показа ошибки, а аргумент `--unsafe` в браузерной проверке наглядно приводит к падению.

## Где читать код

Точка входа стенда читает параметры демонстрации и загружает нужную реализацию. Для сетевого показа она подключает мок, настраивает HTTP-клиент и передаёт его приложению. [Запуск стенда](src/showcase/main.ts) · [Настройка мока](src/showcase/mock.ts)

| Сценарий | Vue | React |
| --- | --- | --- |
| Отправить заявку и проследить её данные | [RegistrationForm.vue](src/apps/vue/components/RegistrationForm.vue) | [RegistrationForm.tsx](src/apps/react/components/RegistrationForm.tsx) |
| Найти маршрут и экран списка | [router.ts](src/apps/vue/router.ts) · [RegistrationsPage.vue](src/apps/vue/pages/RegistrationsPage.vue) | [App.tsx](src/apps/react/App.tsx) · [RegistrationsPage.tsx](src/apps/react/pages/RegistrationsPage.tsx) |
| Повторить загрузку и отменить прежний запрос | [Composable с watch](src/apps/vue/composables/useRegistrationList.ts) | [Hook с useEffect](src/apps/react/hooks/useRegistrationList.ts) |
| Пройти ошибку PATCH и повторное сохранение | [RegistrationDetailPage.vue](src/apps/vue/pages/RegistrationDetailPage.vue) | [RegistrationDetailPage.tsx](src/apps/react/pages/RegistrationDetailPage.tsx) |

Базовые привязки и состояние видно в коротких формах [Angular](src/apps/angular/MeetupFormComponent.ts) и [Svelte](src/apps/svelte/MeetupForm.svelte).

Правило заявки, преобразование URL и проверку ответа удобно изучить по одному разу. Они работают в разных реализациях стенда. [Правило заявки](src/shared/registrations.ts) · [Параметры выдачи](src/shared/listParams.ts) · [HTTP-клиент](src/shared/api.ts)

Сценарии со снимком значения, двумя экземплярами и сводкой используют те же формы. У ключей и локального фильтра свои экраны показа. [Локальные заявки](src/showcase/forms/) · [Ключи строк](src/showcase/keys/) · [Фильтр и адрес](src/showcase/routing/)

## Astro

Для изолированного показа запустить Astro из корня репозитория.

```sh
npm run dev:frameworks-astro
npm run build:astro --workspace examples/14-other-frameworks
npm run preview:astro --workspace examples/14-other-frameworks
```

Открыть `/plain/` без клиентской директивы, `/load/` с `client:load` и `/visible/` с `client:visible`. Для сравнения загрузок в Network использовать preview собранных страниц. В варианте `visible` прокрутить до кнопки после расписания.
