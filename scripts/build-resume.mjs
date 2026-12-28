// Prints resume/resume.html to the public PDF: node scripts/build-resume.mjs [out.pdf]
import { pathToFileURL } from 'node:url'
import path from 'node:path'
import puppeteer from 'puppeteer-core'

const out = process.argv[2] || 'public/Syed_Ali_Haider_Abedi_Resume.pdf'
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
const page = await browser.newPage()
await page.goto(pathToFileURL(path.resolve('resume/resume.html')).href)
await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true, tagged: true })
await browser.close()
console.log('wrote', out)
