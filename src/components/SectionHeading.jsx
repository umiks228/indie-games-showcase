/**
 * Единый заголовок секции: бейдж-кикер, крупный заголовок и описание.
 * tone="light" — для светлых секций, tone="dark" — для секции на тёмном фоне.
 */
export function SectionHeading({ kicker, title, titleId, description, tone = 'light', className = '' }) {
  const isDark = tone === 'dark';

  return (
    <div className={`max-w-3xl ${className}`}>
      <p
        className={`kicker inline-flex items-center gap-2 rounded-full border-2 px-3 py-1.5 ${
          isDark ? 'border-paper/40 text-acid' : 'border-ink bg-ink text-acid'
        }`}
      >
        <span
          className={`inline-block h-1.5 w-1.5 rounded-full ${isDark ? 'bg-acid' : 'bg-tangerine'}`}
          aria-hidden="true"
        />
        {kicker}
      </p>
      <h2
        id={titleId}
        className={`mt-4 font-display text-fluid-h2 font-extrabold uppercase ${
          isDark ? 'text-paper' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${isDark ? 'text-paper/75' : 'text-ink/80'}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
