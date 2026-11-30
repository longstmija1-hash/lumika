"use client";

import PrivacyLink from "../../components/PrivacyLink";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Binary,
  Braces,
  Check,
  Calculator,
  Atom,
  PenLine,
  Landmark,
  Scale,
  Languages,
  BookOpen,
  Compass,
  MessageCircle,
  ShieldCheck,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { trackFunnel } from "../../lib/funnelAnalytics";
import "../../components/CourseRoadmap.css";
import DirectionSwitch, {
  DirectionBridge,
} from "../../components/DirectionSwitch";
import LeadForm from "../../components/landing/LeadForm";
import {
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  TEACHERS,
} from "../../data/landingContent";
import {
  BASE_LESSON_PRICE,
  LESSON_PACKAGES,
  SERVICE_LEVELS,
} from "../../data/lessonPackages";
import "../studio.css";
import "../studio-polish.css";
import "./school.css";
import ReferenceHero from "../../components/ReferenceHero";

const subjects = [
  {
    name: "Математика",
    icon: Calculator,
    sign: "x² + y²",
    caption: "Логика вместо страха формул",
    text: "От пробелов в алгебре до задач второй части. Учимся видеть способ решения и объяснять каждый шаг.",
    tags: ["Алгебра и геометрия", "База и профиль"],
  },
  {
    name: "Физика",
    icon: Atom,
    sign: "F = ma",
    caption: "Понимать, как устроен мир",
    text: "Явления, схемы и задачи: связываем формулы с тем, что происходит вокруг. Практикуемся на школьных и экзаменационных заданиях.",
    tags: ["Законы и явления", "Решение задач"],
  },
  {
    name: "Русский язык",
    icon: PenLine,
    sign: "А → Я",
    caption: "Мысли, которые звучат точно",
    text: "Орфография, пунктуация, сочинения и анализ текста. Разбираем правила и учимся применять их самостоятельно.",
    tags: ["Грамотность", "Сочинение"],
  },
  {
    name: "История",
    icon: Landmark,
    sign: "XIX → XX",
    caption: "За датами — связи и смыслы",
    text: "От событий к пониманию эпох. Выстраиваем хронологию, разбираем причины и последствия, работаем с источниками.",
    tags: ["Хронология", "Источники и аргументы"],
  },
  {
    name: "Обществознание",
    icon: Scale,
    sign: "человек ↔ общество",
    caption: "Разбираться в жизни общества",
    text: "Право, политика и экономика через понятные примеры. Учимся аргументировать позицию и отвечать по существу.",
    tags: ["Кейсы и понятия", "Аргументация"],
  },
  {
    name: "Английский язык",
    icon: Languages,
    sign: "Hello, world.",
    caption: "Язык для общения и экзаменов",
    text: "Грамматика, лексика, письмо и аудирование. Добавляем разговорную практику и разбираем экзаменационные форматы.",
    tags: ["Speaking & listening", "Grammar & writing"],
  },
  {
    name: "Информатика",
    icon: Binary,
    sign: "1 байт = 8 бит",
    caption: "Алгоритмы, логика и код",
    text: "Системы счисления, логика, алгоритмы и программирование. Разбираем задачи ОГЭ и ЕГЭ и учимся решать их на Python.",
    tags: ["ОГЭ и ЕГЭ", "Задачи на Python"],
  },
];
const goals = [
  "Подтянуть знания",
  "Подготовиться к ОГЭ",
  "Подготовиться к ЕГЭ",
];
const rhythmLabel = {
  4: "2 недель",
  8: "месяца",
  16: "2 месяцев",
  32: "4 месяцев",
  64: "8 месяцев",
};
const lessonsWord = (n) => {
  const n10 = n % 10;
  const n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return "занятие";
  if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return "занятия";
  return "занятий";
};
const reviews = [
  {
    name: "Анна Л.",
    who: "мама девятиклассника",
    exam: "ОГЭ · математика",
    before: "14",
    after: "26",
    scale: "из 31",
    text: "В сентябре пробник был на 14. Геометрию разобрали по шагам, и каждую неделю я видела, что именно сдано. На ОГЭ — 26 баллов.",
  },
  {
    name: "Игорь П.",
    who: "11 класс",
    exam: "ЕГЭ · профиль",
    before: "56",
    after: "82",
    scale: "из 100",
    text: "Казалось, 56 — потолок. За четыре месяца добрали вторую часть: не ответы, а способ. На ЕГЭ по профилю — 82.",
  },
  {
    name: "Светлана К.",
    who: "мама одиннадцатиклассницы",
    exam: "ЕГЭ · русский",
    before: "63",
    after: "89",
    scale: "из 100",
    text: "Сочинение сыпалось на аргументах. Ментор возвращал текст с пометками, не общей похвалой. Итог — 89.",
  },
  {
    name: "Денис М.",
    who: "9 класс",
    exam: "ОГЭ · физика",
    before: "22",
    after: "38",
    scale: "из 45",
    text: "Формулы знал, оформление задач — нет. Начали с того, как записывать решение. Пробник 22, экзамен 38.",
  },
];
const faq = [
  [
    "Сколько стоит знакомство и нужно ли готовиться?",
    "Знакомство полностью бесплатное и длится 20–30 минут. Обсудим вашу задачу, опыт ребёнка и формат занятий. Это беседа, готовиться и выполнять задания заранее не нужно.",
  ],
  [
    "Можно заниматься только одним предметом?",
    "Да. Можно выбрать один предмет или несколько. Начинаем с цели и уровня ученика, затем обсуждаем посильную нагрузку и расписание.",
  ],
  [
    "Чем подготовка к экзамену отличается от школьной программы?",
    "В школьной программе разбираем текущие темы и пробелы. В подготовке к ОГЭ или ЕГЭ добавляем работу с форматом заданий по базе ФИПИ, критериями ответа и разбором пробных вариантов.",
  ],
  [
    "Как проходят занятия?",
    "Онлайн, по 60 минут, в нашем виртуальном классе с интерактивной доской. Разбираем тему, решаем задачи, обсуждаем ошибки и закрепляем материал. Для занятий нужен компьютер или ноутбук, интернет и микрофон.",
  ],
  [
    "Кто ведёт урок, а кто пишет родителям?",
    "Урок ведёт преподаватель по предмету. Ментор вручную проверяет домашние задания и раз в неделю пишет, что получилось и что повторить. Преподавателя под класс и цель называем на знакомстве. Николай К. отвечает за школьное направление и сам ведёт математику, физику и русский язык.",
  ],
  [
    "Как родитель узнает о прогрессе?",
    "За учеником закреплён ментор: он вручную проверяет домашние задания, следит за регулярностью занятий и каждую неделю отчитывается родителям. В кабинете родителя видны проверенные работы, комментарии, посещаемость и прогноз баллов.",
  ],
  [
    "Как выбрать пакет занятий?",
    "Ориентируемся на задачу: отдельная тема, пробелы за четверть или подготовка к экзамену. Разовое занятие стоит 1 600 ₽, в пакетах — от 1 520 до 1 300 ₽ за занятие. Оплата напрямую школе, без банковских кредитов.",
  ],
  [
    "Можно совмещать школьные предметы и программирование?",
    "Да. Логика, программирование и школьные предметы — направления одной школы. Для логики и программирования есть отдельная страница: переключатель сверху всегда поможет вернуться. Совместную нагрузку обсудим на консультации.",
  ],
];
function Button({
  children,
  href = "#school-enroll",
  onClick,
  secondary = false,
}) {
  return (
    <a
      className={`studio-button ${secondary ? "secondary" : ""}`}
      href={href}
      onClick={onClick}
    >
      {children}
      <ArrowUpRight size={19} />
    </a>
  );
}
function Brand() {
  return (
    <Link
      href="/school"
      className="brand"
      aria-label="Люмика — школа и экзамены"
    >
      <span className="brand-symbol">
        <Braces size={24} />
      </span>
      люмика<span className="brand-dot">®</span>
    </Link>
  );
}
export default function SchoolPage() {
  const [menu, setMenu] = useState(false),
    [subject, setSubject] = useState("Математика"),
    [grade, setGrade] = useState("9"),
    [goal, setGoal] = useState(goals[1]),
    [count, setCount] = useState(32),
    [success, setSuccess] = useState(false);
  const packages = LESSON_PACKAGES.standard;
  const selected = packages.find((p) => p.count === count) || packages[0];
  const tier = SERVICE_LEVELS[0];
  const teacher = TEACHERS.find((t) => t.name === "Николай К.");
  const program = `Школа и экзамены · ${subject} · ${grade} класс · ${goal} · ${count} занятий`;
  const money = (n) => new Intl.NumberFormat("ru-RU").format(n);
  const packageLabel = `${count} ${lessonsWord(count)} · ${money(selected.current)} ₽`;
  const recommendedFor = (nextGoal) => (nextGoal === goals[0] ? 8 : 32);
  const chooseSubject = (name) => {
    setSubject(name);
    trackFunnel("course_select", name);
    setSuccess(false);
  };
  const changeGoal = (nextGoal) => {
    setGoal(nextGoal);
    setCount(recommendedFor(nextGoal));
    setSuccess(false);
  };
  const changeGrade = (value) => {
    setGrade(value);
    setSuccess(false);
    if (
      (goal === goals[1] && value !== "9") ||
      (goal === goals[2] && !["10", "11"].includes(value))
    )
      changeGoal(goals[0]);
  };
  useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.06 },
    );
    document
      .querySelectorAll(".school-site .reveal")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <div className="studio school-site" id="school-top">
      <a href="#school-main" className="skip-link">
        К содержимому
      </a>
      <header className="studio-header ref-header">
        <DirectionSwitch active="school" />
        <div className="header-inner">
          <Brand />
          <nav
            id="school-navigation"
            className={menu ? "nav-open" : ""}
            aria-label="Навигация школьного направления"
          >
            {[
              ["#subjects", "Предметы"],
              ["#school-reviews", "Баллы"],
              ["#school-method", "Как учим"],
              ["#school-pricing", "Стоимость"],
              ["#school-faq", "Вопросы"],
            ].map(([href, label]) => (
              <a key={href} href={href} onClick={() => setMenu(false)}>
                {label}
              </a>
            ))}
          </nav>
          <a
            className="header-cta"
            href="#school-enroll"
            onClick={() => setMenu(false)}
          >
            Первое бесплатное занятие
            <ArrowUpRight size={16} />
          </a>
          <button
            className="menu-toggle"
            aria-label={menu ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menu}
            aria-controls="school-navigation"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="school-main">
        <ReferenceHero school />
        <div className="section school-principles">
          <div>
            <BookOpen />
            <span>
              <strong>Преподаватель ведёт урок</strong>60 минут по предмету,
              который выбрали.
            </span>
          </div>
          <div>
            <Check />
            <span>
              <strong>Ментор проверяет ДЗ</strong>Вручную, не нейросетью.
            </span>
          </div>
          <div>
            <MessageCircle />
            <span>
              <strong>Родителю — отчёт</strong>Каждую неделю: что вышло и что
              повторить.
            </span>
          </div>
        </div>
        <section id="school-reviews" className="section section-space school-reviews reveal">
          <div className="section-heading">
            <div>
              <span className="eyebrow">С ПРОБНИКА ДО ЭКЗАМЕНА</span>
              <h2>
                Баллы,
                <br />
                которые выросли.
              </h2>
            </div>
            <p>
              Четыре истории: какой был пробник и какой балл получился на
              экзамене.
            </p>
          </div>
          <div className="school-review-grid">
            {reviews.map((review) => (
              <article key={review.name}>
                <div className="school-score">
                  <span>
                    <small>Пробник</small>
                    <b>{review.before}</b>
                  </span>
                  <i aria-hidden="true" />
                  <span>
                    <small>Экзамен</small>
                    <strong>
                      {review.after}
                      <em>{review.scale}</em>
                    </strong>
                  </span>
                </div>
                <p>{review.text}</p>
                <footer>
                  <b>{review.name}</b>
                  <span>{review.who}</span>
                  <em>{review.exam}</em>
                </footer>
              </article>
            ))}
          </div>
        </section>
        <section id="subjects" className="section section-space reveal">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                СЕМЬ ПРЕДМЕТОВ. ОДИН ПОНЯТНЫЙ ПОДХОД.
              </span>
              <h2>
                Уверенность начинается
                <br />с понимания.
              </h2>
            </div>
            <p>
              Один сложный предмет или несколько направлений — составим
              программу под вашу задачу.
            </p>
          </div>
          <div className="school-subjects">
            {subjects.map((s, i) => (
              <article
                className={`school-subject subject-tone-${i % 3}`}
                key={s.name}
              >
                <div className="school-subject-top">
                  <s.icon size={26} />
                  <span>0{i + 1} / ПРЕДМЕТ</span>
                </div>
                <div className="subject-symbol" aria-hidden="true">
                  {s.sign}
                </div>
                <h3>{s.name}</h3>
                <strong>{s.caption}</strong>
                <p>{s.text}</p>
                <div className="subject-tags">
                  {s.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <a
                  href="#school-finder"
                  onClick={() => chooseSubject(s.name)}
                  aria-label={`Подобрать программу: ${s.name}`}
                >
                  Подобрать программу
                  <ArrowUpRight size={19} />
                </a>
              </article>
            ))}
          </div>
        </section>
        <section id="school-finder" className="section school-finder reveal">
          <div>
            <span className="eyebrow">ПЛАН ПОД ЦЕЛЬ, НЕ НАБОР ЗАНЯТИЙ</span>
            <h2>
              Какая задача
              <br />
              сейчас важнее?
            </h2>
            <p>
              Предмет, класс и цель сразу собирают пакет: сколько занятий и
              сколько это месяцев при двух уроках в неделю.
            </p>
            <div className="finder-note">
              <ShieldCheck size={18} />
              Подбор без регистрации
            </div>
            <div className="school-route-note">
              <Compass size={25} />
              <span>
                Интересы и нагрузка ребёнка важнее универсальной программы.
              </span>
            </div>
          </div>
          <div className="school-picker">
            <label htmlFor="school-subject">01 · Предмет</label>
            <select
              id="school-subject"
              value={subject}
              onChange={(e) => chooseSubject(e.target.value)}
            >
              {subjects.map((s) => (
                <option key={s.name}>{s.name}</option>
              ))}
            </select>
            <label htmlFor="school-grade">
              02 · В каком классе учится ребёнок?
            </label>
            <select
              id="school-grade"
              value={grade}
              onChange={(e) => changeGrade(e.target.value)}
            >
              {["1–4", "5", "6", "7", "8", "9", "10", "11"].map((g) => (
                <option key={g} value={g}>
                  {g} класс
                </option>
              ))}
            </select>
            <fieldset>
              <legend>03 · Ваша цель</legend>
              <div className="school-goals">
                {goals.map((g, i) => (
                  <button
                    key={g}
                    type="button"
                    aria-pressed={goal === g}
                    disabled={
                      (i === 1 && grade !== "9") ||
                      (i === 2 && !["10", "11"].includes(grade))
                    }
                    onClick={() => changeGoal(g)}
                  >
                    {g}
                  </button>
                ))}
              </div>
              <p>ОГЭ — для 9 класса, ЕГЭ — для 10–11 классов.</p>
            </fieldset>
            <div className="school-recommendation" aria-live="polite">
              <span className="eyebrow">ВАША ТОЧКА СТАРТА</span>
              <h3>
                {subject} · {grade} класс
              </h3>
              <p>
                {count} {lessonsWord(count)} · два в неделю · около{" "}
                {rhythmLabel[count]}.{" "}
                {selected.goal}. На знакомстве сверим уровень и назовём
                преподавателя.
              </p>
              <Button onClick={() => setSuccess(false)}>
                Обсудить этот план
              </Button>
            </div>
          </div>
        </section>
        <section id="school-method" className="section section-space reveal">
          <div className="section-heading">
            <div>
            <span className="eyebrow">ДВА ЗАНЯТИЯ В НЕДЕЛЮ</span>
            <h2>
              Один ритм.
              <br />
              Три понятных шага.
            </h2>
          </div>
          <p>
            Знакомство, урок и отчёт родителю. Преподаватель учит, ментор
            проверяет.
          </p>
        </div>
        <div className="school-rhythm">
          {[
            [
              "01",
              "Знакомство",
              "20–30 минут, без домашки. Называем предмет, цель и преподавателя, который возьмёт этот класс.",
            ],
            [
              "02",
              "Урок",
              "60 минут: тема, задача, ошибка, следующий шаг. Формат ОГЭ и ЕГЭ подключаем, когда это ваша цель.",
            ],
            [
              "03",
              "Отчёт",
              "Ментор вручную проверяет ДЗ и раз в неделю пишет родителю, что получилось и что повторить.",
            ],
          ].map(([n, title, text]) => (
            <article key={n}>
              <span>{n}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
        <section className="school-mentor-zone">
          <div className="section school-mentor">
            <div>
              <span className="eyebrow">КТО ВЫЙДЕТ НА УРОК</span>
              <h2>
                Преподаватель
                <br />
                под предмет.
              </h2>
              <p>
                Николая видит не каждый ученик. Он собирает школьное
                направление. Кто ведёт именно ваш предмет, говорим на
                знакомстве — после класса и цели.
              </p>
            </div>
            <article>
              <div className="school-mentor-top">
                <span>
                  <img
                    src="/nikolay-portrait.jpg"
                    alt="Николай К., сооснователь школьного направления"
                    width="64"
                    height="64"
                    loading="lazy"
                  />
                </span>
                <div>
                  <h3>{teacher.name}</h3>
                  <p>Руководитель школьного направления</p>
                </div>
              </div>
              <p>
                Сам ведёт математику, физику и русский язык. Остальные предметы
                — у преподавателей направления, которых подбираем под ученика.
              </p>
              <div className="subject-tags">
                <span>Понятные объяснения</span>
                <span>Движение по шагам</span>
              </div>
            </article>
          </div>
        </section>
        <section id="school-pricing" className="section section-space reveal">
          <div className="section-heading">
            <div>
              <span className="eyebrow">ПАКЕТ ПОД ВАШУ ЗАДАЧУ</span>
              <h2>
                Понятные условия.
                <br />
                Без сложного выбора.
              </h2>
            </div>
            <p>
              Два занятия в неделю. Чем длиннее пакет, тем ниже цена одного
              урока. Для ОГЭ и ЕГЭ берём 32 занятия — около 4 месяцев.
            </p>
          </div>
          <div className="school-pricing-grid">
            <div className="school-tiers">
              {[
                [
                  "Преподаватель",
                  tier.duration,
                  "Ведёт урок: тема, задачи и, если это цель, формат ОГЭ или ЕГЭ по базе ФИПИ.",
                ],
                [
                  "Ментор",
                  "каждую неделю",
                  "Вручную проверяет домашние задания и пишет родителю, что получилось и что повторить.",
                ],
              ].map(([role, rhythm, text]) => (
                <article key={role}>
                  <div>
                    <span>{role}</span>
                    <strong>{rhythm}</strong>
                    <i>
                      <Check size={17} />
                    </i>
                  </div>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <div className="school-package">
              <span className="eyebrow">КОЛИЧЕСТВО ЗАНЯТИЙ</span>
              <div className="package-options">
                {packages.map((p) => (
                  <button
                    key={p.count}
                    aria-pressed={count === p.count}
                    onClick={() => {
                      setCount(p.count);
                      setSuccess(false);
                    }}
                  >
                    {p.count}
                  </button>
                ))}
              </div>
              <div className="package-price" aria-live="polite">
                <strong>
                  {money(selected.current)} <span>₽</span>
                </strong>
                <p>
                  {money(selected.perLesson)} ₽ за занятие вместо{" "}
                  {money(BASE_LESSON_PRICE)} ₽ · {tier.duration}
                </p>
              </div>
              <p className="package-rhythm">
                2 занятия в неделю · около {rhythmLabel[count]}
                {count === recommendedFor(goal) ? " · под эту цель" : ""}
              </p>
              <p className="package-explanation">{selected.goal}</p>
              <Button onClick={() => setSuccess(false)}>
                Обсудить пакет<small>{count} {lessonsWord(count)}</small>
              </Button>
              <p className="package-footnote">
                Оставление заявки не обязывает к покупке.
              </p>
            </div>
          </div>
        </section>
        <section id="school-faq" className="section faq-section reveal">
          <div>
            <span className="eyebrow">ОТВЕЧАЕМ ПО СУЩЕСТВУ</span>
            <h2>
              Перед началом
              <br />
              важно разобраться.
            </h2>
            <p>
              Можно и просто позвонить:
              <br />
              <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>
            </p>
          </div>
          <div className="faq-list">
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <ChevronDown size={19} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="school-enroll" className="section enroll-section reveal">
          <div className="enroll-copy">
            <span className="eyebrow">НАЧНЁМ С ВАШЕЙ ЗАДАЧИ</span>
            <h2>
              Первый шаг —<br />
              <span>поговорить.</span>
            </h2>
            <p>
              Расскажите, что сейчас даётся трудно. Вместе найдём точку старта и
              обсудим подходящий формат.
            </p>
            <div className="trial-facts">
              <span>20–30 минут</span>
              <span>Полностью бесплатно</span>
              <span>Онлайн-знакомство</span>
            </div>
            <div className="enroll-checks">
              <span>
                <Check />
                Уточним цель и уровень
              </span>
              <span>
                <Check />
                Обсудим расписание и стоимость
              </span>
              <span>
                <Check />
                Ответим на вопросы об обучении
              </span>
            </div>
            <div className="school-selection-summary">
              <BookOpen />
              <div>
                <strong>
                  {subject} · {grade} класс
                </strong>
                <span>{goal}</span>
                <small>{packageLabel}</small>
              </div>
              <a href="#school-finder">
                Изменить
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
          <div className="enroll-form">
            {success ? (
              <div className="form-success" role="status">
                <span>
                  <Check size={30} />
                </span>
                <h3>Заявка отправлена</h3>
                <p>
                  Команда Люмики позвонит по указанному номеру, чтобы
                  согласовать бесплатное знакомство на 20–30 минут.
                </p>
                <button
                  className="studio-button secondary"
                  onClick={() => setSuccess(false)}
                >
                  Отправить ещё одну заявку
                </button>
              </div>
            ) : (
              <>
                <h3>Запись на бесплатное занятие</h3>
                <p>Бесплатно · 20–30 минут · без подготовки</p>
                <label className="program-label" htmlFor="school-enroll-subject">
                  Предмет
                </label>
                <select
                  id="school-enroll-subject"
                  value={subject}
                  onChange={(e) => chooseSubject(e.target.value)}
                >
                  {subjects.map((item) => (
                    <option key={item.name}>{item.name}</option>
                  ))}
                </select>
                <div className="school-enroll-price" aria-live="polite">
                  <strong>
                    {money(selected.perLesson)} ₽ за занятие · {subject}
                  </strong>
                  {grade} класс · уроки по 60 минут · {goal}
                </div>
                <LeadForm
                  id="school-lead-form"
                  showTitle={false}
                  showSocialProof={false}
                  initialData={{
                    selectedProgram: program,
                    selectedTariff: packageLabel,
                  }}
                  submitLabel="Записаться на бесплатное занятие ↗"
                  onSuccess={() => setSuccess(true)}
                />
                <p className="form-phone">
                  Или позвоните:{" "}
                  <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>
                </p>
              </>
            )}
          </div>
        </section>
        <DirectionBridge active="school" />
      </main>
      <footer className="section studio-footer">
        <div>
          <Brand />
          <p>Одна школа. Разные пути к «я могу».</p>
          <p><PrivacyLink /></p>
        </div>
        <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>
        <span>© {new Date().getFullYear()} Люмика</span>
        <a href="#school-top" className="back-top" aria-label="Наверх">
          <ArrowRight size={19} />
        </a>
      </footer>
    </div>
  );
}