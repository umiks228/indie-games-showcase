/** Стартовые (демонстрационные) отзывы. В интерфейсе помечены значком «пример». */
export const REVIEWS_STORAGE_KEY = 'indie-polka:reviews:v1';

export const SEED_REVIEWS = [
  {
    id: 'seed-1',
    name: 'Алексей',
    gameId: 'dead-cells',
    rating: 5,
    text: 'Dead Cells затянула с первого забега: бой быстрый, смерть не бесит, а после каждой попытки хочется запустить ещё одну.',
    createdAt: '2026-12-22T19:10:00+03:00',
    isSeed: true,
  },
  {
    id: 'seed-2',
    name: 'Марина',
    gameId: 'stardew-valley',
    rating: 5,
    text: 'Stardew Valley — лучший способ выдохнуть после учёбы. Полчаса на ферме заменяют час в телефоне.',
    createdAt: '2026-12-20T16:05:00+03:00',
    isSeed: true,
  },
  {
    id: 'seed-3',
    name: 'Кирилл',
    gameId: 'ultrakill',
    rating: 4,
    text: 'ULTRAKILL безумно быстрый, но поначалу сложный. Когда привыкаешь к парированию — оторваться невозможно.',
    createdAt: '2026-12-18T21:30:00+03:00',
    isSeed: true,
  },
  {
    id: 'seed-4',
    name: 'Даня',
    gameId: 'peak',
    rating: 5,
    text: 'В PEAK мы с друзьями смеялись больше, чем проходили. Идеальная кооп-игра на вечер.',
    createdAt: '2026-12-15T20:00:00+03:00',
    isSeed: true,
  },
];
