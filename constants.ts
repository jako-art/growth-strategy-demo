import { AnalysisItem, StrategyItem } from './types';

export const ANALYSIS_DATA: AnalysisItem[] = [
  {
    id: '1',
    title: 'ПРОБЛЕМНЫЕ МЕСТА',
    description: 'Ключевые барьеры, мешающие масштабированию и доверию.',
    type: 'problem',
    points: [
      'Чувство обмана: скидка якобы сгорает, но на сайте она доступна всем.',
      'Неожиданные продажи без прогрева: нет связки с примеркой профессии.',
      'Нет сильного оффера в конце: просто демонстрация без "one moment offer".',
      'Нет системы дожимов и триггеров в воронке.',
      'Однообразная коммуникация: нет вариативности (подарки vs продажа).',
      'Потеря мотивации в конце: сбор "звезд" ни к чему не ведет.'
    ]
  },
  {
    id: '2',
    title: 'СИЛЬНЫЕ СТОРОНЫ',
    description: 'Фундамент, на котором можно строить рост.',
    type: 'strength',
    points: [
      'Мягкая сила: продажи без агрессии, через доверие.',
      'Примерка профессии до покупки (вместо вебинаров).',
      'Aha-момент с первого видео: ощущение "я могу быть дизайнером".',
      'Хорошая игровая механика с поддержкой куратора.',
      'Удобная коммуникация.'
    ]
  }
];

export const STRATEGY_DATA: StrategyItem[] = [
  // Фикс проблем
  {
    id: 'f1',
    category: 'fix',
    action: 'Расширение боттлнека',
    mechanism: 'Добавить 2х этапную коммуникацию в Директе',
    expectation: 'Устранение узкого горлышка',
    metric: 'Рост перехода на ленд x1.5',
    impactLevel: 'high'
  },
  {
    id: 'f2',
    category: 'fix',
    action: 'Чекап воронки',
    mechanism: 'Проверить техническую часть, VPN, мобильную верстку.',
    expectation: 'Устранение потерь трафика',
    metric: 'Доходимость до 1-го видео +15%',
    impactLevel: 'high'
  },
  {
    id: 'f3',
    category: 'fix',
    action: 'Подстраховка',
    mechanism: 'Запасной вариант воронки на случай блокировок (др. мессенджеры/app).',
    expectation: 'Стабильность системы',
    metric: 'Сохранение 100% базы при сбоях',
    impactLevel: 'medium'
  },
  {
    id: 'f4',
    category: 'fix',
    action: 'Проблема доверия',
    mechanism: 'Запуск прогрева к офферу 40%+10%',
    expectation: 'Снятие барьеров покупки',
    metric: 'Рост конверсии в покупку +7%',
    impactLevel: 'high'
  },
  {
    id: 'f5',
    category: 'fix',
    action: 'Чистка навигации',
    mechanism: 'Сделать единый нейминг объектов и поменять CTA на кнопке',
    expectation: 'Снижение когнитивной нагрузки',
    metric: 'Юзеры не путаются (меньше отвалов)',
    impactLevel: 'medium'
  },
  {
    id: 'f6',
    category: 'fix',
    action: 'Проработка CRM',
    mechanism: 'Внедрение сегментации, персонализации и дожима клиентов',
    expectation: 'Системная работа с базой',
    metric: 'Рост CR в покупку +20%, Выручка +5%',
    impactLevel: 'high'
  },

  // Усиление намерения / Гипотезы
  {
    id: 'h1',
    category: 'hypothesis',
    action: 'Тест разных посылов на ленде реги',
    mechanism: 'Тест заголовков на основе инсайта (трансформация жизни, не просто курсы).',
    expectation: 'Попадание в боли ЦА',
    metric: 'Рост конверсии в регистрацию +15%',
    impactLevel: 'high'
  },
  {
    id: 'h2',
    category: 'hypothesis',
    action: 'Фикс кол-во мест и формы',
    mechanism: 'Использование дефицита мест и упрощение формы регистрации.',
    expectation: 'Снижение трения',
    metric: 'Рост CR формы +10%',
    impactLevel: 'medium'
  },
  {
    id: 'h3',
    category: 'hypothesis',
    action: 'Уменьшить время таймера',
    mechanism: 'Сокращение времени на принятие решения.',
    expectation: 'Усиление FOMO эффекта',
    metric: 'Рост CR в действие +3%',
    impactLevel: 'low'
  },
  {
    id: 'h4',
    category: 'hypothesis',
    action: 'Смена CTA таймера',
    mechanism: 'Смена текста на "место на мини курсе забронировано".',
    expectation: 'Чувство потери (Loss Aversion)',
    metric: 'Рост перехода к урокам +8%',
    impactLevel: 'medium'
  },
  {
    id: 'h5',
    category: 'hypothesis',
    action: 'Кружок с бесшовным онбордингом',
    mechanism: 'Видео-сообщение для мягкого вовлечения в мини-курс.',
    expectation: 'Эмоциональный контакт',
    metric: 'Start Rate +3%',
    impactLevel: 'high'
  },
  {
    id: 'h6',
    category: 'hypothesis',
    action: 'Смена сообщений после уроков',
    mechanism: 'Обновление копирайтинга + раскрытие темы стипендии.',
    expectation: 'Удержание внимания',
    metric: 'Рост CR в заявку на 10%',
    impactLevel: 'high'
  },
  {
    id: 'h7',
    category: 'hypothesis',
    action: 'Персонализация лендов',
    mechanism: 'Запуск анкетирования и адаптация контента под сегмент.',
    expectation: 'Релевантность предложения',
    metric: 'Рост переходов в миникурс на 25% и выручки 10%',
    impactLevel: 'high'
  },
  {
    id: 'h8',
    category: 'hypothesis',
    action: 'Тест открытой формы',
    mechanism: 'Тест попадания сразу на открытую форму на сайте со всеми заполненными данными.',
    expectation: 'Сокращение пути пользователя',
    metric: 'Рост CR в заявку на 5%',
    impactLevel: 'medium'
  },
  {
    id: 'h9',
    category: 'hypothesis',
    action: 'Усиление намерения (4 урок)',
    mechanism: 'Специальный блок мотивации на 4-м уроке.',
    expectation: 'Снижение оттока перед продажей',
    metric: 'Рост CR в оплату на 15%',
    impactLevel: 'medium'
  },
  {
    id: 'h10',
    category: 'hypothesis',
    action: 'Тест прогресс бара',
    mechanism: 'Визуализация прогресса прохождения мини курса.',
    expectation: 'Геймификация процесса',
    metric: 'Рост CR в оплату на 5%',
    impactLevel: 'low'
  },
  {
    id: 'h11',
    category: 'hypothesis',
    action: 'Рейтинг участников',
    mechanism: 'Добавление соревновательного элемента (челлендж).',
    expectation: 'Социальное доказательство и азарт',
    metric: 'Рост прохождения миникурса на 20%',
    impactLevel: 'medium'
  },
  {
    id: 'h12',
    category: 'hypothesis',
    action: 'Блюр на интересном месте',
    mechanism: 'Запуск видео и блюр контента для стимулирования регистрации/действия.',
    expectation: 'Любопытство (Curiosity Gap)',
    metric: 'Рост CR в начало мини курса на 10%',
    impactLevel: 'medium'
  },
  {
    id: 'h13',
    category: 'hypothesis',
    action: 'Подарок за регистрацию',
    mechanism: 'Оффер: "Регайся на курс и получи крутой подарок".',
    expectation: 'Повышение ценности действия',
    metric: 'CR в регистрацию +15%',
    impactLevel: 'medium'
  },
  {
    id: 'h14',
    category: 'hypothesis',
    action: 'Предложение трипваера',
    mechanism: 'Тест продажи недорогого продукта (Tripwire) в воронке.',
    expectation: 'Окупаемость трафика и квалификация',
    metric: 'Конверсия в покупку 3-5%',
    impactLevel: 'high'
  }
];