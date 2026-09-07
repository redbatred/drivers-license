import { test, expect, type Page } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem('autoshkolla-progress')) {
      localStorage.setItem('autoshkolla-progress', JSON.stringify({
        state: { onboarded: true, motionOn: false, learnedSigns: [] }, version: 0,
      }))
    }
  })
})

async function expectNoOverflow(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  const outside = await page.locator('.signs-page, .library-dialog').evaluateAll(elements =>
    elements.flatMap(root => [root, ...root.querySelectorAll('*')])
      .filter(el => {
        const rect = el.getBoundingClientRect()
        return rect.width > 0 && (rect.left < -1 || rect.right > innerWidth + 1)
      }).map(el => el.className),
  )
  expect(outside).toEqual([])
}

test('opening a sign locks background scroll and Escape restores its tile', async ({ page }) => {
  await page.goto('/sinjalet')
  const tile = page.getByRole('button', { name: /^Kthesë e rrezikshme majtas/ })
  await tile.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).overflow)).toBe('hidden')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).not.toBeVisible()
  await expect(tile).toBeFocused()
})

test('collapsed category filters combine with search and reset empty results', async ({ page }) => {
  await page.goto('/sinjalet')
  const filters = page.getByRole('button', { name: /^Filtrat/ })
  const danger = page.getByRole('button', { name: 'Sinjale rreziku', exact: true })
  await expect(filters).toHaveAttribute('aria-expanded', 'false')
  await expect(danger).not.toBeVisible()
  const total = await page.locator('.library-tile').count()
  expect(total).toBeGreaterThan(100)
  await filters.click()
  await danger.click()
  await expect(danger).toHaveAttribute('aria-pressed', 'true')
  await expect(filters).toContainText('1')
  expect(await page.locator('.library-tile').count()).toBeLessThan(total)
  await page.getByRole('searchbox', { name: 'Kërko sinjal' }).fill(' 4 ')
  await expect(page.locator('.library-tile')).toHaveCount(1)
  await expect(page.getByRole('status')).toContainText('1 sinjal')
  await filters.click()
  await expect(danger).not.toBeVisible()
  await expect(page.locator('.library-tile')).toHaveCount(1)
  await page.getByRole('searchbox').fill('shenjë që nuk ekziston')
  await expect(page.getByText('Asnjë sinjal nuk përputhet me kërkimin.')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Mëso me karta' })).toBeDisabled()
  await page.getByRole('button', { name: 'Pastro filtrat' }).click()
  await expect(page.locator('.library-tile')).toHaveCount(total)
  await expect(page.getByRole('searchbox')).toHaveValue('')
  await expect(page.getByRole('link', { name: 'Wikimedia Commons' })).toHaveAttribute('href', /commons.wikimedia.org/)
})

test('learned state persists and filtered flashcards keep the selected sign', async ({ page }) => {
  await page.goto('/sinjalet')
  await page.getByRole('searchbox').fill('Rrugë e deformuar')
  const tile = page.getByRole('button', { name: 'Rrugë e deformuar', exact: true })
  await tile.click()
  await page.getByRole('button', { name: 'Shëno si të mësuar' }).click()
  await expect(page.getByRole('button', { name: 'E mësuar', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'Mbyll sinjalin' }).click()
  await expect(tile).toBeFocused()
  await expect(tile).toContainText('E mësuar')
  await page.reload()
  await page.getByRole('searchbox').fill('Rrugë e deformuar')
  await expect(tile).toContainText('E mësuar')
  await tile.click()
  await page.getByRole('button', { name: 'E mësuar', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Shëno si të mësuar' })).toHaveAttribute('aria-pressed', 'false')
  await page.keyboard.press('Escape')
  await expect(tile).not.toContainText('E mësuar')
  await page.getByRole('button', { name: 'Mëso me karta' }).click()
  await expect(page.locator('.fc-count')).toHaveText('1 / 1')
  await page.locator('.fc-card').click()
  await expect(page.locator('.fc-back')).toContainText('Paralajmëron një pjesë rruge të dëmtuar.')
  await page.getByRole('button', { name: 'E dija' }).click()
  await expect(page.getByRole('heading', { name: 'Mbaruat' })).toBeVisible()
  await page.getByRole('button', { name: 'Mbyll', exact: true }).click()
  await expect(page.getByRole('searchbox')).toHaveValue('Rrugë e deformuar')
  await expect(tile).toContainText('E mësuar')
})

for (const width of [320, 375]) {
  for (const theme of ['light', 'dark']) {
    test(`two-column library and accessible dialog fit ${width}px in ${theme}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 812 })
      await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: theme as 'light' | 'dark' })
      await page.goto('/sinjalet')
      const tiles = page.locator('.library-tile')
      await expect(tiles.first()).toBeVisible()
      const boxes = await tiles.evaluateAll(elements => elements.slice(0, 3).map(el => {
        const { x, y, width, height } = el.getBoundingClientRect()
        return { x, y, width, height }
      }))
      expect(boxes[0].y).toBe(boxes[1].y)
      expect(boxes[1].x).toBeGreaterThan(boxes[0].x)
      expect(boxes[2].y).toBeGreaterThan(boxes[0].y)
      await expect(tiles.first()).not.toContainText('Paralajmëron')
      const artwork = tiles.first().getByRole('img')
      await expect(artwork).toBeVisible()
      expect(await artwork.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
      expect((await artwork.boundingBox())!.width).toBeGreaterThan(75)
      await expectNoOverflow(page)
      await page.screenshot({ path: `test-results/signs-${width}-${theme}.png` })
      await page.getByRole('button', { name: /^Filtrat/ }).click()
      await expectNoOverflow(page)
      await page.getByRole('button', { name: /^Filtrat/ }).click()

      // A later tile catches restoration to the wrong opener and accidental scroll-to-top.
      const tile = page.getByRole('button', { name: 'Kthesë e rrezikshme majtas', exact: true })
      await tile.focus()
      await page.keyboard.press('Enter')
      const dialog = page.getByRole('dialog', { name: 'Kthesë e rrezikshme majtas' })
      await expect(dialog).toBeVisible()
      await expect(dialog).toHaveAttribute('aria-describedby', /.+/)
      await expect(dialog).toContainText('Kthesë e fortë nga e majta.')
      const close = dialog.getByRole('button', { name: 'Mbyll sinjalin' })
      await expect(close).toBeFocused()
      await page.keyboard.press('Shift+Tab')
      await expect(dialog.getByRole('button', { name: 'Shëno si të mësuar' })).toBeFocused()
      await page.keyboard.press('Tab')
      await expect(close).toBeFocused()
      await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).overflow)).toBe('hidden')
      const scrollY = await page.evaluate(() => window.scrollY)
      await page.mouse.move(2, 400)
      await page.mouse.wheel(0, 400)
      await expectNoOverflow(page)
      expect(await page.evaluate(() => window.scrollY)).toBe(scrollY)
      await page.screenshot({ path: `test-results/sign-dialog-${width}-${theme}.png` })
      await page.keyboard.press('Escape')
      await expect(dialog).not.toBeVisible()
      await expect(tile).toBeFocused()
      await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden')
      await tile.click()
      await page.mouse.click(2, 400)
      await expect(dialog).not.toBeVisible()
      await expect(tile).toBeFocused()
    })
  }
}
