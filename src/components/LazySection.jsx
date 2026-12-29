import { useEffect, useRef, useState } from 'react';

/**
 * Монтирует содержимое секции только когда её слот подходит к вьюпорту или уже
 * оказался выше него (прыжок по якорю, End, перетаскивание полосы прокрутки).
 *
 * Зачем: секции ниже первого экрана (каталог, требования, отзывы, подвал) не видны
 * при загрузке, но React создавал их DOM и браузер считал для них style/layout
 * в первой же длинной задаче (на мобильном профиле Lighthouse это 200–500 мс TBT).
 * Теперь при загрузке монтируются только шапка, hero и бегущая строка; остальное —
 * по мере прокрутки (за 120 px до появления). Слот с тем же id и зарезервированной
 * высотой (.lazy-slot в index.css) держит место, поэтому якорные ссылки
 * (#catalog, #requirements, #reviews) работают как раньше.
 *
 * Почему не IntersectionObserver: он сообщает только о пересечении порога, и при
 * мгновенном прыжке «ниже вьюпорта → выше вьюпорта» между кадрами секция
 * проскакивает зону rootMargin без callback. Проверка позиции на scroll/resize
 * (через requestAnimationFrame, passive) ловит и плавную прокрутку, и прыжки.
 */
const LOOKAHEAD_PX = 120;

export function LazySection({ id, children, slotClassName = 'lazy-slot' }) {
  const [mounted, setMounted] = useState(false);
  const slotRef = useRef(null);

  useEffect(() => {
    if (mounted) return undefined;
    const slot = slotRef.current;
    if (!slot) return undefined;

    let frame = 0;
    const check = () => {
      frame = 0;
      const top = slot.getBoundingClientRect().top;
      if (top < window.innerHeight + LOOKAHEAD_PX) setMounted(true);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(check);
    };

    check();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [mounted]);

  if (mounted) return children;

  return <div ref={slotRef} id={id} className={slotClassName} aria-hidden="true" />;
}
