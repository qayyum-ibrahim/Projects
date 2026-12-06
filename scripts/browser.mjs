// Shared browser launcher for the screenshot and check scripts.
// macOS 12 cannot run the newest Playwright browsers, so use installed Chrome first,
// then the cached Playwright Chromium.
import os from 'node:os'
import path from 'node:path'
import fs from 'node:fs'
import { chromium } from 'playwright'

const CACHED = path.join(
  os.homedir(),
  'Library/Caches/ms-playwright/chromium-1223/chrome-mac-x64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
)

export async function launch() {
  try {
    return await chromium.launch({ channel: 'chrome' })
  } catch {
    if (fs.existsSync(CACHED)) return chromium.launch({ executablePath: CACHED })
    return chromium.launch()
  }
}

// Scroll the whole page so lazy images and on-scroll animations load, then go back to the top.
export async function settle(page) {
  await page.evaluate(async () => {
    const step = Math.max(200, Math.floor(window.innerHeight * 0.6))
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 120))
    }
    window.scrollTo(0, 0)
    await document.fonts.ready
  })
  await page.waitForLoadState('networkidle').catch(() => {})
  await page.waitForTimeout(600)
}
