import { useCallback, useDeferredValue, useMemo, useRef, useState } from 'react';
import { ChevronDown, RotateCcw, Search, X } from 'lucide-react';
import { GAMES, GENRES, getGameById } from '../data/games.js';
import { GameCard } from './GameCard.jsx';
import { GameModal } from './GameModal.jsx';
import { SectionHeading } from './SectionHeading.jsx';

const ALL = 'Все';

const SORT_OPTIONS = [
  { value: 'curated', label: 'Как в подборке' },
  { value: 'year-desc', label: 'Сначала новые' },
  { value: 'title', label: 'По названию, А–Я' },
  { value: 'reviews', label: 'По отзывам в Steam' },
];

// Сколько игр в каждом жанре — считаем один раз при загрузке модуля.
const GENRE_FILTERS = [
  { genre: ALL, count: GAMES.length },
  ...GENRES.map((genre) => ({
    genre,
    count: GAMES.filter((game) => game.genres.includes(genre)).length,
  })).sort((a, b) => b.count - a.count),
];

const compareByTitle = new Intl.Collator('ru', { sensitivity: 'base' }).compare;

function filterAndSort(games, { query, genre, sort }) {
  const needle = query.trim().toLowerCase();

  const result = games.filter((game) => {
    const matchesGenre = genre === ALL || game.genres.includes(genre);
    if (!matchesGenre) return false;
    if (!needle) return true;

    const haystack = [game.title, game.developer, game.genreLabel, game.releaseYear, ...game.genres]
      .join(' ')
      .toLowerCase();
    return haystack.includes(needle);
  });

  if (sort === 'year-desc') result.sort((a, b) => b.releaseYear - a.releaseYear);
  else if (sort === 'title') result.sort((a, b) => compareByTitle(a.title, b.title));
  else if (sort === 'reviews') result.sort((a, b) => b.steamReviews - a.steamReviews);

  return result;
}

export function Catalog() {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState(ALL);
  const [sort, setSort] = useState('curated');
  const [selectedId, setSelectedId] = useState(null);

  // Ввод в поиск остаётся мгновенным, а тяжёлый список пересчитывается с низким приоритетом.
  const deferredQuery = useDeferredValue(query);
  const searchRef = useRef(null);

  const visibleGames = useMemo(
    () => filterAndSort(GAMES, { query: deferredQuery, genre, sort }),
    [deferredQuery, genre, sort],
  );

  const selectedGame = selectedId ? getGameById(selectedId) : null;

  const openGame = useCallback((id) => setSelectedId(id), []);
  const closeGame = useCallback(() => setSelectedId(null), []);

  const resetFilters = () => {
    setQuery('');
    setGenre(ALL);
    setSort('curated');
    searchRef.current?.focus();
  };

  const isFiltered = query.trim() !== '' || genre !== ALL || sort !== 'curated';

  return (
    <section id="catalog" aria-labelledby="catalog-title" className="border-b-2 border-ink bg-paper py-14 md:py-20">
      <div className="shell">
        <SectionHeading
          kicker="01 / Каталог релизов"
          titleId="catalog-title"
          title="Восемь независимых игр"
          description="Все игры — из личной библиотеки Steam. Фильтруйте по жанру, ищите по названию или студии и открывайте карточку, чтобы узнать подробности."
        />

        {/* Панель управления каталогом */}
        <div className="mt-8 flex flex-col gap-4 lg:mt-10 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Фильтр по жанрам"
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0"
          >
            {GENRE_FILTERS.map((item) => {
              const active = genre === item.genre;
              return (
                <button
                  key={item.genre}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setGenre(item.genre)}
                  className={`inline-flex min-h-[2.75rem] shrink-0 items-center gap-1.5 rounded-full border-2 border-ink px-4 py-2 text-sm font-bold leading-none transition-colors ${
                    active ? 'bg-ink text-paper' : 'bg-[#FBF8F0] text-ink hover:bg-acid'
                  }`}
                >
                  {item.genre}
                  <span className={`font-mono text-[0.66rem] font-semibold ${active ? 'text-acid' : 'text-muted'}`}>
                    {item.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative min-w-0 sm:flex-1 lg:w-64 lg:flex-none">
              <label htmlFor="catalog-search" className="sr-only">
                Поиск по названию, студии или жанру
              </label>
              <Search
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/60"
                aria-hidden="true"
              />
              <input
                ref={searchRef}
                id="catalog-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Игра, студия, жанр…"
                autoComplete="off"
                className="h-11 w-full rounded-full border-2 border-ink bg-white pl-11 pr-11 text-sm text-ink placeholder:text-muted/80"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    searchRef.current?.focus();
                  }}
                  aria-label="Очистить поиск"
                  className="absolute right-1.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink transition-colors hover:bg-acid"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <div className="relative">
              <label htmlFor="catalog-sort" className="sr-only">
                Сортировка игр
              </label>
              <select
                id="catalog-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="h-11 w-full appearance-none rounded-full border-2 border-ink bg-white pl-4 pr-10 text-sm font-semibold text-ink sm:w-auto"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Счётчик результатов + сброс */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p role="status" aria-live="polite" className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">
            {visibleGames.length === 0
              ? 'Ничего не найдено'
              : `Показано ${visibleGames.length} из ${GAMES.length}`}
          </p>
          {isFiltered ? (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-[2.5rem] items-center gap-1.5 rounded-full px-3 text-xs font-bold underline decoration-2 underline-offset-4 transition-colors hover:bg-acid hover:no-underline"
            >
              <RotateCcw size={14} aria-hidden="true" />
              Сбросить фильтры
            </button>
          ) : null}
        </div>

        {visibleGames.length > 0 ? (
          <ul className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
            {visibleGames.map((game) => (
              <li key={game.id}>
                <GameCard game={game} onOpen={openGame} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-5 rounded-3xl border-2 border-dashed border-ink/50 bg-[#FBF8F0]/70 px-6 py-14 text-center">
            <p className="font-display text-xl font-bold">Ничего не нашлось</p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
              Попробуйте изменить запрос или сбросить фильтры — в подборке восемь игр, и все они
              хороши по-своему.
            </p>
            <button type="button" onClick={resetFilters} className="btn btn-outline mt-6 min-h-[2.75rem] px-5 py-2.5 text-sm">
              <RotateCcw size={15} aria-hidden="true" />
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>

      {selectedGame ? <GameModal game={selectedGame} onClose={closeGame} /> : null}
    </section>
  );
}
