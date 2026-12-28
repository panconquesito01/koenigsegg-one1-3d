import AxeBuilder from '@axe-core/playwright'
import { test, expect, ready, seekShot, revealAll, jump } from './helpers'

test('la navegación lleva a cada sección', async ({ page }) => {
  await page.goto('/')
  for (const [name, id] of [['Aire', 'aire'], ['1:1', 'uno'], ['Tono', 'tono'], ['Ficha técnica', 'ficha']]) {
    await jump(page, 0)
    await page.getByRole('navigation').getByRole('link', { name, exact: true }).click()
    await expect(page).toHaveURL(new RegExp(`#${id}$`))
    await expect.poll(() => page.locator(`#${id}`).evaluate((e) => Math.abs(e.getBoundingClientRect().top)), { timeout: 8000 }).toBeLessThan(4)
  }
})

test('el menú móvil abre, cierra con Escape y navega', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const button = page.getByRole('button', { name: 'Menú' })
  await button.click()
  await expect(page.getByRole('navigation')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('navigation')).toBeHidden()
  await button.click()
  await page.getByRole('link', { name: 'Tono', exact: true }).click()
  await expect(page.getByRole('navigation')).toBeHidden()
  await expect(page.locator('#tono')).toBeInViewport()
})

test('el scroll mueve la cámara en ambos sentidos', async ({ page }) => {
  await page.goto('/'); await ready(page)
  const film = page.locator('[data-film]')
  const shot = () => page.locator('canvas').screenshot()
  await seekShot(page, 0)
  const first = await shot()
  for (const [i, id] of [[1, 'aire'], [4, 'uno'], [7, 'tono']] as const) {
    await seekShot(page, i)
    await expect(film).toHaveAttribute('data-active', id)
    expect((await shot()).equals(first)).toBe(false)
  }
  await seekShot(page, 0)
  await expect(film).toHaveAttribute('data-active', 'inicio')
  await expect(page.locator('[data-word]')).toHaveCSS('opacity', '1')
})

test('sin WebGL se ven las imágenes fijas y el texto', async ({ page }) => {
  await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null })
  page.on('console', () => {})
  await page.goto('/'); await page.waitForTimeout(2500)
  await seekShot(page, 6)
  await expect(page.locator('[data-poster]')).toHaveAttribute('src', /siete-d/)
  await expect(page.locator('[data-poster]')).toHaveCSS('opacity', '1')
  await expect(page.getByRole('heading', { name: 'Solo hay siete.' })).toBeVisible()
})

test('el coche gira con los botones y arrastrando', async ({ page }) => {
  await page.goto('/'); await ready(page); await seekShot(page, 7); await page.waitForTimeout(500)
  const clip = { x: 700, y: 200, width: 400, height: 350 }
  const a = await page.screenshot({ clip })
  await page.getByRole('button', { name: 'Girar a la derecha' }).click(); await page.waitForTimeout(1200)
  const b = await page.screenshot({ clip })
  expect(b.equals(a)).toBe(false)
  await page.mouse.move(900, 350); await page.mouse.down(); await page.mouse.move(700, 350, { steps: 6 }); await page.mouse.up(); await page.waitForTimeout(1200)
  expect((await page.screenshot({ clip })).equals(b)).toBe(false)
})

test('la ficha técnica muestra los datos y cita la fuente', async ({ page }) => {
  await page.goto('/#ficha')
  const ficha = page.locator('#ficha')
  for (const t of ['1 MW a 7.500 rpm', '1.371 Nm a 6.000 rpm', '610 kg a 260 km/h, 830 kg a 440 km/h', '28 m']) await expect(ficha.getByText(t, { exact: true })).toBeVisible()
  await expect(ficha.getByRole('link', { name: 'ficha del One:1' })).toHaveAttribute('href', /koenigsegg\.com/)
  await expect(page.getByRole('contentinfo')).toContainText('No es una página de Koenigsegg')
  await expect(page.getByRole('contentinfo').getByRole('link', { name: /BY-NC-SA/ })).toBeVisible()
})

test('el tono se elige con teclado y cambia la sala', async ({ page }) => {
  await page.goto('/#tono')
  const sala = page.locator('.sala')
  const before = await sala.evaluate((e) => getComputedStyle(e).backgroundColor)
  await page.getByRole('radio', { name: 'Plata' }).focus()
  await page.keyboard.press('ArrowRight')
  await expect(sala).toHaveAttribute('data-pintura', 'grafito')
  await expect.poll(() => sala.evaluate((e) => getComputedStyle(e).backgroundColor)).not.toBe(before)
})

test('componentes React Bits: SplitText, CountUp y Magnet', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('One:1')
  const cta = page.getByRole('link', { name: 'Ver la ficha técnica' })
  const x0 = (await cta.boundingBox())!
  await page.mouse.move(x0.x + x0.width + 20, x0.y + x0.height / 2)
  await expect.poll(async () => (await cta.boundingBox())!.x).toBeGreaterThan(x0.x + 2)
  await seekShot(page, 2)
  await expect(page.locator('[data-caption] .sr-only').filter({ hasText: /^[\d.]+$/ })).toHaveText(['10', '20', '1.360', '1.360', '830'])
})

test('movimiento reducido: sin film anclado, con todo el contenido', async ({ browser }) => {
  const page = await (await browser.newContext({ reducedMotion: 'reduce' })).newPage()
  await page.goto('http://127.0.0.1:4327/')
  await expect(page.locator('[data-film=still]')).toBeVisible()
  await expect(page.locator('canvas')).toHaveCount(0)
  for (const t of ['Un caballo por cada kilo.', 'Solo hay siete.']) await expect(page.getByRole('heading', { name: t })).toBeVisible()
  await expect(page.locator('[data-film] .sr-only').filter({ hasText: /^[\d.]+$/ })).toHaveText(['10', '20', '1.360', '1.360', '830'])
})

test('teclado: enlace de salto y foco visible', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Saltar al contenido' })).toBeFocused()
  await page.keyboard.press('Tab')
  const outline = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle)
  expect(outline).toBe('solid')
})

for (const paint of ['Plata', 'Grafito', 'Naranja'])
  for (const width of [390, 1366])
    test(`axe WCAG AA: ${paint} a ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 820 })
      await page.goto('/')
      await revealAll(page)
      await page.getByRole('radio', { name: paint }).check({ force: true })
      await page.waitForTimeout(1300)
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([])
    })
