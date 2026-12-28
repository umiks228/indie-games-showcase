import { GAMES } from '../data/games.js';
import { formatDate, getInitials, plural } from '../utils/format.js';
import { Stars } from './Stars.jsx';

const AVATAR_STYLES = [
  'bg-acid text-ink',
  'bg-tangerine text-ink',
  'bg-lilac text-ink',
  'bg-cobalt text-paper',
];

const GAME_TITLES = new Map(GAMES.map((game) => [game.id, game.title]));

export function ReviewList({ reviews }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-xl font-extrabold uppercase leading-tight">
          Отзывы читателей
        </h3>
        <p className="font-mono text-[0.66rem] uppercase tracking-wider text-muted" role="status" aria-live="polite">
          {reviews.length} {plural(reviews.length, ['отзыв', 'отзыва', 'отзывов'])}
        </p>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Ваши отзывы появляются в начале списка. Демонстрационные записи помечены значком «пример».
      </p>

      {reviews.length === 0 ? (
        <p className="mt-5 rounded-2xl border-2 border-dashed border-ink/40 bg-[#FBF8F0]/70 p-6 text-sm text-muted">
          Отзывов пока нет — станьте первым!
        </p>
      ) : (
        <ul className="mt-5 flex flex-col gap-4">
          {reviews.map((review, index) => {
            const gameTitle = GAME_TITLES.get(review.gameId);
            const avatarStyle = AVATAR_STYLES[index % AVATAR_STYLES.length];
            return (
              <li key={review.id}>
                <article className="card-sticker p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink font-display text-sm font-bold ${avatarStyle}`}
                        aria-hidden="true"
                      >
                        {getInitials(review.name)}
                      </span>
                      <div className="min-w-0">
                        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-bold leading-tight">
                          <span className="break-words">{review.name}</span>
                          {review.isSeed ? (
                            <span className="rounded-full border border-ink/40 px-2 py-0.5 font-mono text-[0.58rem] font-semibold uppercase tracking-wider text-muted">
                              пример
                            </span>
                          ) : null}
                        </p>
                        <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-wider text-muted">
                          <time dateTime={review.createdAt}>{formatDate(review.createdAt)}</time>
                        </p>
                      </div>
                    </div>
                    <Stars value={review.rating} size={16} className="shrink-0 pt-1" />
                  </div>

                  <p className="mt-3.5 break-words text-sm leading-relaxed text-ink/85">{review.text}</p>

                  {gameTitle ? (
                    <p className="mt-3.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-acid px-2.5 py-1 font-mono text-[0.6rem] font-bold uppercase leading-none tracking-wider">
                        <span aria-hidden="true">★</span>
                        {gameTitle}
                      </span>
                    </p>
                  ) : null}
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
