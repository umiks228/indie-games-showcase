import { ArrowUpRight } from 'lucide-react';
import { GameImage } from './GameImage.jsx';
import { formatReviews } from '../utils/format.js';

/**
 * Точные ширины слота карточки для srcset/sizes (совпадают с фактическим layout):
 * shell — отступы 16 / 24 / 40 px; сетка 1 колонка (<480), 2 (480–1023), 3 (1024–1279), 4 (≥1280);
 * gap 20 / 24 px, рамка карточки 2 px с каждой стороны.
 * Раньше стояло 92vw / 45vw / 30vw / 300px с переключением на 640 px, хотя сетка перестраивается
 * уже на 480 px: на ширинах 480–639 px оценка была завышена почти вдвое (≈92vw вместо ≈50vw),
 * и браузер зря скачивал 616 px вместо 320/480 (Lighthouse: «image larger than needed»).
 */
const CARD_SIZES =
  '(min-width: 1280px) calc((min(100vw, 1320px) - 168px) / 4), ' +
  '(min-width: 1024px) calc((100vw - 140px) / 3), ' +
  '(min-width: 480px) calc(50vw - 38px), ' +
  'calc(100vw - 36px)';

export function GameCard({ game, onOpen }) {
  return (
    <article className="card-sticker group flex h-full flex-col overflow-hidden hover:-translate-y-1 hover:shadow-sticker-lg">
      <div className="relative shrink-0">
        <GameImage
          game={game}
          sizes={CARD_SIZES}
          className="aspect-[616/353] w-full border-b-2 border-ink object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full border-2 border-ink bg-acid px-2.5 py-1 font-mono text-[0.62rem] font-bold uppercase leading-none tracking-wider">
          {game.genreLabel}
        </span>
        <span className="absolute right-3 top-3 rounded-full border-2 border-ink bg-ink px-2.5 py-1 font-mono text-[0.62rem] font-bold leading-none tracking-wider text-paper">
          {game.releaseYear}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-display text-lg font-bold leading-tight">{game.title}</h3>
        <p className="mt-1.5 font-mono text-[0.66rem] uppercase leading-snug tracking-wider text-muted">
          {game.developer}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-ink/80">{game.pitch}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`Жанры: ${game.genres.join(', ')}`}>
          {game.genres.map((genre) => (
            <li
              key={genre}
              className="rounded-md border border-ink/25 bg-paper px-2 py-0.5 text-xs font-medium leading-snug"
            >
              {genre}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-3 border-t-2 border-dashed border-ink/20 pt-4">
            <div>
              <p className="font-display text-base font-bold leading-none">{game.price}</p>
              <p className="mt-1.5 font-mono text-[0.6rem] uppercase leading-snug tracking-wider text-muted">
                в Steam · {formatReviews(game.steamReviews)} отзывов
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpen(game.id)}
              className="inline-flex min-h-[2.5rem] shrink-0 items-center justify-center gap-1.5 rounded-full border-2 border-ink bg-ink px-4 py-2 text-xs font-bold leading-none text-paper transition-colors hover:bg-cobalt focus-visible:outline-cobalt"
              aria-haspopup="dialog"
              aria-label={`Подробнее об игре ${game.title}`}
            >
              Подробнее
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
