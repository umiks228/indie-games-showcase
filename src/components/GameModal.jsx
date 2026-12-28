import { useCallback } from 'react';
import { CircleAlert, ExternalLink, X } from 'lucide-react';
import { GameImage } from './GameImage.jsx';
import { useBodyScrollLock, useFocusTrap } from '../hooks/useFocusTrap.js';
import { formatNumber } from '../utils/format.js';

const MIN_FIELDS = [
  ['os', 'ОС'],
  ['cpu', 'Процессор'],
  ['ram', 'ОЗУ'],
  ['gpu', 'Видеокарта'],
  ['storage', 'Накопитель'],
];

/**
 * Модальное окно с подробностями игры.
 * Доступность: role="dialog", aria-modal, Escape, клик по подложке,
 * удержание фокуса внутри окна и возврат фокуса на кнопку-триггер.
 */
export function GameModal({ game, onClose }) {
  useBodyScrollLock(Boolean(game));

  const handleEscape = useCallback(() => {
    onClose();
  }, [onClose]);

  const dialogRef = useFocusTrap(Boolean(game), handleEscape);

  if (!game) return null;

  const min = game.requirements.minimum;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-[60] flex items-end justify-center bg-ink/75 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`game-modal-title-${game.id}`}
        tabIndex={-1}
        className="animate-sheet-in relative flex max-h-[93dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border-2 border-ink bg-paper shadow-[8px_8px_0_0_#D9FF43] sm:animate-modal-in sm:rounded-3xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть окно с описанием игры"
          className="absolute right-3 top-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-sticker transition-colors hover:bg-acid"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="overflow-y-auto overscroll-contain">
          <GameImage
            game={game}
            sizes="(min-width: 640px) 672px, 100vw"
            loading="eager"
            className="aspect-[616/353] w-full border-b-2 border-ink object-cover"
          />

          <div className="p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border-2 border-ink bg-acid px-2.5 py-1 font-mono text-[0.62rem] font-bold uppercase leading-none tracking-wider">
                {game.genreLabel}
              </span>
              <span className="rounded-full border-2 border-ink bg-[#FBF8F0] px-2.5 py-1 font-mono text-[0.62rem] font-bold leading-none tracking-wider">
                {game.releaseDate}
              </span>
              {game.genres.map((genre) => (
                <span
                  key={genre}
                  className="rounded-full border border-ink/30 px-2.5 py-1 font-mono text-[0.62rem] uppercase leading-none tracking-wider text-ink/75"
                >
                  {genre}
                </span>
              ))}
            </div>

            <h2
              id={`game-modal-title-${game.id}`}
              className="mt-3 font-display text-2xl font-extrabold uppercase leading-tight sm:text-3xl"
            >
              {game.title}
            </h2>

            <dl className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
              <div className="flex flex-wrap gap-x-1.5">
                <dt className="pt-0.5 font-mono text-[0.62rem] uppercase tracking-wider text-muted">Разработчик:</dt>
                <dd className="font-semibold">{game.developer}</dd>
              </div>
              <div className="flex flex-wrap gap-x-1.5">
                <dt className="pt-0.5 font-mono text-[0.62rem] uppercase tracking-wider text-muted">Издатель:</dt>
                <dd className="font-semibold">{game.publisher}</dd>
              </div>
            </dl>

            <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/90">{game.description}</p>

            <div className="mt-5 rounded-2xl border-2 border-ink bg-white/70 p-4">
              <p className="kicker text-[#B3261E]">Почему в подборке</p>
              <p className="mt-2 text-sm font-medium leading-relaxed">{game.why}</p>
            </div>

            <dl className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
              <div className="rounded-xl border-2 border-ink bg-[#FBF8F0] p-3">
                <dt className="kicker text-muted">Цена в Steam</dt>
                <dd className="mt-1.5 font-display text-lg font-bold leading-none">{game.price}</dd>
              </div>
              <div className="rounded-xl border-2 border-ink bg-[#FBF8F0] p-3">
                <dt className="kicker text-muted">Отзывов в Steam</dt>
                <dd className="mt-1.5 font-display text-lg font-bold leading-none">
                  {formatNumber(game.steamReviews)}
                </dd>
              </div>
              <div className="rounded-xl border-2 border-ink bg-[#FBF8F0] p-3">
                <dt className="kicker text-muted">Metacritic</dt>
                <dd className="mt-1.5 font-display text-lg font-bold leading-none">
                  {game.metacritic ?? '—'}
                  {game.metacritic === null ? <span className="sr-only">оценки нет</span> : null}
                </dd>
              </div>
            </dl>

            <div className="mt-6">
              <h3 className="kicker text-muted">Минимальные требования</h3>
              <dl className="mt-3 divide-y-2 divide-ink/10 rounded-2xl border-2 border-ink bg-[#FBF8F0] text-sm">
                {MIN_FIELDS.map(([key, label]) => (
                  <div key={key} className="grid grid-cols-[6.25rem_1fr] gap-3 px-4 py-2.5 sm:grid-cols-[7.5rem_1fr]">
                    <dt className="pt-0.5 font-mono text-[0.62rem] uppercase tracking-wider text-muted">
                      {label}
                    </dt>
                    <dd className="font-medium leading-snug">{min[key] ?? '—'}</dd>
                  </div>
                ))}
              </dl>
              <a href="#requirements" onClick={onClose} className="link-underline mt-3 inline-flex text-sm font-semibold">
                Сравнить все требования в таблице
              </a>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
              <a
                href={game.steamUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary flex-1"
              >
                Открыть в Steam
                <ExternalLink size={16} aria-hidden="true" />
                <span className="sr-only">(откроется в новой вкладке)</span>
              </a>
              <button type="button" onClick={onClose} className="btn btn-outline sm:flex-none">
                Закрыть
              </button>
            </div>

            <p className="mt-4 flex items-start gap-1.5 text-xs leading-relaxed text-muted">
              <CircleAlert size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
              Цена и требования — по данным Steam Store API на 28.12.2026; цена в Steam может меняться.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
