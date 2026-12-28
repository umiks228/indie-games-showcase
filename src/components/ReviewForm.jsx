import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, CircleAlert, Send, Star } from 'lucide-react';
import { GAMES } from '../data/games.js';
import {
  EMPTY_REVIEW,
  REVIEW_LIMITS,
  validateField,
  validateReview,
} from '../utils/validation.js';
import { plural } from '../utils/format.js';

const RATING_VALUES = [1, 2, 3, 4, 5];
const FIELD_ORDER = ['name', 'email', 'gameId', 'rating', 'text', 'consent'];

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="field-error">
      <CircleAlert size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

export function ReviewForm({ onAdd }) {
  const [values, setValues] = useState(EMPTY_REVIEW);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submittedName, setSubmittedName] = useState(null);

  const refs = {
    name: useRef(null),
    email: useRef(null),
    gameId: useRef(null),
    rating: useRef(null),
    text: useRef(null),
    consent: useRef(null),
  };
  const successRef = useRef(null);

  // После успешной отправки переводим фокус на сообщение об успехе.
  useEffect(() => {
    if (submittedName) successRef.current?.focus();
  }, [submittedName]);

  const showError = (field) => (touched[field] || submitAttempted ? errors[field] : '');

  const setField = (field, value) => {
    const next = { ...values, [field]: value };
    setValues(next);
    // Живая перепроверка только для полей, которые пользователь уже трогал
    // или по которым уже была показана ошибка. Функциональное обновление
    // важно для radio: blur предыдущей звезды и change новой приходят подряд.
    setErrors((prev) => {
      if (!(touched[field] || submitAttempted || prev[field])) return prev;
      return { ...prev, [field]: validateField(field, next) };
    });
  };

  const markTouched = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateReview(values);
    setErrors(nextErrors);
    setSubmitAttempted(true);
    setTouched(Object.fromEntries(FIELD_ORDER.map((field) => [field, true])));

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      refs[firstInvalid].current?.focus();
      return;
    }

    const cleanName = values.name.trim();
    onAdd({
      id: `user-${Date.now()}`,
      name: cleanName,
      gameId: values.gameId,
      rating: values.rating,
      text: values.text.trim(),
      createdAt: new Date().toISOString(),
      isSeed: false,
    });

    setSubmittedName(cleanName.split(/\s+/)[0]);
    setValues(EMPTY_REVIEW);
    setErrors({});
    setTouched({});
    setSubmitAttempted(false);
  };

  const startOver = () => {
    setSubmittedName(null);
    window.setTimeout(() => refs.name.current?.focus(), 0);
  };

  if (submittedName) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="card-sticker flex h-full flex-col items-start justify-center p-6 sm:p-8"
      >
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink bg-acid">
          <CheckCircle2 size={28} aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-extrabold uppercase leading-tight">
          Отзыв опубликован!
        </h3>
        <p className="mt-3 max-w-md text-base leading-relaxed text-ink/80">
          Спасибо, {submittedName}! Отзыв уже появился в списке рядом и сохранился в вашем браузере.
        </p>
        <button type="button" onClick={startOver} className="btn btn-primary mt-6">
          Написать ещё отзыв
        </button>
      </div>
    );
  }

  const errorCount = FIELD_ORDER.filter((field) => errors[field]).length;
  const textLength = values.text.trim().length;
  const textOver = values.text.length > REVIEW_LIMITS.textMax;
  const nameError = showError('name');
  const emailError = showError('email');
  const gameError = showError('gameId');
  const ratingError = showError('rating');
  const textError = showError('text');
  const consentError = showError('consent');

  return (
    <form noValidate onSubmit={handleSubmit} className="card-sticker p-5 sm:p-6 md:p-7" aria-labelledby="review-form-title">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 id="review-form-title" className="font-display text-xl font-extrabold uppercase leading-tight">
          Оставить отзыв
        </h3>
        <p className="font-mono text-[0.62rem] uppercase tracking-wider text-muted">
          <span aria-hidden="true" className="text-[#B3261E]">*</span> — обязательные поля
        </p>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Расскажите об игре из подборки. Отзыв сохранится только в вашем браузере и никуда не
        отправится.
      </p>

      {submitAttempted && errorCount > 0 ? (
        <div
          role="alert"
          className="mt-5 rounded-2xl border-2 border-[#B3261E] bg-[#FFF3F1] p-4 text-sm font-medium leading-relaxed text-[#8F1D17]"
        >
          Не удалось отправить отзыв: осталось исправить {errorCount}{' '}
          {plural(errorCount, ['ошибку', 'ошибки', 'ошибок'])} в выделенных полях.
        </div>
      ) : null}

      <div className="mt-5 space-y-5">
        {/* Имя */}
        <div>
          <label htmlFor="review-name" className="field-label">
            Имя <span aria-hidden="true" className="text-[#B3261E]">*</span>
          </label>
          <input
            ref={refs.name}
            id="review-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(event) => setField('name', event.target.value)}
            onBlur={() => markTouched('name')}
            placeholder="Как вас подписать"
            className="field-input"
            aria-required="true"
            aria-invalid={nameError ? 'true' : 'false'}
            aria-describedby={nameError ? 'review-name-error' : undefined}
          />
          <FieldError id="review-name-error" message={nameError} />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="review-email" className="field-label">
            Email <span aria-hidden="true" className="text-[#B3261E]">*</span>
          </label>
          <input
            ref={refs.email}
            id="review-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(event) => setField('email', event.target.value)}
            onBlur={() => markTouched('email')}
            placeholder="name@example.com"
            className="field-input"
            aria-required="true"
            aria-invalid={emailError ? 'true' : 'false'}
            aria-describedby={`review-email-help${emailError ? ' review-email-error' : ''}`}
          />
          <p id="review-email-help" className="mt-1.5 text-xs leading-relaxed text-muted">
            Не публикуется и не попадает в текст отзыва — только для связи.
          </p>
          <FieldError id="review-email-error" message={emailError} />
        </div>

        {/* Игра */}
        <div>
          <label htmlFor="review-game" className="field-label">
            Игра <span aria-hidden="true" className="text-[#B3261E]">*</span>
          </label>
          <div className="relative">
            <select
              ref={refs.gameId}
              id="review-game"
              name="gameId"
              required
              value={values.gameId}
              onChange={(event) => setField('gameId', event.target.value)}
              onBlur={() => markTouched('gameId')}
              className="field-input appearance-none pr-11"
              aria-required="true"
              aria-invalid={gameError ? 'true' : 'false'}
              aria-describedby={gameError ? 'review-game-error' : undefined}
            >
              <option value="" disabled>
                Выберите игру из подборки
              </option>
              {GAMES.map((game) => (
                <option key={game.id} value={game.id}>
                  {game.title} ({game.releaseYear})
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path d="M3 6l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <FieldError id="review-game-error" message={gameError} />
        </div>

        {/* Оценка */}
        <fieldset aria-describedby={ratingError ? 'review-rating-error' : undefined}>
          <legend className="field-label">
            Оценка <span aria-hidden="true" className="text-[#B3261E]">*</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {RATING_VALUES.map((value) => (
              <label
                key={value}
                className="rating-option"
                data-invalid={ratingError ? 'true' : 'false'}
                title={`${value} из 5`}
              >
                <input
                  ref={value === 1 ? refs.rating : undefined}
                  type="radio"
                  name="rating"
                  value={value}
                  checked={values.rating === value}
                  onChange={() => setField('rating', value)}
                  onBlur={() => markTouched('rating')}
                  aria-label={`Оценка ${value} из 5`}
                  aria-invalid={ratingError ? 'true' : 'false'}
                />
                <span>
                  <Star size={20} strokeWidth={2} aria-hidden="true" className="fill-transparent text-ink" />
                </span>
              </label>
            ))}
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            {values.rating > 0
              ? `Вы выбрали: ${values.rating} из 5`
              : 'Нажмите на звезду или выберите оценку стрелками клавиатуры.'}
          </p>
          <FieldError id="review-rating-error" message={ratingError} />
        </fieldset>

        {/* Текст отзыва */}
        <div>
          <div className="mb-1.5 flex items-baseline justify-between gap-3">
            <label htmlFor="review-text" className="field-label !mb-0">
              Текст отзыва <span aria-hidden="true" className="text-[#B3261E]">*</span>
            </label>
            <span
              className={`font-mono text-[0.68rem] font-semibold ${
                textOver || textLength > REVIEW_LIMITS.textMax ? 'text-[#B3261E]' : 'text-muted'
              }`}
              aria-hidden="true"
            >
              {values.text.length} / {REVIEW_LIMITS.textMax}
            </span>
          </div>
          <textarea
            ref={refs.text}
            id="review-text"
            name="text"
            rows={5}
            required
            value={values.text}
            onChange={(event) => setField('text', event.target.value)}
            onBlur={() => markTouched('text')}
            placeholder="Чем игра зацепила? Кому её стоит попробовать?"
            className="field-input min-h-[8.5rem] resize-y"
            aria-required="true"
            aria-invalid={textError ? 'true' : 'false'}
            aria-describedby={`review-text-help${textError ? ' review-text-error' : ''}`}
          />
          <p id="review-text-help" className="mt-1.5 text-xs leading-relaxed text-muted">
            От {REVIEW_LIMITS.textMin} до {REVIEW_LIMITS.textMax} символов. Сейчас{' '}
            {textLength > REVIEW_LIMITS.textMax
              ? `на ${textLength - REVIEW_LIMITS.textMax} больше лимита`
              : textLength < REVIEW_LIMITS.textMin
                ? `не хватает ${REVIEW_LIMITS.textMin - textLength}`
                : 'всё в порядке'}
            .
          </p>
          <FieldError id="review-text-error" message={textError} />
        </div>

        {/* Согласие */}
        <div>
          <div className="flex items-start gap-3">
            <input
              ref={refs.consent}
              id="review-consent"
              name="consent"
              type="checkbox"
              required
              checked={values.consent}
              onChange={(event) => setField('consent', event.target.checked)}
              onBlur={() => markTouched('consent')}
              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-2 border-ink accent-[#141414]"
              aria-required="true"
              aria-invalid={consentError ? 'true' : 'false'}
              aria-describedby={consentError ? 'review-consent-error' : undefined}
            />
            <label htmlFor="review-consent" className="cursor-pointer text-sm leading-relaxed text-ink/85">
              Согласен на обработку персональных данных в рамках учебного проекта
              <span aria-hidden="true" className="text-[#B3261E]"> *</span>
            </label>
          </div>
          <FieldError id="review-consent-error" message={consentError} />
        </div>

        <button type="submit" className="btn btn-primary min-h-[3.25rem] w-full text-base">
          Опубликовать отзыв
          <Send size={17} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
