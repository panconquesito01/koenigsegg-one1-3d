// Laboratorio: Lighthouse sobre el build de producción servido en local. Mediana de 3 pasadas por perfil.
import fs from 'node:fs'
import * as chromeLauncher from 'chrome-launcher'
import lighthouse, { desktopConfig } from 'lighthouse'
import { chromium } from '@playwright/test'
fs.mkdirSync('lighthouse', { recursive: true })
const chrome = await chromeLauncher.launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless=new'] })
const summary = []
try {
  for (const [name, config] of [['mobile', undefined], ['desktop', desktopConfig]]) {
    const runs = []
    for (let i = 0; i < 3; i++) runs.push(await lighthouse(process.argv[2] ?? 'http://127.0.0.1:4327/', { port: chrome.port, output: ['json', 'html'] }, config))
    runs.sort((a, b) => a.lhr.categories.performance.score - b.lhr.categories.performance.score)
    const { lhr, report } = runs[1]
    fs.writeFileSync(`lighthouse/${name}.json`, report[0]); fs.writeFileSync(`lighthouse/${name}.html`, report[1])
    summary.push({ name, runs: runs.map((r) => Math.round(r.lhr.categories.performance.score * 100)), ...Object.fromEntries(Object.entries(lhr.categories).map(([k, v]) => [k, Math.round(v.score * 100)])), LCP: lhr.audits['largest-contentful-paint'].displayValue, FCP: lhr.audits['first-contentful-paint'].displayValue, TBT: lhr.audits['total-blocking-time'].displayValue, CLS: lhr.audits['cumulative-layout-shift'].displayValue, KB: Math.round(lhr.audits['total-byte-weight'].numericValue / 1024), failing: Object.values(lhr.audits).filter((a) => a.score !== null && a.score < 0.9 && ['binary', 'metricSavings'].includes(a.scoreDisplayMode)).map((a) => a.id), throttling: lhr.configSettings.throttlingMethod, version: lhr.lighthouseVersion })
  }
} finally { try { chrome.kill() } catch { /* Windows puede bloquear el perfil temporal */ } }
fs.writeFileSync('lighthouse/summary.json', JSON.stringify(summary, null, 2)); console.log(JSON.stringify(summary))
process.exit(0)
