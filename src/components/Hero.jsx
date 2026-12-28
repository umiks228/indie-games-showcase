import { ArrowDown, Sparkles } from 'lucide-react';
import { GAMES, HERO_COLLAGE } from '../data/games.js';
import { GameImage } from './GameImage.jsx';

const COLLAGE_LAYOUT = {
  cuphead: {
    wrapper: 'left-0 top-0 z-10 w-[57%] -rotate-[6deg]',
    badge: '-top-3 right-2 bg-tangerine text-ink',
    label: 'Run-and-gun',
  },
  peak: {
    wrapper: 'right-0 top-[15%] z-20 w-[55%] rotate-[5deg]',
    badge: '-bottom-3 left-3 bg-acid text-ink',
    label: 'Кооп-хит 2025',
  },
  'dead-cells': {
    wrapper: 'bottom-0 left-[7%] z-30 w-[51%] rotate-[3deg]',
    badge: '-bottom-3 right-2 bg-paper text-ink',
    label: 'Рогалик',
  },
};

function HeroCollage() {
  const cards = HERO_COLLAGE.map((id) => GAMES.find((game) => game.id === id)).filter(Boolean);

  return (
    <div className="relative mx-auto h-[290px] w-full max-w-md sm:h-[360px] sm:max-w-lg lg:h-[430px] lg:max-w-none">
      {/* Декоративная подложка-окружность */}
      <div
        className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-ink/30"
        aria-hidden="true"
      />
      <Sparkles
        className="absolute -right-1 -top-3 h-10 w-10 rotate-12 text-tangerine sm:h-12 sm:w-12"
        strokeWidth={1.75}
        aria-hidden="true"
      />

      {cards.map((game, index) => {
        const layout = COLLAGE_LAYOUT[game.id];
        return (
          <figure key={game.id} className={`absolute ${layout.wrapper}`}>
            <div className="rounded-2xl border-2 border-ink bg-[#FBF8F0] p-1.5 shadow-sticker-lg">
              <GameImage
                game={game}
                alt=""
                sizes="(min-width: 1024px) 340px, (min-width: 640px) 300px, 52vw"
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : undefined}
                className="aspect-[616/353] w-full rounded-xl border-2 border-ink object-cover"
              />
            </div>
            <figcaption
              className={`absolute ${layout.badge} whitespace-nowrap rounded-full border-2 border-ink px-3 py-1 font-mono text-[0.62rem] font-bold uppercase tracking-wider shadow-sticker`}
            >
              {layout.label}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b-2 border-ink bg-paper">
      {/* Точечная сетка на фоне, к низу растворяется */}
      <div
        className="pointer-events-none absolute inset-0 bg-dots opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_78%)]"
        aria-hidden="true"
      />
      <div className="shell relative grid gap-12 pb-14 pt-10 md:pt-14 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-10 lg:pb-20 lg:pt-16">
        <div>
          <p className="kicker inline-flex items-center gap-2 rounded-full border-2 border-ink bg-acid px-3 py-1.5 shadow-sticker">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-tangerine" aria-hidden="true" />
            Выпуск 18 · личная библиотека Steam
          </p>

          <h1 className="mt-5 font-display text-fluid-hero font-extrabold uppercase">
            Восемь игр{' '}
            <span className="box-decoration-clone bg-[linear-gradient(transparent_17%,#D9FF43_17%,#D9FF43_86%,transparent_86%)] px-1">
              с моей полки
            </span>{' '}
            <span className="relative inline-block">
              в&nbsp;Steam
              <svg
                className="absolute -bottom-1.5 left-0 h-3 w-full text-tangerine sm:-bottom-2"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9 C 50 2, 150 2, 198 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-fluid-lead text-ink/85">
            «Инди-полка» собирает восемь независимых игр, которые уже лежат в моей библиотеке Steam.
            Без больших студий и маркетинговых бюджетов — только авторы, стиль и характер. Выбирайте
            жанр, сравнивайте требования и оставляйте отзыв.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#catalog" className="btn btn-primary">
              Смотреть каталог
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a href="#requirements" className="btn btn-outline">
              Системные требования
            </a>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 border-t-2 border-ink">
            {[
              { label: 'Релизов', value: '8' },
              { label: 'Жанров', value: '6' },
              { label: 'Годы выхода', value: '2012–25' },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className={`py-4 pr-3 ${index > 0 ? 'border-l-2 border-ink pl-4' : ''}`}
              >
                <dt className="kicker text-muted">{stat.label}</dt>
                <dd className="mt-1.5 whitespace-nowrap font-display text-[1.05rem] font-extrabold leading-none min-[400px]:text-2xl sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <HeroCollage />
      </div>
    </section>
  );
}
