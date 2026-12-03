import assert from 'node:assert/strict'
import { chromium } from 'playwright-chromium'

const origin = process.argv[2] ?? 'http://localhost:5179'
const unsafe = process.argv.includes('--unsafe')
const listing = '/events/frontend-meetup/registrations'
const browser = await chromium.launch()

function requestSearch(request) {
  const url = new URL(request.url())
  return url.pathname.includes('/mock-api/') ? url.searchParams.get('q') : null
}

async function checkFramework(framework) {
  const page = await browser.newPage()
  try {
    const url = new URL(origin)
    url.searchParams.set('mode', 'api')
    url.searchParams.set('framework', framework)
    url.searchParams.set('read', 'fail')
    if (unsafe) url.searchParams.set('race', 'unsafe')
    url.hash = listing + '?minSeats=2&page=2'
    await page.goto(url.href)

    const result = page.getByRole('list', { name: 'Заявки' })
    const filter = page.getByRole('checkbox', { name: 'От двух мест' })
    const search = page.getByRole('searchbox', { name: 'Поиск по имени' })
    await page.getByRole('alert').getByText('Сбой API (503)').waitFor()
    await page.getByText('Страница 2', { exact: true }).waitFor()
    assert.ok(await filter.isChecked())
    await page.getByRole('button', { name: 'Повторить' }).press('Enter')
    await result.getByText('Дарья').waitFor()
    assert.match(new URL(page.url()).hash, /minSeats=2&page=2$/)

    const started = page.waitForRequest(request => requestSearch(request) === 'Ан')
    const older = Promise.race([
      page.waitForEvent('requestfailed', { predicate: request => requestSearch(request) === 'Ан' })
        .then(() => 'aborted'),
      page.waitForEvent('requestfinished', { predicate: request => requestSearch(request) === 'Ан' })
        .then(() => 'finished'),
    ])
    await search.fill('Ан')
    await started
    await search.fill('Бо')
    await page.getByText('Показана выдача: Бо').waitFor()
    await result.getByText('Борис').waitFor()

    if (await older === 'finished') {
      await page.getByText('Показана выдача: Ан').waitFor()
    }

    assert.match(await result.innerText(), /Борис/, 'Устаревший ответ перезаписал выдачу')
    assert.equal(await search.inputValue(), 'Бо')
    assert.ok(await filter.isChecked())
    await page.getByText('Страница 1', { exact: true }).waitFor()
    await result.getByRole('link', { name: 'Открыть заявку: Борис' }).click()
    await page.getByRole('heading', { name: 'Детали заявки · Борис' }).waitFor()
    await page.goBack()
    await result.getByText('Борис').waitFor()
    assert.equal(await search.inputValue(), 'Бо')
    assert.ok(await filter.isChecked())
    console.log(framework + ': прямая ссылка, повтор, поиск и возврат')
  } finally {
    await page.close()
  }
}

try {
  for (const framework of ['vue', 'react']) await checkFramework(framework)
} finally {
  await browser.close()
}
