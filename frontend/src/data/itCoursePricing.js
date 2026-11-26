// Monthly subscriptions from the 2026 business plan, paid directly to the
// school without bank loans. Kept apart from school packages so a change in
// tutoring prices does not silently change the published IT prices.
const PROGRAMMING_FORMATS = [
  { name: "Мини-группа до 6 человек", price: 5500 },
  { name: "«Базовый», 4 урока", price: 8400 },
  { name: "«Интенсив», 8 уроков", price: 14900 },
];

export const WEBINAR_PRICE = 990;

export const IT_COURSE_PRICING = [
  {
    name: "Логика",
    grades: "1–5 класс",
    duration: 60,
    result: "Своя игра или викторина в Scratch Pro",
    stages: [
      "Инженерная и математическая логика",
      "Цифровая грамотность и слепая печать",
      "Scratch Pro: истории, викторины и 2D-игры",
    ],
    formats: [
      { name: "Мини-группа", price: 4900 },
      { name: "Индивидуально, 4 урока", price: 6400 },
      { name: "Индивидуально, 8 уроков", price: 11900 },
    ],
  },
  {
    name: "Кодинг",
    grades: "6–8 класс",
    duration: 90,
    result: "Четыре пет-проекта в портфолио",
    stages: [
      "Python и JavaScript без страха",
      "Осознанный вайбкодинг и ручная отладка",
      "Мини-игры, Telegram-боты и веб-страницы",
    ],
    formats: PROGRAMMING_FORMATS,
  },
  {
    name: "Фриланс",
    grades: "8–11 класс",
    duration: 90,
    result: "Telegram Mini App и портфолио на GitHub",
    stages: [
      "Python, SQL, HTML/CSS, JavaScript и Git",
      "Сайты с бизнес-логикой и базами данных",
      "Код-ревью и заказы вместе с преподавателем",
    ],
    formats: PROGRAMMING_FORMATS,
  },
].map((course) => ({ ...course, price: course.formats[0].price }));

const ACCUSATIVE = { Логика: "Логику" };

export const inAccusative = (name) => ACCUSATIVE[name] ?? name;
export const formatRubles = (value) =>
  new Intl.NumberFormat("ru-RU").format(value);
export const describeItCourse = (course) =>
  `${course.name} · ${course.grades} · уроки по ${course.duration} минут · от ${course.price} ₽/мес`;
