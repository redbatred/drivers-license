import { test, expect, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'
const bank = JSON.parse(readFileSync(new URL('../src/data/questions.json', import.meta.url), 'utf8')) as { questions: { text: string; answer: boolean; figure: number | null }[] }

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('autoshkolla-progress', JSON.stringify({ state: { onboarded: true, motionOn: false }, version: 0 })))
})

async function answer(page: Page, correct: boolean) {
  const statement = await page.locator('.statement').first().innerText()
  const image = page.locator('.qview').first().locator('.qfig img')
  const figure = await image.count() ? Number((await image.first().getAttribute('alt'))!.match(/\d+/)![0]) : null
  const question = bank.questions.find(q => q.text === statement && q.figure === figure)
  expect(question).toBeTruthy()
  const value = correct ? question!.answer : !question!.answer
  await page.getByRole('button', { name: value ? 'Saktë' : 'Gabim', exact: true }).first().click()
  return statement
}

test('exam generation preserves the full bank, 40 unique questions and figure diversity', async ({ page }) => {
  await page.goto('/provim')
  const data = await page.evaluate(async () => {
    const { buildExam, QUESTIONS } = await import('/src/lib/questions.ts')
    return { total: QUESTIONS.length, exams: Array.from({ length: 100 }, (_, seed) => buildExam(seed + 1)) }
  })
  expect(data.total).toBe(2699)
  const sets = new Set<string>()
  for (const questions of data.exams) {
    expect(questions).toHaveLength(40)
    expect(new Set(questions.map(q => q.nr)).size).toBe(40)
    for (const figure of new Set(questions.map(q => q.figure).filter(f => f !== null))) {
      expect(questions.filter(q => q.figure === figure).length).toBeLessThanOrEqual(2)
    }
    sets.add(questions.map(q => q.nr).join(','))
  }
  expect(sets.size).toBe(100)
})

for (const width of [320, 375]) {
  test(`learning round explains answers and retries only its mistakes at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 812 })
    await page.goto('/teste/kuiz')
    await expect(page.getByRole('progressbar', { name: 'Progresi i raundit' })).toHaveAttribute('aria-valuemax', '10')
    const mistakes: string[] = []
    for (let i = 0; i < 10; i++) {
      await expect(page.locator('.reveal-block')).toHaveCount(0)
      const statement = await answer(page, i >= 3)
      if (i < 3) mistakes.push(statement)
      await expect(page.locator('.explain p')).not.toBeEmpty()
      await page.getByRole('button', { name: i < 9 ? 'Vazhdo' : 'Shiko përmbledhjen', exact: true }).click()
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
    }
    await expect(page.getByRole('heading', { name: 'Një hap tjetër përpara.' })).toBeVisible()
    await expect(page.locator('.round-score')).toContainText('7')
    await expect(page.locator('.round-review details')).toHaveCount(10)
    await page.locator('.round-review summary').first().click()
    await expect(page.locator('.round-review details').first().locator('.explain p')).not.toBeEmpty()
    await page.getByRole('button', { name: 'Riprovo 3 gabimet' }).click()
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuemax', '3')
    for (let i = 0; i < 3; i++) {
      expect(mistakes).toContain(await page.locator('.statement').innerText())
      await answer(page, true)
      await page.getByRole('button', { name: i < 2 ? 'Vazhdo' : 'Shiko përmbledhjen', exact: true }).click()
    }
    await expect(page.getByRole('button', { name: /Riprovo .* gabimet/ })).toHaveCount(0)
    await expect(page.getByRole('button', { name: 'Raund i ri' })).toBeVisible()
    expect(await page.evaluate(() => [...document.querySelectorAll('.learning-round *')].filter(el => el.getBoundingClientRect().right > innerWidth + 1).length)).toBe(0)
    await page.screenshot({ path: `test-results/round-complete-${width}.png`, fullPage: true })
    await page.getByRole('button', { name: 'Raund i ri' }).click()
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuemax', '10')
    await expect(page.locator('.reveal-block')).toHaveCount(0)
  })
}

for (const wrong of [4, 5]) {
  test(`exam has 40 questions, hides explanations and ${wrong === 4 ? 'passes' : 'fails'} with ${wrong} errors`, async ({ page }) => {
    await page.goto('/provim')
    await expect(page.locator('.qnav button')).toHaveCount(40)
    for (let i = 0; i < 40; i++) {
      await answer(page, i >= wrong)
      await expect(page.locator('.reveal-block')).toHaveCount(0)
      if (i < 39) await page.getByRole('button', { name: 'Tjetra', exact: true }).click()
    }
    await page.getByRole('button', { name: 'Dorëzo provimin', exact: true }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.getByRole('button', { name: 'Kthehu te pyetjet' }).click()
    await expect(page.locator('.exam-answered')).toHaveText('40/40')
    await page.getByRole('button', { name: 'Dorëzo provimin', exact: true }).click()
    await page.getByRole('button', { name: 'Po, dorëzoje' }).click()
    await expect(page.getByRole('heading', { name: wrong === 4 ? 'Kaluar' : 'Nuk kaluar', exact: true })).toBeVisible()
    await expect(page.locator('.review-item')).toHaveCount(wrong)
  })
}

test('exam automatically submits at 40 minutes and unanswered questions are errors', async ({ page }) => {
  await page.clock.install()
  await page.goto('/provim')
  await expect(page.locator('.exam-timer')).toContainText('40:00')
  await page.clock.fastForward(40 * 60 * 1000)
  await expect(page.getByRole('heading', { name: 'Nuk kaluar', exact: true })).toBeVisible()
  await expect(page.locator('.review-item')).toHaveCount(40)
})

test('reflection opens with the keyboard without advancing the question', async ({ page }) => {
  await page.goto('/teste/kuiz')
  await answer(page, true)
  const summary = page.locator('.round-reflect summary')
  await summary.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('textbox', { name: 'Arsyetimi yt' })).toBeVisible()
  await expect(page.locator('.round-progress-label')).toContainText('Pyetja 1 nga 10')
  await page.getByRole('textbox', { name: 'Arsyetimi yt' }).fill('Sepse rregulli lidhet me sigurinë.')
  await page.keyboard.press('Enter')
  await expect(page.locator('.round-progress-label')).toContainText('Pyetja 1 nga 10')
})

test('cancelling submission returns focus to the invoking button', async ({ page }) => {
  await page.goto('/provim')
  const submit = page.getByRole('button', { name: 'Dorëzo provimin (0/40)' })
  await submit.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(submit).toBeFocused()
})
