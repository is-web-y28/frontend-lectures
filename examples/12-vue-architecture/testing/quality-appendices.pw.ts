import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const eventUrl = '/#/events/frontend-meetup'

test('A · переход отменяет загрузку предыдущего события', async ({ page }) => {
  let releaseResponse!: () => void
  const heldResponse = new Promise<void>(resolve => { releaseResponse = resolve })
  await page.route('**/registrations.json?no-inline', async route => {
    await heldResponse
    // The browser can cancel this request before the handler releases it.
    await route.continue().catch(() => {})
  }, { times: 1 })

  try {
    const initialRequest = page.waitForRequest('**/registrations.json?no-inline')
    await page.goto('/?demo=api#/events/frontend-meetup/registrations')
    const previousRequest = await initialRequest
    const canceled = page.waitForEvent('requestfailed', request => request === previousRequest)

    await page.getByRole('link', { name: 'CSS Workshop · API' }).click()
    await canceled
    releaseResponse()
    await expect(page.getByRole('heading', { name: 'CSS Workshop', exact: true })).toBeVisible()
    await expect(page.getByText('Заявок пока нет', { exact: true })).toBeVisible()
    await expect(page.locator('.registration-list')).toHaveCount(0)
  } finally {
    releaseResponse()
  }
})

test('B · поля формы имеют доступные подписи', async ({ page }) => {
  await page.goto(eventUrl)
  const report = await new AxeBuilder({ page }).include('.registration-form').withRules(['label']).analyze()
  expect(report.violations).toEqual([])
})

test('C · раскладка формы на узком экране', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto(eventUrl)
  const form = page.locator('.registration-form')
  await expect(form).toHaveScreenshot('registration-form.png')
})
