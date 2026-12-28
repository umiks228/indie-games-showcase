import { useCallback, useMemo } from 'react';
import { REVIEWS_STORAGE_KEY, SEED_REVIEWS } from '../data/seedReviews.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { ReviewForm } from './ReviewForm.jsx';
import { ReviewList } from './ReviewList.jsx';
import { SectionHeading } from './SectionHeading.jsx';

export function Reviews() {
  const [stored, setStored] = useLocalStorage(REVIEWS_STORAGE_KEY, SEED_REVIEWS);
  const reviews = Array.isArray(stored) ? stored : SEED_REVIEWS;

  const sortedReviews = useMemo(
    () => [...reviews].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [reviews],
  );

  const addReview = useCallback(
    (review) => {
      setStored((previous) => [review, ...(Array.isArray(previous) ? previous : SEED_REVIEWS)]);
    },
    [setStored],
  );

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="border-b-2 border-ink bg-paper py-14 md:py-20">
      <div className="shell">
        <SectionHeading
          kicker="03 / Отзывы"
          titleId="reviews-title"
          title="Что вы думаете об играх?"
          description="Оставьте отзыв об одной из игр подборки: форма проверит поля, а запись сразу появится в списке. Это демонстрационная форма — данные хранятся локально в вашем браузере."
        />

        <div className="mt-9 grid items-start gap-8 lg:grid-cols-2 lg:gap-10">
          <ReviewForm onAdd={addReview} />
          <ReviewList reviews={sortedReviews} />
        </div>
      </div>
    </section>
  );
}
