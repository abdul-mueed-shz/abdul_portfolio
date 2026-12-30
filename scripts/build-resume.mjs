// Prints resume/resume.html to the public PDF: node scripts/build-resume.mjs [out.pdf]
import { pathToFileURL } from 'node:url'
import path from 'node:path'
import puppeteer from 'puppeteer-core'

const out = process.argv[2] || 'public/Abdul_Mueed_Resume.pdf'
const chromePath = process.env.CHROME_PATH || (process.platform === 'win32' ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : '/usr/bin/google-chrome')
const browser = await puppeteer.launch({ executablePath: chromePath, headless: true })
const page = await browser.newPage()
await page.goto(pathToFileURL(path.resolve('resume/resume.html')).href)
await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true, tagged: true })
await browser.close()
console.log('wrote', out)
