#!/usr/bin/env node
/**
 * Снимок данных Steam Store API для восьми игр витрины.
 *
 * Запуск:  npm run data:steam
 * Результат: scripts/steam-snapshot.json — «сырые» карточки appdetails
 * (название, разработчик, издатель, даты, цена, отзывы, метакритик,
 * pc_requirements). Файл нужен, чтобы сверить или обновить src/data/games.js.
 *
 * Скрипт не участвует в сборке сайта и не ходит в сеть во время build.
 * Steam ограничивает частоту запросов, поэтому между ними пауза ~2,5 с.
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const APP_IDS = [413150, 391540, 219150, 268910, 588650, 383870, 3527290, 1229490];
const PAUSE_MS = 2500;
const OUT = join(dirname(fileURLToPath(import.meta.url)), 'steam-snapshot.json');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchApp(appid) {
  const url = `https://store.steampowered.com/api/appdetails?appids=${appid}&l=en&cc=us`;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const response = await fetch(url, { headers: { 'User-Agent': 'indie-polka-educational-project/1.0' } });
    if (response.ok) {
      const json = await response.json();
      const entry = json?.[String(appid)];
      if (entry?.success) return entry.data;
      throw new Error(`Steam вернул success=false для ${appid}`);
    }
    if (response.status === 429 && attempt < 3) {
      await sleep(PAUSE_MS * attempt * 2);
      continue;
    }
    throw new Error(`HTTP ${response.status} для ${appid}`);
  }
  return null;
}

const snapshot = {
  fetchedAt: new Date().toISOString(),
  source: 'https://store.steampowered.com/api/appdetails?appids=<id>&l=en&cc=us',
  apps: {},
};

for (const appid of APP_IDS) {
  try {
    const data = await fetchApp(appid);
    snapshot.apps[appid] = data;
    const price = data.price_overview?.final_formatted ?? (data.is_free ? 'free' : '—');
    console.log(`${appid}  ${data.name}  |  ${price}  |  recs: ${data.recommendations?.total ?? '—'}`);
  } catch (error) {
    console.error(`${appid}  ошибка: ${error.message}`);
    process.exitCode = 1;
  }
  await sleep(PAUSE_MS);
}

await writeFile(OUT, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
console.log(`\nСохранено: ${OUT}`);
