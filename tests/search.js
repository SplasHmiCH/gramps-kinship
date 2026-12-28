import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'

const browser = await chromium.connectOverCDP(process.env.CDP_URL)
const page = await browser.newPage({
  hasTouch: true,
  viewport: { width: 1240, height: 800 },
})
const tree = page.locator('kinship-tree')
const input = tree.locator('.search input')
const result = tree.locator('.search .matches button').nth(1)
const check = async () => {
  await page.waitForFunction(
    () =>
      document
        .querySelector('kinship-tree')
        .shadowRoot.querySelector('.focus b')?.textContent === 'Dev Mehta',
    null,
    { timeout: 3000 },
  )
  assert.equal(await input.inputValue(), '')
  assert.equal(await tree.locator('.node').count(), 8)
  assert.equal(await tree.locator('.matches').count(), 0)
  assert.equal(
    (await tree.locator('.modes button[aria-pressed=true]').textContent()).trim(),
    'Family',
  )
}
try {
  await page.goto(
    process.env.DEMO_URL || new URL('../demo.html', import.meta.url).href,
  )
  await tree.locator('.node.focus').waitFor()
  for (const action of ['click', 'blur', 'keyboard', 'tap']) {
    if (action === 'tap') {
      await page.setViewportSize({ width: 390, height: 780 })
      await page.waitForFunction(
        () => document.querySelector('kinship-tree').mobile,
      )
    }
    await tree.evaluate((t) => {
      t.mode = 'Ancestors'
      t.select(t.home)
    })
    await input.fill('Mehta')
    const box = await result.boundingBox()
    const x = box.x + 65,
      y = box.y + 18
    if (action === 'keyboard') {
      await input.press('ArrowDown')
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('Enter')
    } else if (action === 'tap') {
      await page.touchscreen.tap(x, y)
    } else {
      await page.mouse.move(x, y)
      await page.mouse.down()
      if (action === 'blur')
        await tree.evaluate((t) => t.shadowRoot.activeElement?.blur())
      await page.mouse.up()
    }
    await check()
    console.log(action, 'passed')
  }
  await tree.evaluate((t) => {
    t.select(t.home)
    const get = t.appState.apiGet
    const pause = new Promise((resolve) => (window.finishRefresh = resolve))
    t.appState = {
      ...t.appState,
      apiGet: async (url) => {
        await pause
        return get(url)
      },
    }
    window.refresh = t.load()
  })
  await input.fill('I0002')
  await input.press('Enter')
  await page.evaluate(async () => {
    window.finishRefresh()
    await window.refresh
  })
  await check()
  await input.fill('Mehta')
  await page.keyboard.press('Escape')
  assert.equal(await tree.locator('.matches').count(), 0)
  await input.fill('Mehta')
  await page.mouse.click(8, 8)
  assert.equal(await tree.locator('.matches').count(), 0)
  console.log('ID, delayed refresh, Escape and outside click passed')
} finally {
  await page.context().close()
  await browser.close()
}
