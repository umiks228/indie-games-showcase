export const REVIEW_LIMITS = {
  nameMin: 2,
  nameMax: 40,
  textMin: 20,
  textMax: 500,
};

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const EMPTY_REVIEW = {
  name: '',
  email: '',
  gameId: '',
  rating: 0,
  text: '',
  consent: false,
};

/** Ошибки по полям формы. Пустая строка = поле валидно. */
export function validateField(field, values) {
  const value = values[field];

  switch (field) {
    case 'name': {
      const name = String(value ?? '').trim();
      if (name.length === 0) return 'Укажите имя — так подписаны отзывы.';
      if (name.length < REVIEW_LIMITS.nameMin) return 'Имя слишком короткое: минимум 2 символа.';
      if (name.length > REVIEW_LIMITS.nameMax) return 'Имя слишком длинное: максимум 40 символов.';
      return '';
    }
    case 'email': {
      const email = String(value ?? '').trim();
      if (email.length === 0) return 'Укажите email для обратной связи.';
      if (!EMAIL_PATTERN.test(email)) return 'Проверьте формат: нужен адрес вида name@example.com.';
      return '';
    }
    case 'gameId': {
      if (!value) return 'Выберите игру, к которой относится отзыв.';
      return '';
    }
    case 'rating': {
      const rating = Number(value);
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        return 'Поставьте оценку от 1 до 5 звёзд.';
      }
      return '';
    }
    case 'text': {
      const text = String(value ?? '').trim();
      if (text.length === 0) return 'Напишите хотя бы пару предложений об игре.';
      if (text.length < REVIEW_LIMITS.textMin) {
        return `Ещё ${REVIEW_LIMITS.textMin - text.length} ${declOfNum(REVIEW_LIMITS.textMin - text.length, ['символ', 'символа', 'символов'])} — и отзыв можно отправлять.`;
      }
      if (text.length > REVIEW_LIMITS.textMax) {
        return `Слишком длинный отзыв: сократите на ${text.length - REVIEW_LIMITS.textMax} ${declOfNum(text.length - REVIEW_LIMITS.textMax, ['символ', 'символа', 'символов'])}.`;
      }
      return '';
    }
    case 'consent': {
      if (value !== true) return 'Без согласия мы не можем принять отзыв.';
      return '';
    }
    default:
      return '';
  }
}

/** Проверяет все поля и возвращает объект { field: message }. */
export function validateReview(values) {
  const errors = {};
  Object.keys(EMPTY_REVIEW).forEach((field) => {
    const message = validateField(field, values);
    if (message) errors[field] = message;
  });
  return errors;
}

function declOfNum(n, forms) {
  const abs = Math.abs(n) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return forms[2];
  if (last > 1 && last < 5) return forms[1];
  if (last === 1) return forms[0];
  return forms[2];
}
