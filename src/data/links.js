/**
 * Внешние ссылки проекта. Пустые значения не выводятся в подвале.
 * Заполняются после публикации репозитория, сборки и макета.
 */
export const PROJECT_LINKS = {
  github: '',
  netlify: '',
  figma: '',
  qa: '',
};

export const SOCIAL_LINKS = [
  { key: 'github', label: 'Исходный код на GitHub', external: true },
  { key: 'netlify', label: 'Живая сборка на Netlify', external: true },
  { key: 'figma', label: 'Макет в Figma', external: true },
  { key: 'qa', label: 'Отчёт по проверкам (QA)', external: false },
].filter((link) => Boolean(PROJECT_LINKS[link.key]));
