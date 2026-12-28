import { test as base, expect, type Page } from '@playwright/test'

/** Toda prueba falla si hay errores de consola, excepciones o recursos ausentes. */
export const test = base.extend<{ health: string[] }>({
  health: [async ({ page }, use) => {
    const issues: string[] = []
    page.on('console', (m) => { if (m.type() === 'error') issues.push(`console: ${m.text()}`) })
    page.on('pageerror', (e) => issues.push(`pageerror: ${e.message}`))
    page.on('requestfailed', (r) => { if (r.failure()?.errorText !== 'net::ERR_ABORTED') issues.push(`failed: ${r.url()}`) })
    page.on('response', (r) => { if (r.status() >= 400) issues.push(`${r.status()}: ${r.url()}`) })
    await use(issues)
    expect(issues, 'consola y red limpias').toEqual([])
  }, { auto: true }],
})
export { expect }

export const jump = (page: Page, y: number) => page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
export const ready = (page: Page) => expect(page.locator('[data-film]')).toHaveAttribute('data-stage', 'ready', { timeout: 25000 })
/** Lleva la toma al plano i y espera a que la cámara llegue. */
export async function seekShot(page: Page, i: number) {
  await page.evaluate((n) => window.scrollTo({ top: n * innerHeight * 1.1, behavior: 'instant' }), i)
  await page.waitForTimeout(1300)
}
export async function revealAll(page: Page) {
  const total = await page.evaluate(() => document.documentElement.scrollHeight)
  const step = await page.evaluate(() => innerHeight * 0.8)
  for (let y = 0; y < total; y += step) { await jump(page, y); await page.waitForTimeout(80) }
}
