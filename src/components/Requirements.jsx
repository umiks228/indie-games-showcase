import { useState } from 'react';
import { GAMES } from '../data/games.js';
import { GameImage } from './GameImage.jsx';
import { SectionHeading } from './SectionHeading.jsx';

const COLUMNS = [
  ['os', 'ОС'],
  ['cpu', 'Процессор'],
  ['ram', 'ОЗУ'],
  ['gpu', 'Видеокарта'],
  ['storage', 'Накопитель'],
];

const MODES = [
  { value: 'minimum', label: 'Минимальные' },
  { value: 'recommended', label: 'Рекомендуемые' },
];

const hasDetails = (req) => Boolean(req && COLUMNS.some(([key]) => req[key]));

function RequirementValue({ value }) {
  if (!value) return <span className="req-empty">—</span>;
  return value;
}

/**
 * Таблица системных требований.
 * На десктопе — классическая таблица (при необходимости с горизонтальным скроллом),
 * на мобильных и планшетах строки превращаются в карточки (см. .req-table в index.css).
 */
export function Requirements() {
  const [mode, setMode] = useState('minimum');

  return (
    <section
      id="requirements"
      aria-labelledby="requirements-title"
      className="on-dark relative overflow-hidden border-b-2 border-ink bg-ink py-14 text-paper md:py-20"
    >
      {/* Декоративный акцент на фоне */}
      <div
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full border-2 border-dashed border-paper/10"
        aria-hidden="true"
      />

      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            tone="dark"
            kicker="02 / Системные требования"
            titleId="requirements-title"
            title="Потянет ли ваше железо?"
            description="Сводная таблица по карточкам Steam: операционная система, процессор, память, видеокарта и место на диске. Переключайте режим и сравнивайте игры."
          />

          <div className="shrink-0">
            <p id="req-mode-label" className="kicker mb-2.5 text-paper/60">
              Показать требования
            </p>
            <div
              role="group"
              aria-labelledby="req-mode-label"
              className="inline-flex rounded-full border-2 border-paper/40 bg-paper/5 p-1"
            >
              {MODES.map((item) => {
                const active = mode === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setMode(item.value)}
                    className={`min-h-[2.75rem] rounded-full px-4 text-sm font-bold leading-none transition-colors sm:px-5 ${
                      active ? 'bg-acid text-ink' : 'text-paper hover:bg-paper/10'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="no-scrollbar mt-9 overflow-x-auto rounded-2xl border-2 border-paper/25 bg-[#1B1B1B] lg:rounded-3xl">
          <table className="req-table w-full lg:min-w-[1040px]" role="table">
            <caption className="sr-only">
              {mode === 'minimum' ? 'Минимальные' : 'Рекомендуемые'} системные требования восьми игр из
              подборки: операционная система, процессор, оперативная память, видеокарта и накопитель.
            </caption>
            <thead role="rowgroup">
              <tr role="row">
                <th scope="col" role="columnheader">
                  Игра
                </th>
                {COLUMNS.map(([key, label]) => (
                  <th key={key} scope="col" role="columnheader">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup">
              {GAMES.map((game) => {
                const req = game.requirements[mode];
                const detailed = hasDetails(req);

                return (
                  <tr key={game.id} role="row">
                    <th scope="row" role="rowheader" className="req-game">
                      <span className="flex items-center gap-3">
                        <span className="block w-[76px] shrink-0 overflow-hidden rounded-lg border-2 border-paper/30">
                          <GameImage
                            game={game}
                            alt=""
                            sizes="76px"
                            className="aspect-[616/353] w-full object-cover"
                          />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-display text-sm font-bold leading-tight text-paper">
                            {game.title}
                          </span>
                          <span className="mt-1 block font-mono text-[0.62rem] uppercase leading-snug tracking-wider text-paper/55">
                            {game.releaseYear} · {game.genreLabel}
                          </span>
                        </span>
                      </span>
                    </th>

                    {detailed ? (
                      COLUMNS.map(([key, label]) => (
                        <td key={key} role="cell" data-label={label}>
                          {key === 'os' ? (
                            <>
                              <RequirementValue value={req.os} />
                              {req.directx ? (
                                <span className="mt-1.5 block font-mono text-[0.64rem] uppercase tracking-wider text-paper/55">
                                  DirectX {req.directx}
                                </span>
                              ) : null}
                            </>
                          ) : (
                            <RequirementValue value={req[key]} />
                          )}
                        </td>
                      ))
                    ) : (
                      <td role="cell" colSpan={COLUMNS.length} data-label="Комментарий" className="req-empty">
                        {req
                          ? req.note
                          : 'Steam не публикует рекомендуемые требования для этой игры — ориентируйтесь на минимальные.'}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-paper/60">
          Источник — карточки игр в Steam (Store API), срез от 28.12.2026. Прочерк «—» означает, что
          параметр не указан в Steam. На мобильных устройствах таблица автоматически превращается в
          карточки.
        </p>
      </div>
    </section>
  );
}
