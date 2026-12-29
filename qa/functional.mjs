import { chromium, firefox } from 'playwright';

const URL = process.env.QA_URL ?? 'http://127.0.0.1:4173/';
const browser = process.env.QA_ENGINE === 'firefox' ? await firefox.launch() : await chromium.launch({ channel: process.env.QA_CHANNEL || 'chrome' });
const results = [];
const check = (name, cond, extra = '') => {
  results.push({ name, ok: Boolean(cond), extra });
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${extra ? ' — ' + extra : ''}`);
};

// ---------- Desktop: каталог, фильтры, сортировка, модалка ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'ru-RU' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(URL, { waitUntil: 'networkidle' });

  const cards = page.locator('#catalog article');
  // Нижние секции монтируются при приближении к вьюпорту (LazySection), поэтому сначала
  // прокручиваем к каталогу — как это делает пользователь.
  await page.locator('#catalog').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelectorAll('#catalog article').length === 8);
  check('каталог: 8 карточек', (await cards.count()) === 8, String(await cards.count()));

  // Фильтр по жанру
  await page.getByRole('button', { name: /^Экшен/ }).click();
  check('фильтр «Экшен» → 5 игр', (await cards.count()) === 5, String(await cards.count()));
  const pressed = await page.getByRole('button', { name: /^Экшен/ }).getAttribute('aria-pressed');
  check('активный фильтр aria-pressed=true', pressed === 'true');

  // Поиск
  await page.getByRole('button', { name: /^Все/ }).click();
  await page.locator('#catalog-search').fill('firewatch');
  // Поиск использует useDeferredValue: дожидаемся, пока React применит отложенное значение.
  await page.waitForFunction(() => document.querySelectorAll('#catalog article').length === 1);
  check('поиск «firewatch» → 1 карточка', (await cards.count()) === 1, String(await cards.count()));
  await page.locator('#catalog-search').fill('zzzz');
  await page.waitForFunction(() => document.querySelectorAll('#catalog article').length === 0);
  check('пустое состояние поиска', await page.getByText('Ничего не нашлось').isVisible());
  await page.getByRole('button', { name: 'Сбросить фильтры' }).last().click();
  await page.waitForFunction(() => document.querySelectorAll('#catalog article').length === 8);
  check('сброс фильтров → снова 8', (await cards.count()) === 8, String(await cards.count()));

  // Сортировка
  await page.locator('#catalog-sort').selectOption('year-desc');
  const firstTitle = await cards.first().locator('h3').innerText();
  check('сортировка «сначала новые» → PEAK первым', firstTitle === 'PEAK', firstTitle);
  await page.locator('#catalog-sort').selectOption('reviews');
  const firstByReviews = await cards.first().locator('h3').innerText();
  check('сортировка по отзывам → Stardew Valley первой', firstByReviews === 'Stardew Valley', firstByReviews);
  await page.locator('#catalog-sort').selectOption('curated');

  // Модальное окно
  const trigger = page.getByRole('button', { name: 'Подробнее об игре Undertale' });
  await trigger.focus();
  await trigger.click();
  const dialog = page.getByRole('dialog');
  check('модалка открылась', await dialog.isVisible());
  check('aria-modal=true', (await dialog.getAttribute('aria-modal')) === 'true');
  check('заголовок модалки Undertale', (await dialog.locator('h2').innerText()) === 'UNDERTALE');
  const focusInside = await page.evaluate(() => document.querySelector('[role="dialog"]').contains(document.activeElement));
  check('фокус внутри модалки при открытии', focusInside);
  // Tab удерживается в окне
  for (let i = 0; i < 25; i++) await page.keyboard.press('Tab');
  const stillInside = await page.evaluate(() => document.querySelector('[role="dialog"]').contains(document.activeElement));
  check('Tab не выходит за пределы модалки (25 нажатий)', stillInside);
  check('body scroll заблокирован', (await page.evaluate(() => getComputedStyle(document.body).overflow)) === 'hidden');
  await page.keyboard.press('Escape');
  check('Escape закрывает модалку', (await page.getByRole('dialog').count()) === 0);
  const focusBack = await page.evaluate(() => document.activeElement?.getAttribute('aria-label'));
  check('фокус вернулся на кнопку-триггер', focusBack === 'Подробнее об игре Undertale', String(focusBack));

  // Клик по подложке
  await page.getByRole('button', { name: 'Подробнее об игре Cuphead' }).click();
  await page.mouse.click(10, 10);
  check('клик по подложке закрывает модалку', (await page.getByRole('dialog').count()) === 0);

  // Требования: переключение режима (секция монтируется при прокрутке)
  await page.locator('#requirements').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelectorAll('#requirements tbody tr').length === 8);
  const table = page.locator('#requirements table');
  const minText = await table.innerText();
  await page.getByRole('button', { name: 'Рекомендуемые' }).click();
  const recText = await table.innerText();
  check('таблица: режим «Рекомендуемые» меняет содержимое', minText !== recText && recText.includes('Windows 11'));
  check('таблица: отмечено отсутствие rec-данных', recText.includes('Steam не публикует рекомендуемые требования') || recText.includes('остальные параметры не уточняются'));
  check('таблица: 8 строк', (await table.locator('tbody tr').count()) === 8, String(await table.locator('tbody tr').count()));
  check('таблица: 6 колонок в thead', (await table.locator('thead th').count()) === 6, String(await table.locator('thead th').count()));
  check('таблица: нет горизонтального скролла страницы', await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));

  // Форма: пустая отправка
  await page.locator('#reviews').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => !!document.querySelector('#reviews form'));
  await page.getByRole('button', { name: 'Опубликовать отзыв' }).click();
  const errorList = page.locator('#reviews .field-error');
  check('форма: пустая отправка → 6 ошибок', (await errorList.count()) === 6, String(await errorList.count()));
  check('форма: фокус на первом невалидном поле (имя)', (await page.evaluate(() => document.activeElement?.id)) === 'review-name');
  check('форма: aria-invalid=true у имени', (await page.locator('#review-name').getAttribute('aria-invalid')) === 'true');
  check('форма: aria-describedby указывает на ошибку', (await page.locator('#review-name').getAttribute('aria-describedby')) === 'review-name-error');
  check('форма: сводка ошибок с role=alert', (await page.locator('#reviews form [role="alert"]').first().innerText()).includes('осталось исправить 6'));

  // Заполняем невалидно
  await page.locator('#review-name').fill('А');
  await page.locator('#review-email').fill('not-an-email');
  await page.locator('#review-game').selectOption('cuphead');
  await page.locator('#review-text').fill('Коротко');
  await page.locator('#review-consent').check();
  const nameErr = await page.locator('#review-name-error').innerText();
  const emailErr = await page.locator('#review-email-error').innerText();
  const textErr = await page.locator('#review-text-error').innerText();
  check('имя: ошибка длины', nameErr.includes('минимум 2 символа'), nameErr);
  check('email: ошибка формата', emailErr.includes('name@example.com'), emailErr);
  check('текст: ошибка минимума с подсказкой', textErr.includes('символ'), textErr);

  // Рейтинг кликом: ошибка должна исчезнуть
  await page.locator('label.rating-option').nth(4).click();
  check('рейтинг: после клика ошибка исчезает', (await page.locator('#review-rating-error').count()) === 0);

  // Валидно
  await page.locator('#review-name').fill('Тестовый Пользователь');
  await page.locator('#review-email').fill('tester@example.com');
  await page.locator('#review-text').fill('Отличная подборка: удобно сравнивать требования и сразу видеть, какая игра подойдёт моему ноутбуку.');
  check('счётчик символов обновился', (await page.locator('#reviews form').innerText()).includes('/ 500'));
  await page.getByRole('button', { name: 'Опубликовать отзыв' }).click();
  const success = page.locator('#reviews [role="status"]').filter({ hasText: 'Отзыв опубликован' });
  check('форма: успешная отправка', await success.isVisible());
  check('список: отзыв появился первым', (await page.locator('#reviews ul li article').first().innerText()).includes('Тестовый Пользователь'));
  check('список: счётчик 5 отзывов', (await page.locator('#reviews').innerText()).toLowerCase().includes('5 отзывов'));
  check('localStorage: отзыв сохранён', await page.evaluate(() => JSON.parse(localStorage.getItem('indie-polka:reviews:v1') || '[]').length === 5));

  // Перезагрузка — отзыв на месте (после перезагрузки секция отзывов снова монтируется при прокрутке)
  await page.reload({ waitUntil: 'networkidle' });
  await page.locator('#reviews').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelectorAll('#reviews ul li article').length >= 5);
  check('после перезагрузки отзыв сохранился', (await page.locator('#reviews ul li article').first().innerText()).includes('Тестовый Пользователь'));

  check('нет ошибок в консоли', errors.length === 0, errors.slice(0, 3).join(' | '));
  await ctx.close();
}

// ---------- Mobile: меню, таблица-карточки ----------
{
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, locale: 'ru-RU', isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });

  check('мобильный: нет горизонтального скролла', await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  const burger = page.getByRole('button', { name: 'Открыть меню' });
  await burger.click();
  const menu = page.locator('#mobile-menu');
  check('меню открылось', await menu.isVisible());
  check('aria-expanded=true', (await page.locator('button[aria-controls="mobile-menu"]').first().getAttribute('aria-expanded')) === 'true');
  await page.keyboard.press('Escape');
  check('Escape закрывает меню', (await page.locator('#mobile-menu').count()) === 0);
  await burger.click();
  await page.locator('#mobile-menu').getByRole('link', { name: /Требования/ }).click();
  await page.waitForFunction(() => !!document.querySelector('#requirements table'));
  await page.waitForTimeout(3000);
  check('переход из меню закрывает его', (await page.locator('#mobile-menu').count()) === 0);
  const top = await page.evaluate(() => document.querySelector('#requirements').getBoundingClientRect().top);
  check('переход к секции «Требования»', Math.abs(top) < 140, String(Math.round(top)));

  const tdDisplay = await page.locator('#requirements tbody td').first().evaluate((el) => getComputedStyle(el).display);
  check('таблица на мобильном → карточки (td display:grid)', tdDisplay === 'grid', tdDisplay);
  check('таблица на мобильном: ширина не превышает контейнер', await page.locator('#requirements table').evaluate((el) => el.scrollWidth <= el.parentElement.clientWidth + 1));
  await ctx.close();
}

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\nИТОГО: ${results.length - failed.length}/${results.length} пройдено`);
if (failed.length) process.exitCode = 1;


