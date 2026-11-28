import { expect, test } from '@playwright/test'

const listUrl = '/#/events/frontend-meetup/registrations?minSeats=2'

test('включает фильтр по ссылке', async ({ page }) => {
  await page.goto(listUrl)

  const filter = page.getByRole('checkbox', { name: 'От двух мест' })
  await expect(filter).toBeChecked()

  const rows = page.locator('.registration-list').getByRole('listitem')
  await expect(rows).toHaveText(['Борис · 2 места'])
})

test('сквозной сценарий: повторяет загрузку и добавляет заявку с клавиатуры', async ({ page }) => {
  await page.route(
    '**/registrations.json?no-inline',
    route => route.fulfill({ status: 503 }),
    { times: 1 },
  )
  await page.goto(listUrl)

  const filter = page.getByRole('checkbox', { name: 'От двух мест' })
  const alert = page.getByRole('alert')
  const retry = page.getByRole('button', { name: 'Повторить' })
  const rows = page.locator('.registration-list').getByRole('listitem')
  await expect(alert).toHaveText('Не удалось прочитать список')
  await expect(retry).toBeVisible()
  await expect(filter).toBeChecked()

  await retry.click()
  await expect(alert).toHaveCount(0)
  await expect(rows).toHaveText(['Борис · 2 места'])
  await expect(filter).toBeChecked()
  await expect(page).toHaveURL(/minSeats=2$/)

  await page.getByRole('link', { name: 'Локальные заявки' }).click()
  const total = page.getByRole('main').getByRole('status')
  const name = page.getByLabel('Имя', { exact: true })
  const seats = page.getByLabel('Число мест')
  const add = page.getByRole('button', { name: 'Добавить' })
  const localRows = page.locator('.registration-list').getByRole('listitem')
  await expect(total).toHaveText('3 места')

  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Заявки из API' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(name).toBeFocused()
  await page.keyboard.type('Глеб')
  await page.keyboard.press('Tab')
  await expect(seats).toBeFocused()
  await page.keyboard.press('ArrowUp')
  await page.keyboard.press('ArrowUp')
  await page.keyboard.press('ArrowUp')
  await page.keyboard.press('ArrowUp')
  await expect(seats).toHaveValue('5')
  await page.keyboard.press('Tab')
  await expect(add).toBeFocused()

  await page.keyboard.press('Enter')
  await expect(localRows).toContainText(['Глеб · 5 мест'])
  await expect(total).toHaveText('8 мест')
  await expect(name).toBeFocused()
})
