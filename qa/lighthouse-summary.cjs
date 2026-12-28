const fs = require('fs');
const path = require('path');
const dir = 'C:/Users/ASUS/indie-games-showcase/docs/qa/lighthouse';
for (const kind of ['mobile', 'desktop']) {
  const r = JSON.parse(fs.readFileSync(path.join(dir, `${kind}.report.json`), 'utf8'));
  console.log('==', kind, r.finalDisplayedUrl, r.fetchTime);
  for (const [k, v] of Object.entries(r.categories)) console.log('  ', k, Math.round(v.score * 100));
  const a = r.audits;
  for (const id of ['first-contentful-paint', 'largest-contentful-paint', 'total-blocking-time', 'cumulative-layout-shift', 'speed-index', 'total-byte-weight', 'unused-javascript', 'uses-responsive-images', 'modern-image-formats', 'uses-optimized-images', 'color-contrast', 'image-alt', 'button-name', 'link-name', 'document-title', 'meta-description', 'html-has-lang', 'font-display', 'offscreen-images']) {
    if (a[id]) {
      const items = a[id].score === 0 && a[id].details && a[id].details.items ? ' | items: ' + a[id].details.items.length : '';
      console.log('    ', id, '=', a[id].displayValue ?? a[id].score, items);
    }
  }
  const failed = Object.values(a).filter((x) => x.score !== null && x.score < 1 && !['informative', 'notApplicable', 'manual'].includes(x.scoreDisplayMode));
  console.log('  failed audits:', failed.map((x) => x.id + '(' + x.score + ')').join(', ') || 'none');
}
