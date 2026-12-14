// Verify a deploy: screenshots at scroll positions, plus console errors and hydration warnings.
// usage: node scripts/verify.mjs <url> <outPrefix> <width> <height> [fractions...]
import puppeteer from 'puppeteer-core';
const [url, prefix, w, h, ...fr] = process.argv.slice(2);
const fracs = (fr.length ? fr : ['0', '0.5', '1']).map(Number);
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--autoplay-policy=no-user-gesture-required', '--hide-scrollbars'],
});
const page = await browser.newPage();
await page.setViewport({ width: +w, height: +h, deviceScaleFactor: 1 });
const problems = [];
page.on('console', m => { const t = m.text(); if (m.type() === 'error' || /hydrat|Warning:/i.test(t)) problems.push(m.type() + ': ' + t.slice(0, 300)); });
page.on('pageerror', e => problems.push('pageerror: ' + String(e).slice(0, 300)));
page.on('requestfailed', r => problems.push('requestfailed: ' + r.url().slice(0, 120)));
await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
await new Promise(r => setTimeout(r, 4000));
for (const f of fracs) {
  await page.evaluate(ff => window.scrollTo(0, Math.round((document.documentElement.scrollHeight - innerHeight) * ff)), f);
  await new Promise(r => setTimeout(r, 2500));
  await page.screenshot({ path: `${prefix}_${w}_${Math.round(f * 100)}.png` });
}
console.log(JSON.stringify({ problems: problems.slice(0, 12), count: problems.length }, null, 1));
await browser.close();
