# QA-скрипты

Скрипты использовались для проверки собранного сайта (`npm run build && npm run preview`, адрес `http://127.0.0.1:4173/`). Они не входят в бандл и не запускаются при сборке.

## Подготовка

```bash
npm i -D playwright          # или установить playwright в отдельной папке
npx playwright install firefox
```

Нужны установленные Google Chrome и Microsoft Edge (Playwright запускает их как `channel: 'chrome'` / `'msedge'`).

## Функциональные проверки — `functional.mjs`

```bash
node qa/functional.mjs                     # Chrome
QA_CHANNEL=msedge node qa/functional.mjs   # Edge
QA_ENGINE=firefox node qa/functional.mjs   # Firefox
```

46 проверок: каталог, фильтры и сортировка, пустое состояние, модальное окно (фокус, Tab, Esc, клик по подложке, возврат фокуса), переключение режима таблицы, валидация формы (пустая отправка, форматы, границы, рейтинг, успех, localStorage, перезагрузка), мобильное меню и таблица-карточки, отсутствие горизонтального скролла и ошибок в консоли.

Результаты: `docs/qa/functional-chrome.txt`, `functional-edge.txt`, `functional-firefox.txt` — во всех трёх браузерах **46/46**.

## Скриншоты и замеры — `screenshots.mjs`

```bash
node qa/screenshots.mjs
```

Снимает полные страницы в 360 / 768 / 1280 / 1440 px в Chrome (плюс 1280 px в Edge и Firefox), дожидается загрузки всех `loading="lazy"`-картинок, проверяет `scrollWidth <= innerWidth`, битые изображения и ошибки консоли. Результат — `docs/qa/screenshots/*.png` и `docs/qa/screenshots-report.json`.

## Lighthouse — `lighthouse-summary.cjs`

```bash
npm i -g lighthouse
lighthouse http://127.0.0.1:4173/ --output=json --output=html --output-path=docs/qa/lighthouse/mobile \
  --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless=new"
lighthouse http://127.0.0.1:4173/ --preset=desktop --output=json --output=html --output-path=docs/qa/lighthouse/desktop \
  --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless=new"
node qa/lighthouse-summary.cjs
```

Готовые отчёты лежат в `docs/qa/lighthouse/` и пересняты на текущей ревизии: mobile и desktop — 100/100/100/100 (TBT 70 и 0 мс, FCP/LCP 0,6 и 0,2 с). Сборка (`npm run build`) встраивает CSS в `index.html` через `scripts/inline-css.mjs`, а секции ниже первого экрана монтируются лениво (`LazySection`: при загрузке в DOM только шапка, Hero и слоты-заглушки) — это убрало основную часть TBT, которую давал style/layout всего документа. На загруженной машине mobile может колебаться 95–100 по TBT. В `functional.mjs` все проверки секций ниже первого экрана сначала прокручивают к секции и ждут её монтирования (`waitForFunction`), а поиск ждёт применения `useDeferredValue`.

> **Важно: только production-сборка.** Запускайте Lighthouse на `http://127.0.0.1:4173/` (`npm run build && npm run preview`) или на живом URL, но **не** на dev-сервере `http://127.0.0.1:5173/` (`npm run dev`). В dev-режиме Vite отдаёт сотни несобранных ES-модулей, HMR-клиент и React в dev-сборке без минификации: TBT на мобильном профиле вырастает до ~850 мс и Performance падает до ~80 — это особенность режима разработки, а не сайта. На загруженной машине мобильный балл плавает (87–100, TBT 190–500 мс), desktop стабильно 100. На живом Netlify из сети с высокой задержкой до CDN (TTFB 0,6–1,2 с) мобильный профиль тоже занижен из-за симуляции медленного соединения.
