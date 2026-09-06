import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('autoshkolla-progress', JSON.stringify({ state: { onboarded: true, motionOn: false }, version: 0 })))
})

for (const width of [320, 375, 768, 1280]) {
  test(`study home and recall work at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 })
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'Rruga drejt sigurisë në timon.' })).toBeVisible()
    await expect(page.locator('.study-path li')).toHaveCount(3)
    await page.getByRole('button', { name: 'Zbulo shpjegimin' }).click()
    await expect(page.locator('.recall-copy')).toContainText('Provimi teorik')
    await page.getByRole('button', { name: 'Truku tjetër' }).click()
    await expect(page.getByRole('button', { name: 'Zbulo shpjegimin' })).toBeVisible()
    await expect(page.locator('.recall-controls')).toContainText('2 /')
    const overflow = await page.evaluate(() => [...document.querySelectorAll('.study-home *')].filter(el => el.getBoundingClientRect().right > innerWidth + 1).map(el => el.className))
    expect(overflow).toEqual([])
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await page.screenshot({ path: `test-results/study-home-${width}.png`, fullPage: true })
  })
}

test('figure dialog opens, traps focus, closes and restores focus; answer feedback works', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/teste/praktiko')
  const trigger = page.getByRole('button', { name: 'Zmadho figurën 1', exact: true })
  await trigger.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'Mbyll figurën' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(trigger).toBeFocused()
  await page.getByRole('button', { name: 'Saktë', exact: true }).click()
  await expect(page.locator('.reveal-block')).toContainText('Përgjigje e saktë')
  await expect(page.locator('.explain')).toContainText('Kupto arsyen')
  await page.screenshot({ path: 'test-results/practice-mobile.png', fullPage: true })
})

test('exam shortcuts do not answer while an image dialog is open', async ({ page }) => {
  await page.goto('/provim')
  for (let i = 0; i < 40; i++) {
    await expect(page.locator('.qview')).toBeVisible()
    if (await page.locator('.figure-preview').count()) break
    await page.keyboard.press('ArrowRight')
  }
  const before = await page.locator('.exam-answered').textContent()
  await page.locator('.figure-preview').click()
  await page.keyboard.press('s')
  await expect(page.locator('.exam-answered')).toHaveText(before!)
  await page.keyboard.press('Escape')
})
