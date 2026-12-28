/**
 * Пост-обработка production-сборки: встраивает единственный CSS-файл (≈8 КБ gzip)
 * прямо в dist/index.html вместо <link rel="stylesheet">.
 *
 * Зачем: стили нужны для первого рендера, поэтому отдельный <link> — это
 * render-blocking запрос (Lighthouse: «Render-blocking requests», ~150 мс).
 * Инлайн убирает лишний круг сети до первого рендера; JS-бандлы остаются
 * внешними и кешируются как раньше.
 *
 * Запускается автоматически после `vite build` (см. package.json → scripts.build).
 */
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const htmlPath = path.join(dist, 'index.html');

if (!fs.existsSync(htmlPath)) {
  console.error('[inline-css] dist/index.html не найден — сначала выполните vite build');
  process.exit(1);
}

let html = fs.readFileSync(htmlPath, 'utf8');
const linkRe = /<link\s+rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/;
const match = html.match(linkRe);

if (!match) {
  console.log('[inline-css] тег <link rel="stylesheet"> не найден — вероятно, CSS уже встроен');
  process.exit(0);
}

const cssRel = match[1];
const cssPath = path.join(dist, cssRel.replace(/^\//, ''));
const css = fs.readFileSync(cssPath, 'utf8').replace(/<\/style/gi, '<\\/style');

html = html.replace(linkRe, () => `<style>${css}</style>`);
fs.writeFileSync(htmlPath, html);
fs.rmSync(cssPath);

const kb = (Buffer.byteLength(css) / 1024).toFixed(1);
console.log(`[inline-css] ${cssRel} (${kb} КБ) встроен в index.html, отдельный файл удалён`);
