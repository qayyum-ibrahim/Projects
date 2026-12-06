#!/usr/bin/env node
// Full-page screenshot for a gallery card.
// Usage: node scripts/screenshot.mjs <url> <out.png> [--width=1440]
// Reduced motion is on so entrance animations do not leave blank sections.
import { launch, settle } from './browser.mjs'

const [url, out] = process.argv.slice(2).filter((a) => !a.startsWith('--'))
const width = Number((process.argv.find((a) => a.startsWith('--width=')) || '--width=1440').split('=')[1])
if (!url || !out) {
  console.error('Usage: node scripts/screenshot.mjs <url> <out.png> [--width=1440]')
  process.exit(1)
}

const browser = await launch()
try {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 })
  const page = await context.newPage()
  const res = await page.goto(url, { waitUntil: 'load', timeout: 60000 })
  if (!url.startsWith('file:') && (!res || !res.ok())) throw new Error(`HTTP ${res ? res.status() : 'no response'} for ${url}`)
  await settle(page)
  await page.screenshot({ path: out, fullPage: true })
  console.log(`saved ${out}`)
} finally {
  await browser.close()
}
