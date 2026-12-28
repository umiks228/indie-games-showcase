const TAGS = [
  'Фермерский симулятор',
  'RPG о выборе',
  'Top-down экшен',
  'Run-and-gun',
  'Рогалик-метроидвания',
  'Прогулка-детектив',
  'Кооп-восхождение',
  'Ретро-FPS',
];

function MarqueeGroup({ hidden = false }) {
  return (
    <div
      className="flex shrink-0 items-center gap-5 pr-5 sm:gap-7 sm:pr-7"
      aria-hidden={hidden ? 'true' : undefined}
    >
      {TAGS.map((tag) => (
        <span key={tag} className="flex shrink-0 items-center gap-5 sm:gap-7">
          <span className="whitespace-nowrap font-mono text-xs font-semibold uppercase tracking-[0.2em] sm:text-sm">
            {tag}
          </span>
          <span className="text-tangerine" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

/** Декоративная бегущая строка с жанрами. Полностью скрыта от скринридеров. */
export function Marquee() {
  return (
    <div className="marquee border-b-2 border-ink bg-ink py-3.5 text-acid sm:py-4" aria-hidden="true">
      <div className="marquee-track">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </div>
  );
}
