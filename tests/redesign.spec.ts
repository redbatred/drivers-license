import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem('autoshkolla-progress')) localStorage.setItem('autoshkolla-progress', JSON.stringify({ state: { onboarded: true, motionOn: false }, version: 0 }))
  })
})

for (const width of [320, 375]) {
  test(`mobile shell keeps the study action visible and five destinations at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 812 })
    await page.goto('/')
    await expect(page.locator('.tabbar a')).toHaveCount(5)
    const cta = page.getByRole('link', { name: 'Fillo raundin', exact: true })
    await expect(cta).toBeVisible()
    expect((await cta.boundingBox())!.y + (await cta.boundingBox())!.height).toBeLessThan(700)
    await page.locator('.tabbar').getByRole('link', { name: 'Mëso', exact: true }).click()
    await page.getByRole('link', { name: /Truket/ }).first().click()
    await expect(page).toHaveURL(/\/truket$/)
    await expect(page.locator('.tabbar').getByRole('link', { name: 'Mëso', exact: true })).toHaveAttribute('aria-current', 'page')
    await page.goto('/provim')
    await expect(page.locator('.tabbar').getByRole('link', { name: 'Teste', exact: true })).toHaveAttribute('aria-current', 'page')
  })
}

test('home preserves saved progress and resumes the learning bank', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.setItem('autoshkolla-progress', JSON.stringify({ state: { onboarded: true, motionOn: false, practicePos: { all: 27 }, answeredCount: 32, readLessons: ['provimi'] }, version: 0 })))
  await page.reload()
  await page.getByRole('link', { name: /Vazhdo nga pyetja 28/ }).click()
  await expect(page.locator('.qp-count')).toContainText('28 /')
})

test('practice navigation fits narrow phones without clipping its controls', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 812 })
  await page.goto('/teste/praktiko', { waitUntil: 'domcontentloaded' })
  const controls = page.locator('.practice-nav button')
  await expect(controls).toHaveCount(2)
  for (const control of await controls.all()) {
    const rect = await control.boundingBox()
    expect(rect!.x).toBeGreaterThanOrEqual(0)
    expect(rect!.x + rect!.width).toBeLessThanOrEqual(320)
    expect(rect!.height).toBeGreaterThanOrEqual(44)
  }
})
