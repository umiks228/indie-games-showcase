/**
 * Данные витрины.
 *
 * Источник фактов (названия, разработчики, даты, цены, количество отзывов,
 * системные требования) — Steam Store API (appdetails), срез от 28.12.2026.
 * Тексты «pitch», «description» и «why» написаны вручную для проекта.
 * Игры отобраны из личной библиотеки Steam автора (см. docs/steam-library.md).
 */

const STEAM_APP_URL = 'https://store.steampowered.com/app';

/** Ширины, для которых в /public/images/games лежат AVIF/WebP-версии. */
const WIDTHS_DEFAULT = [320, 480, 616];
const WIDTHS_PEAK = [320, 480, 616, 800, 1024];

export const GENRES = ['Экшен', 'Приключение', 'RPG', 'Симулятор', 'Рогалик', 'Кооп'];

export const GAMES = [
  {
    id: 'stardew-valley',
    appId: 413150,
    title: 'Stardew Valley',
    developer: 'ConcernedApe',
    publisher: 'ConcernedApe',
    releaseDate: '26 февраля 2016',
    releaseYear: 2016,
    genres: ['Симулятор', 'RPG'],
    genreLabel: 'Фермерский симулятор',
    pitch:
      'Ферма, шахты, рыбалка и городок с характерами — эталон уютного симулятора, собранный одним человеком.',
    description:
      'Эрик Барон (ConcernedApe) в одиночку сделал игру, которая уже много лет остаётся главным уютным симулятором индустрии. Днём — грядки, куры и ремонт дедовского дома, вечером — шахты, рыбалка и разговоры с соседями, у каждого из которых свой характер и расписание.',
    why: 'Один автор — и игра популярнее многих проектов больших студий.',
    price: '$8.99',
    steamReviews: 914209,
    metacritic: 89,
    imageWidths: WIDTHS_DEFAULT,
    steamUrl: `${STEAM_APP_URL}/413150/`,
    requirements: {
      minimum: {
        os: 'Windows Vista или новее',
        cpu: '2 ГГц',
        ram: '2 ГБ',
        gpu: '256 МБ видеопамяти, Shader Model 3.0',
        storage: '500 МБ',
        directx: '10',
      },
      recommended: null,
    },
  },
  {
    id: 'undertale',
    appId: 391540,
    title: 'Undertale',
    developer: 'tobyfox',
    publisher: 'tobyfox',
    releaseDate: '15 сентября 2015',
    releaseYear: 2015,
    genres: ['RPG', 'Приключение'],
    genreLabel: 'RPG о выборе',
    pitch:
      'RPG, которую можно пройти, не обидев ни одного монстра. Душевная и странная сказка о подземелье.',
    description:
      'Ты падаешь в подземелье, населённое монстрами, — но вместо привычной резни тебе предлагают с ними поговорить. Тоби Фокс превратил отказ от насилия в механику и сделал одну из самых обсуждаемых игр десятилетия.',
    why: 'Доказывает, что нестандартная механика и сильный текст важнее бюджета.',
    price: '$1.99',
    steamReviews: 317519,
    metacritic: 92,
    imageWidths: WIDTHS_DEFAULT,
    steamUrl: `${STEAM_APP_URL}/391540/`,
    requirements: {
      minimum: {
        os: 'Windows XP, Vista, 7, 8 или 10',
        cpu: 'Не указан в Steam',
        ram: '2 ГБ',
        gpu: '128 МБ видеопамяти',
        storage: '200 МБ',
        directx: null,
      },
      recommended: {
        os: 'Windows XP, Vista, 7 или 10',
        cpu: '2 ГГц и выше',
        ram: '3 ГБ',
        gpu: '512 МБ видеопамяти',
        storage: '200 МБ',
        directx: null,
      },
    },
  },
  {
    id: 'hotline-miami',
    appId: 219150,
    title: 'Hotline Miami',
    developer: 'Dennaton Games',
    publisher: 'Devolver Digital',
    releaseDate: '23 октября 2012',
    releaseYear: 2012,
    genres: ['Экшен'],
    genreLabel: 'Top-down экшен',
    pitch:
      'Неон, синтвейв и один удар до смерти. Балет насилия, который перезапустил интерес к инди-играм.',
    description:
      'Выходишь из машины, надеваешь маску — и зачищаешь этаж за этажом под наркотический синтвейв. Один удар убивает тебя, один патрон решает исход. Жёсткий, стильный и мгновенно узнаваемый экшен.',
    why: 'Манифест инди-сцены начала 2010-х: минимализм, сложность и безупречный вайб.',
    price: '$1.99',
    steamReviews: 112282,
    metacritic: 85,
    imageWidths: WIDTHS_DEFAULT,
    steamUrl: `${STEAM_APP_URL}/219150/`,
    requirements: {
      minimum: {
        os: 'Windows XP / Vista / 7',
        cpu: '1,2 ГГц',
        ram: '512 МБ',
        gpu: 'Видеокарта с поддержкой DirectX 8 и 32 МБ памяти',
        storage: '250 МБ',
        directx: '9.0c',
      },
      recommended: {
        os: 'Windows XP / Vista / 7',
        cpu: '1,4 ГГц и выше',
        ram: '1 ГБ',
        gpu: 'Видеокарта с поддержкой DirectX 8 и 32 МБ памяти',
        storage: '250 МБ',
        directx: '9.0c',
      },
    },
  },
  {
    id: 'cuphead',
    appId: 268910,
    title: 'Cuphead',
    developer: 'Studio MDHR',
    publisher: 'Studio MDHR',
    releaseDate: '29 сентября 2017',
    releaseYear: 2017,
    genres: ['Экшен'],
    genreLabel: 'Run-and-gun',
    pitch:
      'Мультфильм 1930-х, оживший в беспощадном run-and-gun. Каждый босс — отдельная открытка эпохи.',
    description:
      'Братья Молденхауэр несколько лет рисовали вручную и записывали джаз, чтобы получить игру, похожую на мультфильм студии Fleischer. Пузырьковая красота и репутация одной из самых сложных игр десятилетия.',
    why: 'Смесь ручной анимации, джаза и честной сложности — витрина авторского стиля.',
    price: '$13.99',
    steamReviews: 203692,
    metacritic: 88,
    imageWidths: WIDTHS_DEFAULT,
    steamUrl: `${STEAM_APP_URL}/268910/`,
    requirements: {
      minimum: {
        os: 'Windows 7 (64 бит)',
        cpu: 'Intel Core2 Duo E8400 3,0 ГГц / AMD Athlon 64 X2 6000+ 3,0 ГГц',
        ram: '3 ГБ',
        gpu: 'GeForce 9600 GT / AMD HD 3870 (512 МБ)',
        storage: '4 ГБ',
        directx: '11',
      },
      recommended: {
        os: null,
        cpu: null,
        ram: null,
        gpu: null,
        storage: null,
        directx: null,
        note: 'Steam указывает только 64-битную систему, остальные параметры не уточняются',
      },
    },
  },
  {
    id: 'dead-cells',
    appId: 588650,
    title: 'Dead Cells',
    developer: 'Motion Twin',
    publisher: 'Motion Twin',
    releaseDate: '6 августа 2018',
    releaseYear: 2018,
    genres: ['Экшен', 'Рогалик'],
    genreLabel: 'Рогалик-метроидвания',
    pitch:
      'Умри, прокачайся, повтори: быстрый бой, случайные этажи и «клеточный» прогресс, который затягивает.',
    description:
      'Французская Motion Twin смешала рогалик, метроидванию и отточенный бой в духе souls-like. Каждый забег меняет замок, а смерть — не наказание, а часть плана.',
    why: 'Идеальный пример того, как ранний доступ помогает отполировать игру до идеала.',
    price: '$12.49',
    steamReviews: 158428,
    metacritic: 89,
    imageWidths: WIDTHS_DEFAULT,
    steamUrl: `${STEAM_APP_URL}/588650/`,
    requirements: {
      minimum: {
        os: 'Windows 7 и новее',
        cpu: 'Intel Core i5 и выше',
        ram: '2 ГБ',
        gpu: 'Nvidia 450 GTS / Radeon HD 5750 и лучше',
        storage: '500 МБ',
        directx: '9.1+ или OpenGL 3.2+',
      },
      recommended: {
        os: 'Windows 7 и новее',
        cpu: 'Intel Core i5 и выше',
        ram: '4 ГБ',
        gpu: 'Nvidia GTX 460 / Radeon HD 7800 и лучше',
        storage: '500 МБ',
        directx: '9.1+ или OpenGL 3.2+',
      },
    },
  },
  {
    id: 'firewatch',
    appId: 383870,
    title: 'Firewatch',
    developer: 'Campo Santo',
    publisher: 'Panic, Campo Santo',
    releaseDate: '9 февраля 2016',
    releaseYear: 2016,
    genres: ['Приключение'],
    genreLabel: 'Прогулка-детектив',
    pitch:
      'Лето в выжженных лесах Вайоминга, рация в руке и голос, который не даёт сойти с ума.',
    description:
      'Пожарный наблюдатель Генри прячется от личных проблем в лесу, а его единственный собеседник — напарница по рации. Тёплая история о побеге, одиночестве и последствиях выбора.',
    why: 'Показывает, что инди умеет рассказывать взрослые истории без единого выстрела.',
    price: '$19.99',
    steamReviews: 94771,
    metacritic: 81,
    imageWidths: WIDTHS_DEFAULT,
    steamUrl: `${STEAM_APP_URL}/383870/`,
    requirements: {
      minimum: {
        os: 'Windows 7 и новее (64 бит)',
        cpu: 'Intel Core i3 2,00 ГГц или аналог от AMD',
        ram: '6 ГБ',
        gpu: 'NVIDIA GeForce 450 и выше (1 ГБ памяти)',
        storage: '4 ГБ',
        directx: '11',
      },
      recommended: null,
    },
  },
  {
    id: 'peak',
    appId: 3527290,
    title: 'PEAK',
    developer: 'Team PEAK',
    publisher: 'Aggro Crab, Landfall',
    releaseDate: '16 июня 2025',
    releaseYear: 2025,
    genres: ['Экшен', 'Приключение', 'Кооп'],
    genreLabel: 'Кооп-восхождение',
    pitch:
      'Кооп-хит 2025 года: отряд потерявшихся скаутов лезет на гору, где одна ошибка стоит всем спуска.',
    description:
      'Соберите друзей и попробуйте добраться до вершины загадочного острова. Голод, холод, обрывы и физика, от которой хочется смеяться и плакать одновременно. Один из главных инди-хитов 2025 года.',
    why: 'Свежий пример того, как небольшая команда делает кооп-игру на сотни тысяч игроков.',
    price: '$4.95',
    steamReviews: 323245,
    metacritic: null,
    imageWidths: WIDTHS_PEAK,
    steamUrl: `${STEAM_APP_URL}/3527290/`,
    requirements: {
      minimum: {
        os: 'Windows 10 (64 бит)',
        cpu: 'Intel Core i5 2,5 ГГц или эквивалент',
        ram: '8 ГБ',
        gpu: 'GeForce GTX 1060 / Radeon RX 6600 XT',
        storage: '16 ГБ',
        directx: '12',
      },
      recommended: {
        os: 'Windows 11 (64 бит)',
        cpu: 'Intel Core i5 3,0 ГГц или AMD Ryzen 5 и выше',
        ram: '16 ГБ',
        gpu: 'GeForce RTX 2060 / Radeon RX 7600 XT',
        storage: '16 ГБ',
        directx: '12',
      },
    },
  },
  {
    id: 'ultrakill',
    appId: 1229490,
    title: 'ULTRAKILL',
    developer: 'Arsi «Hakita» Patala',
    publisher: 'New Blood Interactive',
    releaseDate: '3 сентября 2020',
    releaseYear: 2020,
    genres: ['Экшен'],
    genreLabel: 'Ретро-FPS',
    pitch:
      'Скоростной шутер, где кровь — это топливо, а стиль важнее выживания. DOOM для новой школы.',
    description:
      'Робот-паломник спускается в ад за кровью, чтобы не отключаться. Ультрабыстрый шутер, который сочетает динамику DOOM Eternal, систему стиля Devil May Cry и безумные комбо с оружием.',
    why: 'Один из самых громких инди-шутеров последних лет, выросший из демо в Steam.',
    price: '$22.49',
    steamReviews: 224096,
    metacritic: null,
    imageWidths: WIDTHS_DEFAULT,
    steamUrl: `${STEAM_APP_URL}/1229490/`,
    requirements: {
      minimum: {
        os: 'Windows 10 (64 бит)',
        cpu: 'Двухъядерный процессор 2,4 ГГц и выше',
        ram: '4 ГБ',
        gpu: 'GeForce GTX 560 или аналог',
        storage: '3 ГБ',
        directx: '11',
      },
      recommended: {
        os: 'Windows 11 (64 бит)',
        cpu: 'Четырёхъядерный процессор 3,1 ГГц и выше',
        ram: '8 ГБ',
        gpu: 'GeForce GTX 970 или аналог',
        storage: '3 ГБ',
        directx: '12',
      },
    },
  },
];

/** Карточки для коллажа в первом экране. */
export const HERO_COLLAGE = ['cuphead', 'peak', 'dead-cells'];

export const getGameById = (id) => GAMES.find((game) => game.id === id) ?? null;
