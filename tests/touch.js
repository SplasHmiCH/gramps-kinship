import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'

const browser = await chromium.connectOverCDP(process.env.CDP_URL)
const page = await browser.newPage({
  hasTouch: true,
  isMobile: true,
  viewport: { width: 390, height: 780 },
})
try {
  await page.goto(
    process.env.DEMO_URL || new URL('../demo.html', import.meta.url).href,
  )
  await page.locator('.focus .quick').waitFor()
  await page.waitForTimeout(300)
  const cdp = await page.context().newCDPSession(page)
  async function touch(type, ...touchPoints) {
    await cdp.send('Input.dispatchTouchEvent', { type, touchPoints })
    // Chromium can coalesce movement until the next frame.
    if (type === 'touchMove')
      await page.waitForFunction(
        (points) => {
          const active = [
            ...document.querySelector('kinship-tree').pointers.values(),
          ]
          return points.every((p) =>
            active.some((q) => Math.hypot(q.x - p.x, q.y - p.y) < 1),
          )
        },
        touchPoints,
        { timeout: 3000 },
      )
  }
  const read = () =>
    page.locator('kinship-tree').evaluate((t) => {
      const b = t.canvas.getBoundingClientRect()
      return {
        x: t.x + b.left,
        y: t.y + b.top,
        z: t.z,
        root: t.root,
        dialog: !!t.d,
        count: t.pointers.size,
      }
    })
  const center = async (selector, id) => {
    const b = await page.locator(selector).boundingBox()
    return {
      x: Math.round(b.x + b.width / 2),
      y: Math.round(b.y + b.height / 2),
      id,
    }
  }
  const a = await center('.focus .person', 1)
  const b = await center('.focus .quick', 2)
  const start = await read()
  await touch('touchStart', a, b)
  const left = { ...a, x: a.x - 50, y: a.y - 10 }
  const right = { ...b, x: b.x + 20, y: b.y + 20 }
  await touch('touchMove', left, right)
  const big = await read()
  const dist = (u, v) => Math.hypot(u.x - v.x, u.y - v.y)
  const near = (x, y) => assert(Math.abs(x - y) < 0.1, x + ' != ' + y)
  assert(big.z > start.z)
  near(big.z, (start.z * dist(left, right)) / dist(a, b))
  for (const k of ['x', 'y']) {
    near(
      ((a[k] + b[k]) / 2 - start[k]) / start.z,
      ((left[k] + right[k]) / 2 - big[k]) / big.z,
    )
  }
  await touch('touchMove', a, b)
  const back = await read()
  for (const k of ['x', 'y', 'z']) near(back[k], start[k])
  await touch('touchEnd')
  const end = await read()
  assert.equal(end.count, 0)
  assert.equal(end.root, start.root)
  assert.equal(end.dialog, false)
  await touch('touchStart', a, b)
  await touch('touchMove', left, right)
  await touch('touchCancel')
  assert.equal((await read()).count, 0)
  const current = await center('.focus .person', 1)
  await touch('touchStart', current)
  await touch('touchMove', { ...current, x: current.x - 30 })
  await touch('touchEnd')
  near((await read()).x, big.x - 30)
  const card = await center('.focus .person', 1)
  await cdp.send('Input.dispatchMouseEvent', {
    type: 'mouseWheel',
    modifiers: 2,
    x: card.x,
    y: card.y,
    deltaX: 0,
    deltaY: -12,
  })
  await page.waitForFunction(
    (z) => document.querySelector('kinship-tree').z > z,
    big.z,
    { timeout: 3000 },
  )
  assert.equal(await page.evaluate(() => visualViewport.scale), 1)
  await page.locator('.focus .quick').tap()
  await page.locator('dialog').waitFor()
  console.log(
    'Pinch out/in, moving midpoint, cancellation, pan, trackpad zoom and tap passed',
  )
} finally {
  await page.context().close()
  await browser.close()
}
