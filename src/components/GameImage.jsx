/**
 * Адаптивная обложка игры: <picture> с AVIF → WebP → JPEG,
 * набором ширин через srcset и явными width/height (без сдвига вёрстки).
 */
export function GameImage({
  game,
  sizes = '100vw',
  className = '',
  loading = 'lazy',
  fetchPriority,
  alt,
}) {
  const widths = game.imageWidths ?? [320, 480, 616];
  const base = `/images/games/${game.id}`;

  const buildSrcSet = (ext) => widths.map((w) => `${base}-${w}.${ext} ${w}w`).join(', ');

  return (
    <picture>
      <source type="image/avif" srcSet={buildSrcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={buildSrcSet('webp')} sizes={sizes} />
      <img
        src={`${base}-616.jpg`}
        width="616"
        height="353"
        alt={alt ?? `Обложка игры ${game.title}`}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        className={className}
      />
    </picture>
  );
}
