import { Star } from 'lucide-react';

/** Звёздный рейтинг только для чтения. */
export function Stars({ value = 0, size = 16, className = '', withLabel = true }) {
  const rounded = Math.max(0, Math.min(5, Math.round(value)));
  const label = `Оценка ${rounded} из 5`;

  return (
    <span
      className={`inline-flex items-center gap-0.5 ${className}`}
      role={withLabel ? 'img' : undefined}
      aria-label={withLabel ? label : undefined}
      aria-hidden={withLabel ? undefined : true}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          strokeWidth={2}
          aria-hidden="true"
          className={n <= rounded ? 'fill-tangerine text-tangerine' : 'fill-transparent text-ink/25'}
        />
      ))}
    </span>
  );
}
