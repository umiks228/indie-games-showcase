import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { LogoMark } from './Logo.jsx';
import { PROJECT_LINKS, SOCIAL_LINKS } from '../data/links.js';

const NAV_LINKS = [
  { href: '#catalog', label: 'Каталог игр' },
  { href: '#requirements', label: 'Системные требования' },
  { href: '#reviews', label: 'Отзывы' },
];

export function Footer() {
  return (
    <footer className="on-dark border-t-2 border-ink bg-ink text-paper">
      <div className="shell grid gap-10 py-12 md:grid-cols-[1.35fr_0.65fr_1fr] lg:py-16">
        <div>
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 rounded font-display text-lg font-extrabold leading-none"
            aria-label="Инди-полка — наверх"
          >
            <LogoMark size={38} />
            ИНДИ-ПОЛКА
          </a>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/70">
            Учебный проект по теме 18 «Витрина независимых инди-игр»: карточки релизов, таблица
            системных требований и форма отзыва. Все игры — из личной библиотеки Steam автора.
          </p>
          <p className="mt-4 font-mono text-[0.66rem] uppercase leading-relaxed tracking-[0.14em] text-paper/50">
            React 19 · Vite 8 · Tailwind CSS 3 · PostCSS + Autoprefixer
          </p>
        </div>

        <nav aria-label="Разделы сайта">
          <h2 className="kicker text-acid">Разделы</h2>
          <ul className="mt-4 space-y-2.5 text-sm font-semibold">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="rounded text-paper/80 transition-colors hover:text-acid">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="kicker text-acid">Материалы проекта</h2>
          {SOCIAL_LINKS.length > 0 ? (
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.key}>
                  <a
                    href={PROJECT_LINKS[link.key]}
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="inline-flex items-center gap-1.5 rounded text-paper/80 underline decoration-paper/30 underline-offset-4 transition-colors hover:text-acid"
                  >
                    {link.label}
                    {link.external ? <ArrowUpRight size={14} aria-hidden="true" /> : null}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-paper/60">
              Ссылки на репозиторий, живая сборка и макет появятся здесь после публикации проекта.
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-paper/15">
        <div className="shell flex flex-col gap-3 py-5 text-xs leading-relaxed text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 «Инди-полка». Названия игр и изображения принадлежат их правообладателям; обложки
            взяты из Steam CDN и оптимизированы для веба.
          </p>
          <a
            href="#top"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded font-semibold text-paper/80 transition-colors hover:text-acid sm:self-auto"
          >
            Наверх
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
