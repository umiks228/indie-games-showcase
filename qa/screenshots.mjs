import { chromium, firefox } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

// Скриншоты страницы в 360 / 768 / 1280 / 1440 px в Chrome, Edge и Firefox.
// Запуск (из корня проекта, при работающем `npm run preview`):
//   node qa/screenshots.mjs
// Требуется установленный playwright (npm i -D playwright && npx playwright install firefox).
const URL = process.env.QA_URL ?? 'http://127.0.0.1:4173/';
const OUT = 'docs/qa/screenshots';
fs.mkdirSync(OUT, { recursive: true });

const VIEWPORTS = [
  ['360', 360, 780],
  ['768', 768, 1024],
  ['1280', 1280, 900],
  ['1440', 1440, 900],
];

const engines = {
  chrome: () => chromium.launch({ channel: 'chrome' }),
  msedge: () => chromium.launch({ channel: 'msedge' }),
  firefox: () => firefox.launch(),
};

const report = [];
for (const [engine, launch] of Object.entries(engines)) {
  const browser = await launch();
  for (const [name, width, height] of VIEWPORTS) {
    const ctx = await browser.newContext({ viewport: { width, height }, locale: 'ru-RU' });
    const page = await ctx.newPage();
    const consoleErrors = [];
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
    page.on('pageerror', (e) => consoleErrors.push(e.message));
    await page.goto(URL, { waitUntil: 'networkidle' });
    // Прокручиваем к каждой картинке, чтобы сработал lazy loading, и ждём её загрузки.
    const total = await page.locator('img').count();
    for (let i = 0; i < total; i++) {
      const img = page.locator('img').nth(i);
      await img.scrollIntoViewIfNeeded().catch(() => {});
      await page.waitForTimeout(80);
    }
    await page.waitForLoadState('networkidle');
    await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 15000 }).catch(() => {});
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);

    const metrics = await page.evaluate(() => {
      const imgs = [...document.images];
      const avif = imgs.filter((i) => i.currentSrc.endsWith('.avif')).length;
      const webp = imgs.filter((i) => i.currentSrc.endsWith('.webp')).length;
      const lazy = imgs.filter((i) => i.loading === 'lazy').length;
      const pictures = document.querySelectorAll('picture').length;
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        height: document.documentElement.scrollHeight,
        images: imgs.length,
        broken: imgs.filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => i.currentSrc),
        avif, webp, lazy, pictures,
        h1: document.querySelectorAll('h1').length,
        overflowNodes: [...document.querySelectorAll('body *')].filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1 && getComputedStyle(el).position !== 'fixed').length,
      };
    });

    const file = engine === 'chrome' ? `${name}-full.png` : `${engine}-${name}-full.png`;
    if (engine === 'chrome' || name === '1280') {
      await page.screenshot({ path: path.join(OUT, file), fullPage: true });
    }
    report.push({ engine, viewport: name, ...metrics, consoleErrors });
    console.log(`${engine} ${name}: noHScroll=${metrics.scrollWidth <= metrics.innerWidth} H=${metrics.height} imgs=${metrics.images} broken=${metrics.broken.length} avif=${metrics.avif} webp=${metrics.webp} lazy=${metrics.lazy} errors=${consoleErrors.length}`);
    await ctx.close();
  }
  await browser.close();
}
fs.writeFileSync('docs/qa/screenshots-report.json', JSON.stringify(report, null, 2));
