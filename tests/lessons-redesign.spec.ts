import { test, expect } from '@playwright/test'
import { LESSONS } from '../src/data/lessons'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem('autoshkolla-progress')) {
      localStorage.setItem('autoshkolla-progress', JSON.stringify({
        state: { onboarded: true, motionOn: false, readLessons: [], bookmarks: [17], answeredCount: 7, seenAchievements: ['first'] },
        version: 0,
      }))
    }
  })
})

test('library exposes references before chapters and links every lesson', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/meso', { waitUntil: 'domcontentloaded' })
  const references = page.getByRole('navigation', { name: 'Mjete ndihmëse' })
  for (const [name, href] of [['Truket', '/truket'], ['Fjalori', '/fjalori'], ['Kroskoti', '/kroskoti']]) {
    const link = references.getByRole('link', { name, exact: true })
    await expect(link).toHaveAttribute('href', href)
    await expect(link).toBeInViewport()
  }
  await expect(page.locator('.learn-library')).not.toContainText('jashtë provimit')
  await expect(page.locator('.learn-library')).not.toContainText('jo në provim')
  await expect(page.getByRole('progressbar', { name: 'Mësime të lexuara' })).toHaveAttribute('value', '0')
  for (const lesson of LESSONS) {
    await expect(page.getByRole('link', { name: new RegExp(lesson.title) }).first()).toHaveAttribute('href', `/meso/${lesson.id}`)
  }
  await references.getByRole('link', { name: 'Truket', exact: true }).click()
  await expect(page).toHaveURL(/\/truket$/)
})

test('reader index works with keyboard and targets the selected section', async ({ page }) => {
  await page.goto('/meso/provimi', { waitUntil: 'domcontentloaded' })
  const summary = page.locator('.lesson-reader summary')
  await expect(summary).toContainText('Në këtë mësim')
  await summary.focus()
  await page.keyboard.press('Enter')
  const index = page.getByRole('navigation', { name: 'Përmbajtja e mësimit' })
  await expect(index).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(index.getByRole('link', { name: /Formati/ })).toBeFocused()
  await index.getByRole('link', { name: /Ditën e provimit/ }).click()
  await expect(page).toHaveURL(/#provimi-pjesa-3$/)
  await expect(page.locator('#provimi-pjesa-3')).toBeInViewport()
  await expect(page.locator('#provimi-pjesa-3')).toBeFocused()
  await expect(page.locator('.lesson-reader-meta')).toContainText('4 min')
  await expect(page.locator('.lesson-reader-meta')).toContainText('Pa lexuar')
})

test('mark read persists once, updates library progress and preserves other study state', async ({ page }) => {
  await page.goto('/meso/provimi', { waitUntil: 'domcontentloaded' })
  await page.getByRole('button', { name: 'Shëno si të lexuar', exact: true }).click()
  await expect(page.getByRole('status')).toContainText('E lexuar')
  await page.getByRole('button', { name: 'E lexuar', exact: true }).click()
  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('button', { name: 'E lexuar', exact: true })).toBeVisible()
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('autoshkolla-progress')!).state)
  expect(saved.readLessons).toEqual(['provimi'])
  expect(saved.bookmarks).toEqual([17])
  expect(saved.answeredCount).toBe(7)
  await expect(page.getByRole('link', { name: 'Provo temën', exact: true })).toHaveAttribute('href', '/teste/kuiz/parime')
  await page.getByRole('link', { name: /Vazhdo: Si t’i lexosh sinjalet/ }).click()
  await expect(page).toHaveURL(/\/meso\/sinjalet-hyrje$/)
  await page.goto('/meso', { waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('progressbar', { name: 'Mësime të lexuara' })).toHaveAttribute('value', '1')
  await expect(page.getByRole('link', { name: /Si zhvillohet provimi/ })).toContainText('E lexuar')
})

test('every reader preserves the full source content and unknown lessons return to library', async ({ page }) => {
  for (const lesson of LESSONS) {
    await page.goto(`/meso/${lesson.id}`, { waitUntil: 'domcontentloaded' })
    const reader = page.locator('.lesson-reader')
    await expect(reader.getByRole('heading', { level: 1 })).toHaveText(lesson.title)
    await expect(reader).toContainText(lesson.intro)
    for (const fact of lesson.facts ?? []) {
      await expect(reader).toContainText(fact.label)
      await expect(reader).toContainText(fact.value)
    }
    for (const section of lesson.sections) {
      if (section.heading) await expect(reader.getByRole('heading', { name: section.heading, exact: true })).toBeVisible()
      for (const item of section.items) await expect(reader).toContainText(item)
      if (section.truk) await expect(reader).toContainText(section.truk)
    }
    if (lesson.note) await expect(reader).toContainText(lesson.note)
    await expect(reader.locator('.road-diagram')).toHaveCount(lesson.sections.filter(section => section.diagram).length)
  }
  await page.goto('/meso/nuk-ekziston', { waitUntil: 'domcontentloaded' })
  await expect(page).toHaveURL(/\/meso$/)
})

for (const width of [320, 375, 768, 1280]) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`library and reader fit ${width}px in ${colorScheme} with accessible controls`, async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height: 812 })
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
      for (const [route, root] of [['/meso', '.learn-library'], ['/meso/provimi', '.lesson-reader']]) {
        await page.goto(route, { waitUntil: 'domcontentloaded' })
        await expect(page.locator(root)).toBeVisible()
        if (route.endsWith('provimi')) await page.locator(`${root} summary`).click()
        const issues = await page.locator(root).evaluate(el => {
          const overflow = [...el.querySelectorAll('*')].filter(node => {
            const rect = node.getBoundingClientRect()
            return rect.width > 0 && (rect.right > innerWidth + 1 || rect.left < -1)
          }).map(node => node.className)
          const small = [...el.querySelectorAll('a, button, summary')].filter(node => {
            const rect = node.getBoundingClientRect()
            return rect.width > 0 && (rect.height < 44 || rect.width < 44)
          }).map(node => node.textContent)
          return { overflow, small }
        })
        expect(issues).toEqual({ overflow: [], small: [] })
        const control = page.locator(`${root} a`).first()
        await control.focus()
        await page.keyboard.press('Tab')
        await page.keyboard.press('Shift+Tab')
        await expect(control).toBeFocused()
        await expect(control).toHaveCSS('outline-style', 'solid')
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
        await page.screenshot({ path: testInfo.outputPath(`${root.slice(1)}-${width}-${colorScheme}.png`), fullPage: true })
      }
    })
  }
}
