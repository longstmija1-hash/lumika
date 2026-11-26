/** Пакеты занятий репетиторства по 60 минут: объём → цена за занятие */

export const PRICING_HEADING = 'Стоимость занятий'

export const PRICING_SUB =
  'Сначала выберите формат занятий, затем пакет под вашу цель. Чем больше объём, тем ниже цена одного часа.'

export const PRICING_TRUST_POINTS = [
  'Честный формат: 45 минут в Стандарте и 60+ минут в Премиуме',
  'До 4 бесплатных занятий при первой покупке',
  'Оплата частями: уточните у менеджера',
]

export const HONEST_HOUR_UTP = {
  badge: 'Гарантия честного часа при покупке премиума',
  short: 'Для тарифа «Премиум» фиксируем честные 60+ минут индивидуальной работы.',
  note: 'В Премиуме урок длится 60+ минут: преподаватель не завершает занятие «по звонку», пока не закрыт учебный блок.',
}

export const BASE_LESSON_PRICE = 1600

export const SERVICE_LEVELS = [
  {
    id: 'standard',
    name: 'Занятие с ментором',
    duration: '60 минут',
    durationNote: 'полный час с преподавателем',
    features: [
      'Урок 60 минут с профильным преподавателем',
      'Школьная программа, ОГЭ и ЕГЭ по базе ФИПИ',
      'Ментор вручную проверяет домашние задания',
      'Еженедельный отчёт родителям',
    ],
    includesTier: null,
    dark: false,
  },
]

const PACKAGE_MATRIX = {
  standard: {
    listPerLesson: BASE_LESSON_PRICE,
    rows: [
      {
        id: 'standard-4',
        count: 4,
        perLesson: 1520,
        goal: 'Разобрать сложную тему или закрыть один пробел',
        popular: false,
      },
      {
        id: 'standard-8',
        count: 8,
        perLesson: 1450,
        goal: 'Подготовиться к контрольной или самостоятельной',
        popular: false,
      },
      {
        id: 'standard-16',
        count: 16,
        perLesson: 1390,
        goal: 'Закрыть пробелы за четверть без аврала',
        popular: false,
      },
      {
        id: 'standard-32',
        count: 32,
        perLesson: 1340,
        goal: 'Системная подготовка к ОГЭ или ЕГЭ',
        popular: true,
      },
      {
        id: 'standard-64',
        count: 64,
        perLesson: 1300,
        goal: 'Долгосрочная программа с максимальной выгодой',
        popular: false,
      },
    ],
  },
}

function buildPackages(levelId) {
  const tier = PACKAGE_MATRIX[levelId]
  if (!tier) return []

  return tier.rows.map((row) => {
    const original = tier.listPerLesson * row.count
    const current = row.perLesson * row.count
    const discount = Math.round((1 - current / original) * 100)

    return {
      ...row,
      bonus: 0,
      bonusBlock: false,
      original,
      current,
      discount,
      totalLessons: row.count,
    }
  })
}

export const LESSON_PACKAGES = {
  standard: buildPackages('standard'),
}

export const SUBJECT_RATES = [
  { label: 'Массмаркет: русский, математика', price: '1 200 ₽ / час' },
  { label: 'Нишевые предметы', price: '1 500 ₽ / час' },
  { label: 'IT для взрослых (нейросети, Photoshop)', price: '1 500–2 000 ₽ / час' },
]

export const WEBINARS_PRICING = {
  title: 'Вебинары (групповые)',
  items: [
    { label: 'Любой вебинар (групповой)', price: '450 ₽ / человек' },
  ],
}

export const COURSES_PRICING = {
  title: 'Методички и материалы',
  note: 'Готовые конспекты, шаблоны и материалы для самостоятельной практики.',
  price: 'от 2 990 ₽',
  hint: 'Подбор пакета и точной стоимости после заявки',
}

export const TARIFF_MODAL_MAP = {
  standard: 'standard',
  premium: 'premium',
}