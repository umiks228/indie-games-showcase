import { useEffect, useState } from 'react';

/**
 * useState с сохранением в localStorage.
 * Безопасно работает в приватном режиме и при отключённом хранилище:
 * если запись недоступна, состояние просто живёт в памяти.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? initialValue : JSON.parse(raw);
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Хранилище переполнено или запрещено — не роняем интерфейс.
    }
  }, [key, value]);

  return [value, setValue];
}
