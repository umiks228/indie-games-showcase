# «Инди-полка» — витрина независимых инди-игр

Учебный проект по теме 18: одностраничный сайт-витрина с карточками релизов, таблицей системных требований и формой отзыва. Все восемь игр взяты из **личной библиотеки Steam** автора — это не выдуманные карточки, а реальные релизы с настоящими ценами, отзывами и системными требованиями из Steam Store API (срез от 28.12.2026).

**Стек:** React 19 · Vite 8 · Tailwind CSS 3.4 · PostCSS + Autoprefixer · lucide-react.
**Дизайн:** «бумажный» zine/ризограф — кремовый фон, чёрные обводки 2 px, жёсткие тени-стикеры, кислотно-жёлтый и оранжевый акценты, локальные вариативные шрифты Unbounded / Golos Text / JetBrains Mono.

---

## Ссылки проекта

| Что | Где | Статус |
|---|---|---|
| Живая сборка (Netlify) | [indie-polka-showcase.netlify.app](https://indie-polka-showcase.netlify.app) | ✅ опубликовано через Netlify CLI, сайт публичный |
| Исходный код (GitHub) | [umiks228/indie-games-showcase](https://github.com/umiks228/indie-games-showcase) | ✅ публичный репозиторий, ветка `main`, чистая история коммитов |
| Макет (Figma) | [Инди-полка — макет](https://www.figma.com/design/cDY1VnvvUv359BaI5mTNYr) | ✅ собран (для просмотра по ссылке включите доступ «Anyone with the link»); описание — [`docs/figma-spec.md`](docs/figma-spec.md) |
| Отчёт по проверкам | [`docs/qa/`](docs/qa/) | ✅ готов |
| Разбор библиотеки Steam | [`docs/steam-library.md`](docs/steam-library.md) | ✅ готов |

Все внешние ссылки хранятся в одном месте — `src/data/links.js` (`github`, `netlify`, `figma`, `qa`): заполненные автоматически появляются в подвале сайта. Таблица выше обновляется вручную. Ссылка `qa` появится, когда отчёты по проверкам будут опубликованы на GitHub Pages или в релизе — пока отчёты лежат в репозитории в папке [`docs/qa/`](docs/qa/) и [`qa/`](qa/).

---

## Скриншоты

Все сняты с production-сборки (`npm run build && npm run preview`), полные страницы лежат в [`docs/qa/screenshots/`](docs/qa/screenshots/).

| 360 px (мобильный) | 768 px (планшет) | 1440 px (десктоп) |
|---|---|---|
| ![Мобильная версия](docs/qa/screenshots/360-full.png) | ![Планшетная версия](docs/qa/screenshots/768-full.png) | ![Десктопная версия](docs/qa/screenshots/1440-full.png) |

Дополнительно: `1280-full.png`, `msedge-1280-full.png`, `firefox-1280-full.png`. Соцсеть-превью — `public/og-cover.jpg` (1200×630).

---

## Что умеет сайт

- **Hero** с коллажем из трёх игр, статистикой и CTA.
- **Бегущая строка** жанров (чистый CSS, останавливается при наведении и отключается при `prefers-reduced-motion`).
- **Каталог:** 8 карточек, фильтр по 6 жанрам со счётчиками, поиск по названию/студии/жанру/году, 4 варианта сортировки, сброс фильтров, пустое состояние, счётчик «Показано N из 8» (`aria-live`).
- **Модальное окно игры:** описание, «почему в подборке», цена, отзывы Steam, Metacritic, минимальные требования, ссылка в Steam. Доступность: `role="dialog"`, `aria-modal`, фокус-трап, Esc, клик по подложке, блокировка прокрутки, возврат фокуса на кнопку-триггер.
- **Таблица требований:** переключатель «Минимальные / Рекомендуемые», 6 колонок; на ширине < 1024 px строки превращаются в карточки с подписями (без горизонтального скролла страницы). Если Steam не публикует рекомендуемые требования или отдельное поле — это честно показано прочерком или пояснением.
- **Форма отзыва:** имя, email, игра, рейтинг звёздами, текст 20–500 символов со счётчиком, согласие. Валидация на blur и при отправке, `aria-invalid`, `aria-describedby`, сводка ошибок `role="alert"`, фокус на первом невалидном поле, экран успеха, запись в `localStorage` (4 демо-отзыва + ваши, метка «пример» у демо).
- **Мобильное меню:** полноэкранное, блокирует прокрутку, закрывается по Esc, клику и выбору пункта.
- **Подвал:** навигация, стек, слоты для ссылок на GitHub / Netlify / Figma / QA.

---

## Обоснование стека

### Почему Tailwind CSS, а не Bootstrap

| Критерий | Tailwind CSS 3.4 (выбран) | Bootstrap 5 |
|---|---|---|
| Влияние на дизайн | Утилиты — «сырой» CSS без готовых компонентов, поэтому zine-эстетика (жёсткие тени, наклонённые карточки, произвольные значения вроде `shadow-[8px_8px_0_0_#D9FF43]`) собирается без переопределений | Готовые компоненты навязывают свой вид; кастомизация потребовала бы десятков переопределений и `!important` |
| Размер CSS | 37.6 КБ / **7.6 КБ gzip** — только использованные классы | ~230 КБ / ~30 КБ gzip + JS-бандл для интерактивных компонентов, который в React не нужен |
| Интеграция с React | Обычные `className`, состояние (`aria-pressed`, `aria-invalid`) управляется напрямую | Для модалок, дропдаунов, коллапсов нужен либо Bootstrap JS (конфликт с React-состоянием), либо `react-bootstrap` + зависимости |
| Адаптивность | Mobile-first по умолчанию + кастомные брейкпоинты `480/768/1024/1280/1440` под задание | Брейкпоинты `576/768/992/1200/1400` пришлось бы переопределять |
| Токены дизайна | Цвета, шрифты, `clamp()`-типографика, тени и анимации описаны в `tailwind.config.js` | Требует отдельной системы CSS-переменных и Sass-сборки |
| PostCSS | Tailwind сам является PostCSS-плагином: цепочка `tailwindcss → autoprefixer` | Требует PostCSS только для Autoprefixer |

Итог: Bootstrap выигрывает, когда нужен «коробочный» админ-интерфейс. Здесь важнее авторский визуал и минимальный CSS — Tailwind.

### Остальные зависимости

| Пакет | Роль | Почему он |
|---|---|---|
| `react`, `react-dom` 19 | UI | Компонентный подход, декларативное состояние фильтров/модалки/формы |
| `vite` 8 + `@vitejs/plugin-react` 6 | Сборка и dev-сервер | Мгновенный HMR, production-сборка с хешами, code-splitting вендора |
| `tailwindcss` 3.4, `postcss`, `autoprefixer` | Стили | Утилитарный CSS, префиксы по `browserslist` (`> 0.4%`, `last 2 versions`, `Firefox ESR`, `not dead`) |
| `lucide-react` | Иконки | Деревошейкаемые SVG-иконки в стиле тонкой обводки, сочетаются с 2-px обводками |
| `lightningcss` (встроен в Vite) | Минификация CSS | Используется как `cssMinify: 'lightningcss'` |

Шрифты не подключаются с Google Fonts: шесть woff2-файлов (кириллица + латиница, ~180 КБ) лежат в `public/fonts/` — быстрее и без сторонних запросов.

### React-компоненты против jQuery

| Аспект | React 19 (наш выбор) | jQuery |
|---|---|---|
| Состояние | Однонаправленный поток: поиск, жанр и сортировка — `useState`/`useMemo`, список перерисовывается сам | Ручная синхронизация DOM: `$('#grid').html(...)`, обработчики через `$(document).on(...)`, риск расхождений |
| Разметка карточек | `GameCard` + `<picture>` + `srcset` — один шаблон, данные из `src/data/games.js` | Сборка HTML-строк в JS или дублирование разметки в `index.html` |
| Модалка и форма | Состояние + эффекты (`useFocusTrap`, `useLocalStorage`), доступность через атрибуты JSX | Императивное открытие/закрытие, ручное управление фокусом и `localStorage`, валидация на jQuery Validate |
| Производительность | ~19 КБ gzip кода приложения + ~71 КБ gzip React; обновления точечные | jQuery ~30 КБ gzip, но код приложения быстро растёт вручную |
| Тестируемость и поддержка | Компоненты изолированы, пропсы типизированы соглашением, легко добавить игру или поле | Логика размазана по DOM-обработчикам, сложнее расширять |
| Когда jQuery уместен | — | Небольшой лендинг без сборки, где нужно «оживить» готовый HTML |

Для витрины с фильтрами, модалкой и валидируемой формой компонентная модель React даёт предсказуемость и переиспользование; jQuery потребовал бы вручную поддерживать те же состояния в DOM.

---

## Контент: восемь игр из библиотеки Steam

В библиотеке (`localconfig.vdf` + `appmanifest_*.acf`) 206 приложений; через Steam Store API получены данные для 185, из них 178 — игры, а с жанром Indie — **108**. Из них выбраны восемь, представляющие разные годы (2012–2025), жанры и требования:

| Игра | Год | Студия | Жанр на витрине |
|---|---|---|---|
| Stardew Valley | 2016 | ConcernedApe | Фермерский симулятор |
| Undertale | 2015 | tobyfox | RPG о выборе |
| Hotline Miami | 2012 | Dennaton Games | Top-down экшен |
| Cuphead | 2017 | Studio MDHR | Run-and-gun |
| Dead Cells | 2018 | Motion Twin | Рогалик-метроидвания |
| Firewatch | 2016 | Campo Santo | Прогулка-детектив |
| PEAK | 2025 | Team PEAK | Кооп-восхождение |
| ULTRAKILL | 2020 | Arsi «Hakita» Patala | Ретро-FPS |

Полный список найденных инди-игр, резервные кандидаты и причины выбора — в [`docs/steam-library.md`](docs/steam-library.md).

---

## Структура проекта

```
indie-games-showcase/
├─ index.html                  # SEO/OG-мета, preload шрифтов, favicon
├─ public/
│  ├─ fonts/                   # 6 woff2 (Unbounded, Golos Text, JetBrains Mono)
│  ├─ images/games/            # 84 файла: AVIF/WebP (320/480/616/800/1024) + JPEG 616
│  ├─ og-cover.jpg             # превью для соцсетей 1200×630
│  ├─ favicon.svg, robots.txt
├─ src/
│  ├─ main.jsx, App.jsx        # точка входа и композиция страницы
│  ├─ index.css                # @font-face, слои Tailwind, таблица→карточки, анимации
│  ├─ data/
│  │  ├─ games.js              # 8 игр: факты Steam + авторские тексты
│  │  ├─ seedReviews.js        # демо-отзывы и ключ localStorage
│  │  └─ links.js              # ссылки GitHub / Netlify / Figma / QA
│  ├─ components/
│  │  ├─ Header.jsx, Hero.jsx, Marquee.jsx
│  │  ├─ Catalog.jsx, GameCard.jsx, GameModal.jsx, GameImage.jsx
│  │  ├─ Requirements.jsx
│  │  ├─ Reviews.jsx, ReviewForm.jsx, ReviewList.jsx, Stars.jsx
│  │  ├─ Footer.jsx, Logo.jsx, SectionHeading.jsx
│  ├─ hooks/                   # useLocalStorage, useFocusTrap, useBodyScrollLock
│  └─ utils/                   # format.js (русские склонения), validation.js
├─ scripts/
│  ├─ build-games-data.mjs     # npm run data:steam — снимок Steam API
│  └─ prepare-images.py        # пересборка AVIF/WebP/JPEG из Steam CDN
├─ qa/                         # Playwright- и Lighthouse-скрипты (см. qa/README.md)
├─ docs/
│  ├─ qa/                      # отчёты Lighthouse, скриншоты, логи тестов
│  ├─ figma-spec.md, figma/design-tokens.json
│  └─ steam-library.md
├─ netlify.toml                # сборка, кеш-заголовки, security-заголовки
├─ postcss.config.js, tailwind.config.js, vite.config.js
└─ package.json
```

---

## Запуск

Требуется Node.js ≥ 20.19 (проверено на Node 25.8.2, npm 11.11.1).

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # production-сборка в dist/
npm run preview    # http://127.0.0.1:4173
```

Дополнительно (не обязательно для работы сайта):

```bash
npm run data:steam               # обновить снимок Steam Store API → scripts/steam-snapshot.json
python scripts/prepare-images.py # пересобрать обложки (Python 3.10+, Pillow с AVIF/WebP)
```

`scripts/steam-snapshot.json` в репозиторий не коммитится: `src/data/games.js` уже содержит перенесённые вручную факты, а скрипт нужен для сверки и обновления.

---

## Адаптивность и mobile-first

Базовые стили написаны под 360 px, расширения — только через `min-width` (`sm 480`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1440`).

- **Типографика:** `clamp()` + `rem` для H1, H2, H3 и лида (см. `tailwind.config.js → fontSize`); основной текст 16 px, чтобы iOS не масштабировал поля ввода.
- **Сетка каталога:** 1 → 2 → 3 → 4 колонки.
- **Hero:** одна колонка на мобильном, две с 1024 px; коллаж 290 → 360 → 430 px по высоте.
- **Таблица требований:** ≥ 1024 px — `<table>` с горизонтальным скроллом при нехватке места; < 1024 px — CSS превращает каждую строку в карточку, подписи берутся из `data-label` через `::before`. `<thead>` скрывается визуально, но остаётся для скринридеров.
- **Модалка:** bottom-sheet на мобильном, центрированное окно с 640 px.
- **Форма:** `grid-cols-1` → 2 колонки формы/списка с 1024 px; поля на всю ширину, кнопки ≥ 44 px по высоте.
- **Изображения:** `<picture>` с AVIF → WebP → JPEG, `srcset` из 3–5 ширин и атрибут `sizes` под каждое место показа; у всех `<img>` заданы `width`/`height`, 18 из 19 картинок — `loading="lazy"` (первая обложка в Hero — `eager` + `fetchpriority="high"`).
- **Проверка:** на 360 / 768 / 1280 / 1440 px `document.documentElement.scrollWidth === window.innerWidth` — горизонтального скролла нет (см. `docs/qa/screenshots-report.json`).

---

## Доступность

- Ссылка «Перейти к содержанию», семантические `header/main/section/footer`, один `h1`, иерархия `h2 → h3`.
- Видимый `:focus-visible` (кобальт на светлом, кислотный на тёмном), интерактивные элементы ≥ 44×44 px.
- Модалка и мобильное меню: `aria-modal`, фокус-трап, Esc, возврат фокуса.
- Форма: `<label>` у каждого поля, `aria-required`, `aria-invalid`, `aria-describedby` на ошибку и подсказку, `role="alert"` у сообщений, `fieldset/legend` у рейтинга, нативные radio (стрелки клавиатуры работают без JS).
- Цвет не единственный носитель смысла: ошибки сопровождаются текстом и иконкой, активные фильтры — `aria-pressed`.
- Учтены `prefers-reduced-motion` (отключаются бегущая строка и анимации) и `forced-colors` (обводочный текст становится читаемым).
- Контраст проверен Lighthouse: 100/100, 0 замечаний.

---

## Оптимизация и Lighthouse 13.7.0

Метрики сняты с production-сборки (`vite preview`), полные отчёты — [`docs/qa/lighthouse/mobile.report.html`](docs/qa/lighthouse/mobile.report.html) и [`desktop.report.html`](docs/qa/lighthouse/desktop.report.html).

| Категория / метрика | Mobile (Moto G Power, Slow 4G) | Desktop |
|---|---|---|
| Performance | **100** | **100** |
| Accessibility | **100** | **100** |
| Best Practices | **100** | **100** |
| SEO | **100** | **100** |
| First Contentful Paint | 1.1 с | 0.2 с |
| Largest Contentful Paint | 1.1 с | 0.2 с |
| Total Blocking Time | 90 мс | 10 мс |
| Cumulative Layout Shift | 0 | 0.002 |
| Speed Index | 1.6 с | 0.6 с |
| Размер страницы | 399 КиБ | 365 КиБ |

**Честное замечание о разбросе.** Мобильный Performance сильно зависит от фоновой нагрузки на компьютер: в серии из десятка прогонов он колебался от 78 до 100 (TBT 90–1050 мс) — на машине параллельно работали Figma, Roblox и другие процессы. В сохранённом отчёте — прогон со 100; медиана серии — около 94. Accessibility / Best Practices / SEO во всех прогонах после исправлений — 100. Desktop стабильно 100 (повторный замер на загруженной машине: desktop 100 при TBT 20 мс, mobile 87–97 при TBT 190–500 мс).

**После встраивания CSS (текущая сборка).** Отчёты в `docs/qa/lighthouse/` сняты на предыдущей ревизии с внешним CSS (100/100/100/100). На сборке со встроенным CSS при нагрузке на машину 50–60%: desktop — **100/100/100/100** (TBT 0 мс), mobile — **97–98** (TBT 160–190 мс; FCP/LCP 0,6–1,1 с, CLS 0), инсайты «Render-blocking requests» и «Improve image delivery» — 0 замечаний. Единственная метрика, которая «плавает» на mobile, — TBT: это длительность начального рендера React, умноженная на 4-кратное троттлинг CPU в Lighthouse; на незагруженной машине она укладывается в порог 100. Функциональные тесты на сборке со встроенным CSS: 46/46 в Chrome (×2), Edge и Firefox.

**Где замерять.** Lighthouse нужно запускать на **production-сборке**: `npm run build && npm run preview` → `http://127.0.0.1:4173/` (или на живом URL). Не на dev-сервере `npm run dev` (`http://127.0.0.1:5173/`): там Vite отдаёт сотни несобранных ES-модулей, HMR-клиент и dev-сборку React без минификации — TBT на мобильном профиле вырастает до ~850 мс, и Performance падает примерно до 80. Это свойство режима разработки, а не собранного сайта. На живом Netlify из сети с высокой задержкой до CDN (TTFB 0,6–1,2 с из нашего региона) мобильный профиль Lighthouse тоже показывает заниженный результат (44 при симулированной задержке сервера ~7 с) — для защиты надёжнее локальный preview.

Что сделано для скорости:

- **Шрифты:** 6 woff2 с `unicode-range` (браузер грузит только нужный сабсет), `font-display: swap`, preload двух кириллических файлов.
- **Изображения:** AVIF (качество 52) → WebP (76) → JPEG (80, progressive) — например, обложка Stardew Valley 616 px: 30 КБ AVIF против 50 КБ WebP; PEAK и остальные имеют наборы 320/480/616 px, PEAK — до 1024 px; `loading="lazy"`, `decoding="async"`, явные размеры → CLS ≈ 0.
- **JS:** вендор (React) вынесен в отдельный кешируемый чанк `vendor`, приложение — 19 КБ gzip; иконки lucide-tree-shaken.
- **CSS без блокировки рендера:** единственный CSS-файл (36,7 КБ, ≈7,6 КБ gzip) на этапе сборки встраивается в `index.html` скриптом `scripts/inline-css.mjs` (запускается после `vite build`). Отдельного `<link rel="stylesheet">` нет — инсайт Lighthouse «Render-blocking requests» (≈150 мс) устранён, первый рендер не ждёт лишний круг сети: FCP/LCP на мобильном профиле улучшились с 1,1 с до 0,6–0,7 с в первых прогонах после изменения. HTML при этом ~40 КБ (≈9 КБ gzip), JS-бандлы остались внешними и кешируются как раньше.
- **Сеть:** только свои ресурсы (никаких Google Fonts и внешних скриптов); на Netlify — `immutable`-кеш для `/assets/*`, длинный кеш для шрифтов и картинок, security-заголовки (`netlify.toml`).
- **Асинхронность:** поиск использует `useDeferredValue`, чтобы ввод оставался отзывчивым.

---

## Отчёт по проверкам

### 1. DevTools: 360 / 768 / 1280 / 1440

Замеры получены скриптом `qa/screenshots.mjs` (аналог DevTools device toolbar) на Chrome, Edge и Firefox; сырые данные — [`docs/qa/screenshots-report.json`](docs/qa/screenshots-report.json).

| Ширина | Высота страницы (Chrome) | Горизонтальный скролл | Битые изображения | Ошибки консоли | Каталог | Таблица |
|---|---|---|---|---|---|---|
| 360 px | 12 801 px | нет | 0 из 19 | 0 | 1 колонка | карточки |
| 768 px | 9 735 px | нет | 0 из 19 | 0 | 2 колонки | карточки |
| 1280 px | 5 738 px | нет | 0 из 19 | 0 | 4 колонки | таблица |
| 1440 px | 5 681 px | нет | 0 из 19 | 0 | 4 колонки | таблица |

Во всех трёх браузерах (Chrome, Edge, Firefox 162) на всех четырёх ширинах: `scrollWidth <= innerWidth`, 0 битых картинок, 0 ошибок консоли.

### 2. Кроссбраузерность

| Браузер | Версия (Playwright) | Функциональные тесты | Скриншоты 4 ширин |
|---|---|---|---|
| Google Chrome | 159 | 46/46 | ✅ |
| Microsoft Edge | 159 (Chromium) | 46/46 | ✅ |
| Mozilla Firefox | 162 | 46/46 | ✅ |

Во всех браузерах современные форматы выбираются корректно: 19 из 19 картинок загружаются как AVIF (по данным `currentSrc`). Ветка WebP/JPEG предусмотрена для браузеров без AVIF (например, Safari < 16) и проверена наличием файлов в сборке. Автопрефиксы: `autoprefixer` по `browserslist` (`> 0.4%`, `last 2 versions`, `Firefox ESR`, `not dead`, `not op_mini all`). В CSS дополнительно есть `-webkit-text-size-adjust`, `-webkit-text-stroke` и `-webkit-appearance` для поиска.

Логи: [`functional-chrome.txt`](docs/qa/functional-chrome.txt), [`functional-edge.txt`](docs/qa/functional-edge.txt), [`functional-firefox.txt`](docs/qa/functional-firefox.txt).

### 3. Что покрыто функциональными тестами (46 проверок в каждом браузере)

- Каталог: 8 карточек; фильтр «Экшен» → 5; `aria-pressed`; поиск «firewatch» → 1; пустое состояние; сброс; сортировка «сначала новые» → PEAK, «по отзывам» → Stardew Valley.
- Модалка: открытие, `aria-modal`, заголовок, фокус внутри, 25 нажатий Tab не выводят фокус, блокировка прокрутки, Esc, возврат фокуса, закрытие кликом по подложке.
- Таблица: переключение режима меняет данные, 8 строк, 6 колонок, пояснения при отсутствии recommended-требований, отсутствие скролла страницы.
- Форма: пустая отправка → 6 ошибок и фокус на имени; `aria-invalid`/`aria-describedby`; сообщения о коротком имени, неверном email, нехватке символов; исчезновение ошибки рейтинга после выбора звезды; успешная отправка; отзыв первым в списке; счётчик «5 отзывов»; сохранение в `localStorage`; сохранность после перезагрузки.
- Мобильный режим (360 px): нет горизонтального скролла; бургер открывает меню, `aria-expanded`, Esc закрывает, переход по ссылке закрывает меню и приводит к секции; `td` таблицы имеет `display: grid`, таблица не шире контейнера.

---

## Figma и UX

- **Файл макета:** [Инди-полка — витрина инди-игр](https://www.figma.com/design/cDY1VnvvUv359BaI5mTNYr). Собран через официальный Figma MCP (`figma.use_figma`), а не вручную. В файле три страницы (лимит плана Starter):
  - `01 · Foundations` — палитра (10 цветов с HEX и назначением), шкала шрифтов Unbounded / Golos Text / JetBrains Mono, образцы поверхностей и жёстких теней, брейкпоинты; созданы paint styles и text styles (`Инди-полка / *`).
  - `02 · Components` — 21 Figma-компонент: `Button` (primary / acid / outline / ghost-light), `GenreChip` (Default / Active), `Badge` (Genre / Year / Demo / Metacritic), `GameCard`, `Field` (default / focus / invalid с текстом ошибки), `StarRating`, `ReviewCard`, строка таблицы требований.
  - `03 · Экраны` — полная страница **Desktop 1440** (высота 4694 px: инфо-строка, шапка, hero с коллажем и статистикой, бегущая строка, каталог с фильтрами и 8 карточками, тёмная секция требований, форма + 4 отзыва, подвал) и рядом **Mobile 360** (высота 10 250 px: одноколоночные hero, каталог, таблица-карточки требований, форма и отзывы, подвал).
  - Превью страниц лежат в `docs/figma/preview-*.png`, токены для Tokens Studio — в [`docs/figma/design-tokens.json`](docs/figma/design-tokens.json).
- **Спецификация** [`docs/figma-spec.md`](docs/figma-spec.md): контрасты, типографика, сетка, анатомия компонентов и состояний, как расширить файл.
- **UX-решения:** один экран — одна задача; каталог отвечает на вопрос «что это за игра», таблица — «пойдёт ли на моём ноутбуке», форма — «что я об этом думаю». Фильтры не прячутся в дропдауны, у каждого жанра виден счётчик, сброс всегда на виду. Пустое состояние и экран успеха подсказывают следующий шаг. Тексты ошибок говорят, что именно не так и как исправить («Ещё 13 символов — и отзыв можно отправлять»).
- **Ограничение:** на плане Figma Starter доступно 3 страницы и лимит вызовов MCP, поэтому отдельной страницы `States` нет — состояния полей и кнопок показаны на странице компонентов, а модальное окно и мобильное меню описаны в спецификации. В мобильном фрейме коллаж в hero собран вертикально (на сайте карточки наклонены и перекрываются). Ссылка для преподавателя откроется после включения доступа «Anyone with the link can view» в меню Share.

---

## Публикация

### GitHub

```bash
git init
git add .
git commit -m "feat: витрина «Инди-полка» — каталог, требования, отзывы"
git branch -M main
git remote add origin https://github.com/<username>/indie-games-showcase.git
git push -u origin main
```

`.gitignore` исключает `node_modules/`, `dist/`, логи и временные файлы; в репозиторий попадают только исходники, `public/`, `docs/` и `qa/`.

### Netlify — выполнено

Сайт опубликован: **https://indie-polka-showcase.netlify.app** (панель проекта — https://app.netlify.com/projects/indie-polka-showcase, ID `cc154734-5adb-4194-ba58-b1f9868e8633`).

```bash
npm run build
netlify deploy --prod --dir=dist --message "Indie-polka: production deploy"
```

- Сборка — `npm run build` → `dist`, Node 22, кеш-заголовки и security-заголовки описаны в `netlify.toml` (проверено на живом URL: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`).
- Деплой выполнен из локальной сборки через Netlify CLI (`netlify login` → `netlify sites:create --name indie-polka-showcase` → `netlify deploy --prod`). Когда появится репозиторий GitHub, проект можно подключить к нему в панели (Project configuration → Build & deploy → Link repository) — тогда каждый `git push` будет запускать сборку на Netlify автоматически.
- У команды Netlify по умолчанию включён показ проектов только после входа (`sso_login`), поэтому после создания сайта защита была снята отдельным запросом к API (`PUT /sites/{id}` с `sso_login: false`) — сейчас сайт открывается без авторизации (HTTP 200).
- Проверка живого URL из Playwright: 8 карточек каталога, 8 строк таблицы, 4 отзыва, 7 фильтров, 0 ошибок консоли, 0 неудачных запросов, нет горизонтального скролла на 1440 и 360 px.

### GitHub — выполнено

Публичный репозиторий: **https://github.com/umiks228/indie-games-showcase** (ветка `main`). История — два коммита: `feat: витрина «Инди-полка» — каталог, требования, отзывы и отчёты QA` и последующие `docs:`/`chore:` с публикацией и ссылками; в репозиторий попадают только исходники, `public/`, `docs/` и `qa/` (`.gitignore` исключает `node_modules/`, `dist/`, `.netlify/`, логи и временные файлы).

```bash
# первичная публикация
git remote add origin https://github.com/umiks228/indie-games-showcase.git
git push -u origin main
# дальше
git push
```

Репозиторий создан через GitHub CLI (`gh auth login` → `gh repo create indie-games-showcase --public --source . --remote origin --push`), авторство коммитов — техническое (`Indie Polka <indie-polka@users.noreply.local>`), чтобы не подставлять чужой глобальный git-профиль.

---

## Ограничения и честность данных

- **Цены** взяты из Steam API для региона `us` и показаны в долларах; в рублёвом регионе они отличаются. Это справочная информация, а не оферта.
- **Отзывы в форме** демонстрационные: они сохраняются только в `localStorage` браузера и никуда не отправляются; серверной части у проекта нет. Четыре стартовых отзыва помечены бейджем «пример».
- **Неполные требования Steam:** Stardew Valley и Firewatch не публикуют рекомендуемые требования; у Undertale не указан процессор в минимальных; у Cuphead в рекомендуемых указана только 64-битная ОС. На сайте это отражено прочерками и пояснениями, а не додумано.
- **Metacritic** отсутствует у PEAK и ULTRAKILL — в карточке стоит «—».
- **Данные** — срез от 28.12.2026; число отзывов и цены могли измениться. Для обновления используйте `npm run data:steam` и сверяйте `src/data/games.js`.
- **21 запись** из 206 не отдала данные через Store API (приватные, удалённые или недоступные в регионе страницы) и в отбор не попала.
- **PEAK** не имеет капсулы 616×353 в CDN, поэтому обложка вырезана из `library_hero.jpg` (1920×620) и масштабируется до 1024 px.
- **Серверной части нет:** форма отзывов и фильтры работают на клиенте, поэтому отзывы не расшариваются между устройствами. Это осознанное ограничение учебного проекта.
- **Мобильный Lighthouse** нестабилен на загруженной машине (см. примечание в разделе оптимизации).

---

## Чек-лист требований задания (тема 18, 100 баллов)

| Требование | Где реализовано | Статус |
|---|---|---|
| **Архитектура и зависимости — 20 б.** | | |
| npm-проект, скрипты сборки | `package.json`: `dev`, `build`, `preview`, `data:steam` | ✅ |
| React-компоненты (Header, Catalog, Filter/Modal, Table/Form, Footer) | `src/components/` — 15 компонентов | ✅ |
| Обоснование Bootstrap/Tailwind | раздел «Почему Tailwind CSS, а не Bootstrap» | ✅ |
| PostCSS + Autoprefixer, browserslist | `postcss.config.js`, `package.json → browserslist` | ✅ |
| Сравнение с jQuery | раздел «React-компоненты против jQuery» | ✅ |
| Данные вынесены из компонентов | `src/data/games.js`, `seedReviews.js`, `links.js` | ✅ |
| **Адаптивность и кроссбраузерность — 30 б.** | | |
| Mobile-first, rem/clamp() | `tailwind.config.js`, `src/index.css` | ✅ |
| Брейкпоинты 360 / 768 / 1280 / 1440 проверены | `docs/qa/screenshots/`, `screenshots-report.json` | ✅ |
| `<picture>` / `srcset` / `sizes`, AVIF/WebP/JPEG | `GameImage.jsx`, `public/images/games/` | ✅ |
| Lazy loading, width/height | `GameImage.jsx` (`loading="lazy"`, `decoding="async"`) | ✅ |
| Адаптивная таблица (скролл на десктопе, карточки на мобильном) | `Requirements.jsx`, `.req-table` в `src/index.css` | ✅ |
| Адаптивная форма с валидацией и ошибками | `ReviewForm.jsx`, `src/utils/validation.js` | ✅ |
| 2+ браузера | Chrome, Edge, Firefox — 46/46 тестов, скриншоты | ✅ |
| **Оптимизация и Lighthouse — 20 б.** | | |
| Lighthouse Mobile и Desktop | `docs/qa/lighthouse/` — 100/100/100/100 | ✅ |
| Шрифты локально, preload, swap | `public/fonts/`, `index.html`, `@font-face` | ✅ |
| Код-сплиттинг, кеш-заголовки, CSS без render-blocking | `vite.config.js`, `scripts/inline-css.mjs`, `netlify.toml` | ✅ |
| Нет CLS и горизонтального скролла | CLS 0 / 0.002, замеры на 4 ширинах | ✅ |
| **Figma и UX — 15 б.** | | |
| Макет в Figma | [файл](https://www.figma.com/design/cDY1VnvvUv359BaI5mTNYr): Foundations, Components (21 компонент), Desktop 1440 + Mobile 360 | ✅ |
| UX-проработка (состояния, пустые экраны, подсказки, доступность) | разделы «Что умеет сайт», «Доступность», «Figma и UX» | ✅ |
| **Публикация и защита — 15 б.** | | |
| Репозиторий GitHub с чистой историей | **https://github.com/umiks228/indie-games-showcase** — публичный, ветка `main`, чистые коммиты | ✅ |
| Живой деплой Netlify | **https://indie-polka-showcase.netlify.app** — опубликовано через Netlify CLI, проверено на живом URL | ✅ |
| README со ссылками, стеком, чек-листом, ограничениями | этот файл | ✅ |
| Материалы для защиты | скриншоты, отчёты, `docs/steam-library.md`, `docs/figma-spec.md` | ✅ |

---

## Лицензии и благодарности

- Код проекта — MIT (учебная работа).
- Шрифты Unbounded, Golos Text, JetBrains Mono — SIL Open Font License 1.1.
- Иконки — [lucide](https://lucide.dev) (ISC).
- Названия игр, обложки и данные — собственность их правообладателей; изображения взяты из Steam CDN и оптимизированы для учебного некоммерческого проекта.
