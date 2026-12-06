#!/usr/bin/env node
// QA pass used by /build reviewers.
// Usage: node scripts/check-site.mjs <base-url> <out-dir> [route ...] [--widths=360,768,1280]
// For each route and width: HTTP status, console errors, failed requests (except images),
// sideways overflow, and a full-page screenshot <out-dir>/<route>-<width>.png.
// Prints a JSON report and exits 1 if any route has a hard problem.
import fs from 'node:fs'
import path from 'node:path'
import { launch, settle } from './browser.mjs'

const args = process.argv.slice(2)
const pos = args.filter((a) => !a.startsWith('--'))
const [base, outDir, ...routesArg] = pos
const widths = (args.find((a) => a.startsWith('--widths=')) || '--widths=360,768,1280').split('=')[1].split(',').map(Number)
if (!base || !outDir) {
  console.error('Usage: node scripts/check-site.mjs <base-url> <out-dir> [route ...] [--widths=360,768,1280]')
  process.exit(1)
}
const routes = routesArg.length ? routesArg : ['/']
fs.mkdirSync(outDir, { recursive: true })

const report = []
let failed = false
const browser = await launch()
try {
  for (const width of widths) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
    for (const route of routes) {
      const page = await context.newPage()
      const errors = []
      const badRequests = []
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
      page.on('pageerror', (e) => errors.push(String(e)))
      page.on('response', (r) => {
        if (r.status() >= 400 && r.request().resourceType() !== 'image' && !r.url().endsWith('/favicon.ico')) badRequests.push(`${r.status()} ${r.url()}`)
      })
      const url = new URL(route, base).href
      let status = 0
      try {
        const res = await page.goto(url, { waitUntil: 'load', timeout: 60000 })
        status = res ? res.status() : 0
        await settle(page)
      } catch (e) {
        errors.push(`navigation: ${e.message.split('\n')[0]}`)
      }
      const overflow = await page
        .evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
        .catch(() => 0)
      const name = `${route.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'home'}-${width}.png`
      await page.screenshot({ path: path.join(outDir, name), fullPage: true }).catch(() => {})
      const item = { route, width, status, overflowPx: overflow, consoleErrors: errors, badRequests, screenshot: path.join(outDir, name) }
      if (status >= 400 || status === 0 || errors.length || badRequests.length || overflow > 1) failed = true
      report.push(item)
      await page.close()
    }
    await context.close()
  }
} finally {
  await browser.close()
}
console.log(JSON.stringify(report, null, 2))
process.exit(failed ? 1 : 0)
