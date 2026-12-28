/** Русская форма множественного числа: plural(3, ['игра', 'игры', 'игр']) → 'игры'. */
export function plural(n, forms) {
  const abs = Math.abs(n) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return forms[2];
  if (last > 1 && last < 5) return forms[1];
  if (last === 1) return forms[0];
  return forms[2];
}

/** 914209 → «914 тыс.»; 1250000 → «1,3 млн». Нужно для счётчика отзывов Steam. */
export function formatReviews(count) {
  if (!Number.isFinite(count) || count <= 0) return '—';
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(1).replace('.', ',')} млн`;
  }
  if (count >= 100_000) {
    return `${Math.round(count / 1000)} тыс.`;
  }
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace('.', ',').replace(',0', '')} тыс.`;
  }
  return String(count);
}

/** 323245 → «323 245» (неразрывные пробелы для русской типографики). */
export function formatNumber(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
}

/** Фамилия/имя → инициалы для аватара отзыва. */
export function getInitials(name) {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

/** Дата отзыва в формате «28 декабря 2026». */
export function formatDate(isoDate) {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
