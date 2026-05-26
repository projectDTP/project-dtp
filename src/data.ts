/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface DistrictStats {
  id: string;
  name: string;
  center: string;
  accidents2024: number;
  accidents2025: number;
  killed2024: number;
  killed2025: number;
  injured2024: number;
  injured2025: number;
  mainCause: string;
  riskLevel: 'high' | 'medium' | 'low';
  coordinates: { x: number; y: number }; // Relative coordinates for interactive layout map
  svgPath?: string; // High-quality stylized SVG path
}

export interface Hotspot {
  id: string;
  title: string;
  address: string;
  districtId: string;
  cause: string;
  accidentsCount: number;
  status: 'active' | 'under_repair' | 'cleared';
  solutions: string[];
}

export interface SafetyGuide {
  id: string;
  category: 'drivers' | 'pedestrians' | 'children' | 'winter_driving' | 'first_aid';
  title: string;
  icon: string;
  shortDesc: string;
  rules: string[];
}

export interface Complaint {
  id: string;
  userEmail: string;
  userName: string;
  districtId: string;
  location: string;
  hazardType: 'road_damage' | 'no_lighting' | 'no_signals' | 'no_crossing' | 'ice_snow' | 'other';
  description: string;
  date: string;
  status: 'pending' | 'taking_action' | 'resolved';
  likesCount: number;
}

export const DISTRICTS_LIST: DistrictStats[] = [
  {
    id: 'yoshkar-ola',
    name: 'г. Йошкар-Ола (городской округ)',
    center: 'Йошкар-Ола',
    accidents2024: 212,
    accidents2025: 198,
    killed2024: 6,
    killed2025: 4,
    injured2024: 245,
    injured2025: 220,
    mainCause: 'Нарушение правил проезда перекрестков и наезды на пешеходов',
    riskLevel: 'high',
    coordinates: { x: 50, y: 48 },
  },
  {
    id: 'medvedevsky',
    name: 'Медведевский район',
    center: 'пгт. Медведево',
    accidents2024: 114,
    accidents2025: 125,
    killed2024: 15,
    killed2025: 18,
    injured2024: 148,
    injured2025: 162,
    mainCause: 'Выезд на встречную полосу, скоростной режим на федеральных трассах',
    riskLevel: 'high',
    coordinates: { x: 45, y: 56 },
  },
  {
    id: 'zvenigovsky',
    name: 'Звениговский район',
    center: 'г. Звенигово',
    accidents2024: 78,
    accidents2025: 72,
    killed2024: 12,
    killed2025: 10,
    injured2024: 95,
    injured2025: 88,
    mainCause: 'ДТП на трассе А-295, несоблюдение дистанции и утомляемость водителей',
    riskLevel: 'high',
    coordinates: { x: 48, y: 78 },
  },
  {
    id: 'volzhsky',
    name: 'Волжский район & г. Волжск',
    center: 'г. Волжск',
    accidents2024: 92,
    accidents2025: 85,
    killed2024: 11,
    killed2025: 9,
    injured2024: 110,
    injured2025: 99,
    mainCause: 'Нарушение ПДД пешеходами, превышение скорости на въездных магистралях',
    riskLevel: 'high',
    coordinates: { x: 68, y: 85 },
  },
  {
    id: 'morkinsky',
    name: 'Моркинский район',
    center: 'пгт. Морки',
    accidents2024: 45,
    accidents2025: 41,
    killed2024: 7,
    killed2025: 5,
    injured2024: 58,
    injured2025: 52,
    mainCause: 'Управление ТС в состоянии опьянения, съезд в кювет',
    riskLevel: 'medium',
    coordinates: { x: 74, y: 62 },
  },
  {
    id: 'sovetsky',
    name: 'Советский район',
    center: 'пгт. Советский',
    accidents2024: 38,
    accidents2025: 42,
    killed2024: 4,
    killed2025: 6,
    injured2024: 49,
    injured2025: 55,
    mainCause: 'Несоблюдение очередности проезда, плохое состояние покрытия местных дорог',
    riskLevel: 'medium',
    coordinates: { x: 62, y: 46 },
  },
  {
    id: 'sernursky',
    name: 'Сернурский район',
    center: 'пгт. Сернур',
    accidents2024: 29,
    accidents2025: 25,
    killed2024: 3,
    killed2025: 2,
    injured2024: 38,
    injured2025: 31,
    mainCause: 'Столкновение на перекрестках равнозначных дорог, отсутствие освещения',
    riskLevel: 'medium',
    coordinates: { x: 75, y: 28 },
  },
  {
    id: 'gornomariysky',
    name: 'Горномарийский район & г. Козьмодемьянск',
    center: 'г. Козьмодемьянск',
    accidents2024: 42,
    accidents2025: 39,
    killed2024: 5,
    killed2025: 4,
    injured2024: 51,
    injured2025: 47,
    mainCause: 'ДТП на холмистом рельефе, непредоставление преимущества пешеходам',
    riskLevel: 'medium',
    coordinates: { x: 18, y: 72 },
  },
  {
    id: 'kilemarsky',
    name: 'Килемарский район',
    center: 'пгт. Килемары',
    accidents2024: 20,
    accidents2025: 24,
    killed2024: 4,
    killed2025: 5,
    injured2024: 26,
    injured2025: 30,
    mainCause: 'Наезды на диких животных (лоси, кабаны) в лесных зонах, съезды в кювет',
    riskLevel: 'low',
    coordinates: { x: 26, y: 42 },
  },
  {
    id: 'yurinsky',
    name: 'Юринский район',
    center: 'пгт. Юрино',
    accidents2024: 12,
    accidents2025: 10,
    killed2024: 1,
    killed2025: 0,
    injured2024: 15,
    injured2025: 12,
    mainCause: 'Управление мототранспортом без шлема и прав, неосвещенные обочины',
    riskLevel: 'low',
    coordinates: { x: 10, y: 48 },
  },
  {
    id: 'orshansky',
    name: 'Оршанский район',
    center: 'пгт. Оршанка',
    accidents2024: 23,
    accidents2025: 19,
    killed2024: 2,
    killed2025: 1,
    injured2024: 29,
    injured2025: 22,
    mainCause: 'Превышение скорости на трассе «Вятка» Р-176',
    riskLevel: 'low',
    coordinates: { x: 44, y: 24 },
  },
  {
    id: 'mari-tureksky',
    name: 'Мари-Турекский район',
    center: 'пгт. Мари-Турек',
    accidents2024: 21,
    accidents2025: 17,
    killed2024: 3,
    killed2025: 1,
    injured2024: 26,
    injured2025: 20,
    mainCause: 'Столкновения из-за неблагоприятных погодных условий на открытых участках',
    riskLevel: 'low',
    coordinates: { x: 90, y: 38 },
  },
  {
    id: 'novotoryalsky',
    name: 'Новоторъяльский район',
    center: 'пгт. Новый Торъял',
    accidents2024: 18,
    accidents2025: 15,
    killed2024: 2,
    killed2025: 1,
    injured2024: 22,
    injured2025: 18,
    mainCause: 'Превышение безопасной скорости на поворотах, отсутствие дорожной разметки',
    riskLevel: 'low',
    coordinates: { x: 60, y: 24 },
  },
  {
    id: 'kuzhenersky',
    name: 'Куженерский район',
    center: 'пгт. Куженер',
    accidents2024: 15,
    accidents2025: 14,
    killed2024: 1,
    killed2025: 1,
    injured2024: 19,
    injured2025: 17,
    mainCause: 'Съезды с дороги в зимнее время года из-за обледенения',
    riskLevel: 'low',
    coordinates: { x: 70, y: 42 },
  },
  {
    id: 'paranginsky',
    name: 'Параньгинский район',
    center: 'пгт. Параньга',
    accidents2024: 14,
    accidents2025: 12,
    killed2024: 1,
    killed2025: 1,
    injured2024: 18,
    injured2025: 15,
    mainCause: 'Нарушение правил маневрирования тракторной и сельскохозяйственной техники',
    riskLevel: 'low',
    coordinates: { x: 82, y: 50 },
  }
];

export const HOTSPOTS_LIST: Hotspot[] = [
  {
    id: 'h1',
    title: 'Пересечение улицы Йывана Кырли и Баумана (г. Йошкар-Ола)',
    address: 'г. Йошкар-Ола, ул. Йывана Кырли, д. 15',
    districtId: 'yoshkar-ola',
    cause: 'Неправильный выбор дистанции и высокая интенсивность левых поворотов в часы пик.',
    accidentsCount: 14,
    status: 'active',
    solutions: ['Установить дополнительную стрелку светофора для левого поворота', 'Усилить контроль камерами фотовидеофиксации']
  },
  {
    id: 'h2',
    title: 'Развязка перед Кокшайским трактом (Р-176 «Вятка», 19-й км)',
    address: 'Медведевский р-н, Кокшайский проезд',
    districtId: 'medvedevsky',
    cause: 'Высокая скорость на въезде на развязку, обгоны в запрещенных местах, плохая видимость ночью.',
    accidentsCount: 19,
    status: 'under_repair',
    solutions: ['Обустройство разделительного барьера', 'Установка шериф-балок (имитаторов мигалок)', 'Расширение полосы торможения']
  },
  {
    id: 'h3',
    title: 'Поворот на Звенигово на трассе А-295 (Йошкар-Ола — Зеленодольск)',
    address: 'Звениговский р-н, 42-й км трассы А-295',
    districtId: 'zvenigovsky',
    cause: 'Непредоставление преимущества при выезде со второстепенной дороги звениговского направления.',
    accidentsCount: 11,
    status: 'active',
    solutions: ['Строительство круговой развязки средней интенсивности', 'Установка предупреждающих шумовых полос']
  },
  {
    id: 'h4',
    title: 'Пешеходный переход у ТЦ «Zelen» (г. Волжск)',
    address: 'г. Волжск, ул. Ленина, д. 48',
    districtId: 'volzhsky',
    cause: 'Высокая аварийность с участием пешеходов из-за недостаточного освещения в темное время.',
    accidentsCount: 9,
    status: 'cleared',
    solutions: ['Смонтирована проекционная зебра', 'Установлены яркие светодиодные светильники направленного света']
  },
  {
    id: 'h5',
    title: 'Спуск к мосту через реку Волга (Козьмодемьянский тракт)',
    address: 'Горномарийский р-н, 78-й км Р-173',
    districtId: 'gornomariysky',
    cause: 'Потеря контроля над управлением грузового транспорта при спуске из-за перегрева тормозов зимой.',
    accidentsCount: 8,
    status: 'active',
    solutions: ['Создание аварийного тупикового улавливающего кармана', 'Установка знака ограничения скорости до 40 км/ч для большегрузов']
  },
  {
    id: 'h6',
    title: 'Лесной перегон Оршанка — граница с Кировской областью (Р-176)',
    address: 'Оршанский р-н, 115-121 км автодороги «Вятка»',
    districtId: 'orshansky',
    cause: 'Частые наезды на лосей в период сезонной миграции в сумерках.',
    accidentsCount: 7,
    status: 'under_repair',
    solutions: ['Установка забора из сетки вдоль леса', 'Монтаж тепловых датчиков обнаружения крупных животных']
  }
];

export const SAFETY_GUIDES: SafetyGuide[] = [
  {
    id: 'g1',
    category: 'drivers',
    title: 'Безопасное вождение на пригородных трассах Марий Эл',
    icon: 'Navigation',
    shortDesc: 'Правила поведения на федеральной автодороге «Вятка» (Р-176) и оживленном Кокшайском тракте.',
    rules: [
      'Соблюдайте дистанцию не менее 3-4 секунд до впереди идущего автомобиля во время тумана с водохранилищ.',
      'Не выезжайте на обгон на затяжных поворотах в Медведевском и Кокшайском лесничествах — видимость там крайне коварна.',
      'Каждые 2 часа пути делайте остановку на 10-15 минут для отдыха и разминки глаз, особенно на ночном перегоне Р-176.',
      'Помните, что обочина лесных дорог часто мягкая или размытая — заезжать на нее на скорости строго запрещено.'
    ]
  },
  {
    id: 'g2',
    category: 'winter_driving',
    title: 'Подготовка и езда в зимних условиях (ледяной дождь и колея)',
    icon: 'Snowflake',
    shortDesc: 'Особенности вождения на обледенелых дорогах Параньгинского и Мари-Турекского районов.',
    rules: [
      'При появлении ледяного налета снизьте среднюю скорость на 30-40% от разрешенной.',
      'Избегайте резких ускорений и резкого торможения — используйте торможение двигателем.',
      'Учитывайте глубокую грунтовую и асфальтовую колею: при выходе из колеи удерживайте руль крепко, не допуская заноса задней оси.',
      'Всегда возите в багажнике незамерзающую жидкость, теплую куртку и буксировочный трос на случай съезда в кювет.'
    ]
  },
  {
    id: 'g3',
    category: 'pedestrians',
    title: 'Пешеходам: Будьте заметны на дорогах Йошкар-Олы',
    icon: 'Activity',
    shortDesc: 'Световозвращающие элементы (фликеры) и безопасный переход улиц в Йошкар-Оле и Волжске.',
    rules: [
      'Вне населенных пунктов (пригородные зоны) пешеход ОБЯЗАН иметь при себе световозвращающие элементы.',
      'Фликеры должны располагаться на уровне груди, рукавов, рюкзаков со всех четырех сторон, чтобы водитель видел вас за 150 метров.',
      'Перед шагом на переход убедитесь, что ВСЕ автомобили остановились. Левый ряд может стать препятствием видимости для правого!',
      'При плохой погоде (дождь, снегопад) раскрывайте зонтик так, чтобы он не закрывал обзор слева и справа.'
    ]
  },
  {
    id: 'g4',
    category: 'children',
    title: 'Перевозка детей и детские автокресла в Марий Эл',
    icon: 'Shield',
    shortDesc: 'Требования законодательства для юных пассажиров на дорогах республики.',
    rules: [
      'Дети до 7 лет на заднем сиденье должны перевозиться СТРОГО в сертифицированных детских удерживающих устройствах (ISOFIX/ремни).',
      'Дети от 7 до 11 лет включительно на заднем сиденье могут пристегиваться штатным ремнем, но кресло крайне рекомендуется для роста ниже 150 см.',
      'На переднем сиденье ребенок до 11 лет включительно может ехать ТОЛЬКО в автокресле. Подушка безопасности должна быть отключена при установке против хода движения.',
      'Ни при каких обстоятельствах не держите ребенка на руках во время движения!'
    ]
  }
];

export const PRESET_COMPLAINTS: Complaint[] = [
  {
    id: 'c1',
    userEmail: 'ivanov@yandex.ru',
    userName: 'Иван Петров',
    districtId: 'medvedevsky',
    location: 'Поворот на посёлок Руэм, улица Лесная',
    hazardType: 'road_damage',
    description: 'Огромная яма прямо перед пешеходным переходом. Водители резко тормозят или выезжают на встречную полосу, чтобы ее объехать! Создается аварийная ситуация.',
    date: '2026-05-15',
    status: 'taking_action',
    likesCount: 24
  },
  {
    id: 'c2',
    userEmail: 'smirnova@mail.ru',
    userName: 'Елена С.',
    districtId: 'yoshkar-ola',
    location: 'Перекресток Воинов-Интернационалистов и Петрова',
    hazardType: 'no_lighting',
    description: 'Светофор работает некорректно — зеленая фаза для пешеходов всего 10 секунд, за которые пожилые люди не успевают перейти 6 полос. Также отсутствует подсветка над зеброй.',
    date: '2026-05-20',
    status: 'pending',
    likesCount: 15
  },
  {
    id: 'c3',
    userEmail: 'volzhsk_driver@gmail.com',
    userName: 'Алексей М.',
    districtId: 'volzhsky',
    location: 'Трасса Волжск — Йошкар-Ола, около СНТ Волгарь',
    hazardType: 'no_crossing',
    description: 'Необходим пешеходный переход с мигающим светофором типа Т.7. Дачники постоянно перебегают трассу в темноте, рискуя жизнью.',
    date: '2026-05-22',
    status: 'resolved',
    likesCount: 42
  }
];
