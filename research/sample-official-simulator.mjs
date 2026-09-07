// Read-only sampling of the public simulator. No login or test submission.
import { writeFileSync } from 'node:fs'
import { chromium } from '@playwright/test'

const source = 'https://lejedrejtimi.dpshtrr.al/simulim/test/2'
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE })
const page = await browser.newPage()
const samples = []
try {
  for (let run = 0; run < 20; run++) {
    const response = await fetch(source)
    if (!response.ok) throw new Error(`HTTP ${response.status}; stopped sampling`)
    const html = await response.text()
    const rows = await page.evaluate(html => {
      const doc = new DOMParser().parseFromString(html, 'text/html')
      return [...doc.querySelectorAll('.tab-pane')].map(el => ({
        id: el.querySelector('input[type="radio"]')?.getAttribute('name'),
        image: el.querySelector('.question-image')?.getAttribute('src') ?? null,
      }))
    }, html)
    if (rows.length !== 40) throw new Error(`Expected 40, received ${rows.length}`)
    samples.push(rows.map((q, i) => ({ slot: i + 1, officialId: q.id, image: q.image })))
    console.log(`Sample ${run + 1}: ${rows.length} public question IDs recorded`)
    await new Promise(resolve => setTimeout(resolve, 1000))
  }
  const report = { source, checkedAt: new Date().toISOString(), samples, slots: Array.from({ length: 40 }, (_, i) => {
    const nrs = samples.map(s => Number(s[i].officialId.match(/\d+/)[0]))
    return { slot: i + 1, min: Math.min(...nrs), max: Math.max(...nrs), unique: new Set(nrs).size }
  }) }
  writeFileSync(new URL('./official-simulator-samples.json', import.meta.url), JSON.stringify(report, null, 2) + '\n')
  console.log(JSON.stringify(report.slots))
} finally {
  await browser.close()
}
