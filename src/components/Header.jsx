import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { LogoMark } from './Logo.jsx';
import { useBodyScrollLock } from '../hooks/useFocusTrap.js';

const NAV_ITEMS = [
  { href: '#catalog', label: 'Каталог', index: '01' },
  { href: '#requirements', label: 'Требования', index: '02' },
  { href: '#reviews', label: 'Отзывы', index: '03' },
];

function Logo({ onClick }) {
  return (
    <a
      href="#top"
      onClick={onClick}
      className="inline-flex items-center gap-2.5 rounded-full py-1 pr-2 font-display text-base font-extrabold leading-none tracking-tight sm:text-lg"
    >
      <LogoMark size={34} className="shrink-0" />
      <span>ИНДИ-ПОЛКА</span>
      <span className="hidden rounded-full border-2 border-ink px-2 py-1 font-mono text-[0.6rem] font-bold uppercase leading-none tracking-[0.14em] xl:inline-block">
        вып. 18
      </span>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const closeRef = useRef(null);

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return undefined;

    closeRef.current?.focus();

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open]);

  const closeMenu = (restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  };

  return (
    <>
      {/* Верхняя информационная строка */}
      <div className="bg-ink text-paper">
        <div className="shell flex h-9 items-center justify-between gap-4 overflow-hidden">
          <p className="truncate font-mono text-[0.62rem] uppercase tracking-[0.16em] sm:text-[0.68rem]">
            Тема 18 · Витрина независимых инди-игр
          </p>
          <p className="hidden shrink-0 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-acid sm:block">
            8 релизов · личная библиотека Steam
          </p>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper/95 backdrop-blur">
        <div className="shell flex h-16 items-center justify-between gap-3 lg:h-[4.5rem]">
          <Logo />

          <nav aria-label="Основная навигация" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:bg-acid"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href="#catalog" className="btn btn-acid hidden min-h-[2.5rem] px-4 py-2 text-xs sm:inline-flex">
              Смотреть игры
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink transition-colors hover:bg-acid lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Меню сайта"
          className="fixed inset-0 z-50 flex flex-col bg-paper lg:hidden"
        >
          <div className="shell flex h-16 shrink-0 items-center justify-between border-b-2 border-ink">
            <Logo onClick={() => closeMenu(false)} />
            <button
              ref={closeRef}
              type="button"
              onClick={() => closeMenu()}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-acid text-ink"
              aria-label="Закрыть меню"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Мобильная навигация" className="shell flex-1 overflow-y-auto py-8">
            <ul className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => closeMenu(false)}
                    className="flex items-baseline gap-4 rounded-2xl border-2 border-ink bg-[#FBF8F0] px-5 py-4 font-display text-2xl font-bold leading-none shadow-sticker transition-transform hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <span className="font-mono text-xs font-semibold tracking-[0.16em] text-tangerine">{item.index}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-8 max-w-xs text-sm leading-relaxed text-muted">
              Восемь независимых игр из личной библиотеки Steam: карточки релизов, системные требования и отзывы.
            </p>
          </nav>
        </div>
      ) : null}
    </>
  );
}
