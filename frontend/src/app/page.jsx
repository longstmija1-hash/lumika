"use client";

import PrivacyLink from "../components/PrivacyLink";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Code2,
  Braces,
  Gamepad2,
  Globe2,
  Terminal,
  Menu,
  X,
  Play,
  Sparkles,
  ShieldCheck,
  MousePointer2,
  ChevronDown,
  Rocket,
  Heart,
  Link2,
  Briefcase,
} from "lucide-react";
import LeadForm from "../components/landing/LeadForm";
import DirectionSwitch, {
  DirectionBridge,
} from "../components/DirectionSwitch";
import ItCoursePricing from "../components/ItCoursePricing";
import CourseRoadmap from "../components/CourseRoadmap";
import { trackFunnel } from "../lib/funnelAnalytics";
import {
  IT_COURSE_PRICING,
  formatRubles,
  describeItCourse,
} from "../data/itCoursePricing";
import { CONTACT_PHONE, CONTACT_PHONE_HREF } from "../data/landingContent";
import "./studio.css";
import "./studio-polish.css";
import ReferenceHero from "../components/ReferenceHero";
import CourseDirections from "../components/CourseDirections";
import CourseFinder from "../components/CourseFinder";
import ApproachReference from "../components/ApproachReference";
import TeacherReference from "../components/TeacherReference";

const courses = [
  {
    name: "Логика",
    tag: "Первые шаги в IT",
    age: "1–5 класс",
    level: "С нуля",
    icon: Gamepad2,
    tone: "peach",
    title: "Думать логично.\nСоздавать игры.",
    text: "Логические задачи на онлайн-доске, уверенная работа с компьютером и первые игры в Scratch\u00a0Pro.",
    skills: ["Логика, графы и алгоритмы", "Файлы, слепая печать и таблицы"],
    project: "Своя 2D-игра или викторина",
  },
  {
    name: "Кодинг",
    tag: "Первый настоящий код",
    age: "6–8 класс",
    level: "Начальный",
    icon: Globe2,
    tone: "lavender",
    title: "Настоящий код.\nСвои проекты.",
    text: "Переходим к Python и JavaScript: учимся разбивать задачу на шаги, читать чужой код и отлаживать свой.",
    skills: ["Python и JavaScript без страха", "Декомпозиция и ручная отладка"],
    project: "4 пет-проекта: игры, боты, сайты",
  },
  {
    name: "Фриланс",
    tag: "Если уже есть опыт",
    age: "8–11 класс",
    level: "Средний",
    icon: Terminal,
    tone: "mint",
    title: "Код для бизнеса.\nПервые заказы.",
    text: "Сайты и Telegram Mini Apps. Портфолио и первые заказы — только вместе с преподавателем.",
    skills: ["Python, SQL, JS, REST API и Git", "Mini Apps для магазинов и записи"],
    project: "Telegram Mini App для бизнеса",
  },
];
const projects = [
  {
    title: "Космическое приключение",
    stage: "Логика · 1–5 класс",
    tone: "logic",
    tool: "Scratch Pro",
    tryIt: "Нажмите «Играть»",
    text: "Ракета летит между планетами, собирает звёзды и открывает новый уровень\u00a0— по правилам, которые придумал сам ребёнок.",
    result: "Своя игра, которую показывают друзьям",
    icon: Heart,
  },
  {
    title: "Сайт о том, что нравится",
    stage: "Кодинг · 6–8 класс",
    tone: "coding",
    tool: "HTML/CSS/JS",
    tryIt: "Нажмите «Изменить тему»",
    text: "Свой дизайн, кнопки и анимации. Сайт меняет оформление по одному клику и открывается с любого устройства.",
    result: "Ссылка, которой делятся с кем угодно",
    icon: Link2,
  },
  {
    title: "Онлайн-запись для бизнеса",
    stage: "Фриланс · 8–11 класс",
    tone: "freelance",
    tool: "Python",
    tryIt: "Нажмите «Запустить запрос»",
    text: "Сервис принимает заявки на запись и сохраняет их в базу. Основа для Telegram Mini App на заказ.",
    result: "Рабочий API для первого заказчика",
    icon: Briefcase,
  },
];
const projectPath = [
  ["01", "Игра", "Логика"],
  ["02", "Сайт", "Кодинг"],
  ["03", "Заказ", "Фриланс"],
];
const faqs = [
  [
    "Подойдёт, если ребёнок никогда не программировал?",
    "Да. В 1–5 классе начинаем с логических задач, работы с компьютером и визуальных блоков Scratch Pro. В 6–8 классе можно сразу перейти к Python и JavaScript. На первом занятии уточним опыт и подберём посильные задачи.",
  ],
  [
    "Как проходят занятия и что понадобится?",
    "Онлайн, в нашем виртуальном классе с интерактивной доской: преподаватель видит код каждого ученика в реальном времени. Уроки для 1–5 класса длятся 60 минут, для 6–11 — 90 минут. Нужен компьютер или ноутбук, интернет и микрофон; код пишем в браузере, устанавливать программы не нужно.",
  ],
  [
    "Как я пойму, что есть результат?",
    "Каждую работу проверяет преподаватель или ментор — вручную, а не нейросеть. В кабинете родителя каждую неделю видны проверенные работы, комментарии, посещаемость и ссылки на проекты ребёнка.",
  ],
  [
    "Нужно ли сразу выбирать направление?",
    "Нет. Подбор на сайте — предварительный ориентир. На знакомстве обсудим интересы и класс ребёнка, посмотрим уровень и вместе выберем ступень.",
  ],
  [
    "Сколько стоят занятия?",
    "Оплата помесячно и напрямую школе — без банковских кредитов и рассрочек. «Логика» (1–5 класс, уроки по 60 минут): мини-группа — 4 900 ₽ в месяц, индивидуально 4 урока — 6 400 ₽, 8 уроков — 11 900 ₽. «Кодинг» и «Фриланс» (6–11 класс, уроки по 90 минут): мини-группа до 6 человек — 5 500 ₽, «Базовый» на 4 урока — 8 400 ₽, «Интенсив» на 8 уроков — 14 900 ₽. Тематические вебинары и воркшопы — 990 ₽ за эфир.",
  ],
  [
    "Когда можно брать первые заказы?",
    "Это не «иди ищи клиентов». Сначала портфолио и код-ревью с преподавателем. На биржи Kwork и Habr Freelance выходим с 14 лет: самозанятый и только с согласия родителей.",
  ],
  [
    "Что будет на пробном занятии?",
    "Это бесплатное знакомство на 20–30 минут. Обсудим интересы ребёнка, опыт и цели, расскажем о формате и ответим на вопросы. Готовиться и выполнять задания заранее не нужно. После знакомства вместе определим следующий шаг.",
  ],
];

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Люмика — на главную">
      <span className="brand-symbol">
        <Braces size={24} />
      </span>
      люмика<span className="brand-dot">®</span>
    </a>
  );
}
function LinkButton({
  children,
  href = "#enroll",
  secondary = false,
  onClick,
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`studio-button ${secondary ? "secondary" : ""}`}
    >
      {children}
      <ArrowUpRight size={18} />
    </a>
  );
}

function ProjectPreview({ type = 0 }) {
  const [running, setRunning] = useState(false);
  useEffect(() => setRunning(false), [type]);
  return (
    <div className={`project-preview preview-${type}`}>
      <div className="window-bar">
        <span className="window-dots">
          <i />
          <i />
          <i />
        </span>
        <span>
          {
            [
              "space-adventure.sb3",
              "my-universe / index.html",
              "booking-app / main.py",
            ][type]
          }
        </span>
        <Code2 size={13} />
      </div>
      {type === 0 ? (
        <div className={`space-game ${running ? "playing" : ""}`}>
          <div className="game-hud">
            <span>SPACE EXPLORER</span>
            <span>{running ? "LEVEL 02" : "LEVEL 01"}</span>
          </div>
          <div className="planet">
            <i />
          </div>
          <span className="star star-a">+</span>
          <span className="star star-b">✦</span>
          <span className="star star-c">+</span>
          <div className="orbit" />
          <div className="rocket">
            <Rocket aria-hidden="true" />
          </div>
          <div className="game-bottom">
            <span>
              Твоя вселенная.
              <br />
              <strong>
                {running ? "Новый уровень открыт!" : "Твои правила."}
              </strong>
            </span>
            <button
              onClick={() => setRunning(!running)}
              aria-label={
                running ? "Начать игру заново" : "Запустить демо игры"
              }
            >
              <Play size={16} fill="currentColor" />
              {running ? "Ещё раз" : "Играть"}
            </button>
          </div>
        </div>
      ) : type === 1 ? (
        <div className={`web-demo ${running ? "themed" : ""}`}>
          <div className="web-demo-nav">
            orbit® <span>DESIGN YOUR WORLD</span>
          </div>
          <span className="tiny-label">МОЙ ПЕРВЫЙ САЙТ</span>
          <h3>
            Make it
            <br />
            <em>your own.</em>
          </h3>
          <button onClick={() => setRunning(!running)}>
            {running ? "Вернуть тему" : "Изменить тему"}
            <ArrowUpRight size={14} />
          </button>
          <div className={`web-orb ${running ? "changed" : ""}`} />
        </div>
      ) : (
        <div className="code-demo">
          <div>
            <span>01</span>
            <b>from</b> fastapi <b>import</b> FastAPI
          </div>
          <div>
            <span>02</span>
          </div>
          <div>
            <span>03</span>
            app = <em>FastAPI</em>()
          </div>
          <div>
            <span>04</span>
          </div>
          <div>
            <span>05</span>
            @app.<em>post</em>("/booking")
          </div>
          <div>
            <span>06</span>
            <b>def</b> <em>book</em>(slot):
          </div>
          <div>
            <span>07</span>
            {"    "}db.<em>save</em>(slot)
          </div>
          <div>
            <span>08</span>
            {"    "}
            <b>return</b> {'{"ok": True}'}
          </div>
          <button onClick={() => setRunning(!running)}>
            <Play size={13} />
            {running ? "Запустить снова" : "Запустить запрос"}
          </button>
          <p className="terminal-response">
            {running
              ? '200 OK → { "ok": true }'
              : "$ uvicorn main:app"}
            <i />
          </p>
        </div>
      )}
    </div>
  );
}

export default function LandingPage() {
  const [menu, setMenu] = useState(false);
  const [program, setProgram] = useState("Подбор программы");
  const [success, setSuccess] = useState(false);
  const chooseProgram = (name) => {
    setProgram(name);
    trackFunnel("course_select", name);
  };
  const pricedCourse = IT_COURSE_PRICING.find(
    (course) => course.name === program,
  );
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <div className="studio" id="top">
      <a className="skip-link" href="#main">
        К содержимому
      </a>
      <header className="studio-header ref-header">
        <DirectionSwitch active="it" />
        <div className="header-inner">
          <Brand />
          <nav
            className={menu ? "nav-open" : ""}
            id="main-navigation"
            aria-label="Основная навигация"
          >
            <a href="#courses" onClick={() => setMenu(false)}>
              Направления
            </a>
            <a href="#approach" onClick={() => setMenu(false)}>
              Как учим
            </a>
            <a href="#projects" onClick={() => setMenu(false)}>
              Проекты
            </a>
            <a href="#it-pricing" onClick={() => setMenu(false)}>
              Стоимость
            </a>
            <a href="#faq" onClick={() => setMenu(false)}>
              Вопросы
            </a>
          </nav>
          <a
            className="header-cta"
            href="#enroll"
            onClick={() => setMenu(false)}
          >
            Первое бесплатное занятие
            <ArrowUpRight size={16} />
          </a>
          <button
            className="menu-toggle"
            aria-label={menu ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menu}
            aria-controls="main-navigation"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="main">
        <ReferenceHero />
        <div className="principle-strip section">
          <span>
            Меньше «просто за компьютером».
            <br />
            <strong>Больше «посмотри, что я сделал».</strong>
          </span>
          <div>
            <Braces />
            <span>
              Живая проверка
              <br />
              <b>каждой строчки кода</b>
            </span>
          </div>
          <div>
            <MousePointer2 />
            <span>
              Своя онлайн-доска
              <br />
              <b>и песочница в браузере</b>
            </span>
          </div>
          <div>
            <Globe2 />
            <span>
              Оплата помесячно
              <br />
              <b>без банковских кредитов</b>
            </span>
          </div>
        </div>
        <CourseDirections courses={courses} onChoose={(name) => { chooseProgram(name); setSuccess(false); }} />
        <DirectionBridge wide />
        <CourseFinder
          courses={courses}
          onChoose={(value) => {
            chooseProgram(value);
            setSuccess(false);
          }}
        />
        <CourseRoadmap onChoose={chooseProgram} />
        <ApproachReference />
        <section id="projects" className="projects-section">
          <div className="section section-space reveal">
            <div className="section-heading projects-heading">
              <div>
                <span className="eyebrow">ЖИВЫЕ УЧЕБНЫЕ ПРОЕКТЫ</span>
                <h2>
                  Не скриншоты.
                  <br />
                  <span className="muted-heading">Можно пощупать.</span>
                </h2>
              </div>
              <p>
                Три демо с трёх ступеней. Запустите игру, смените тему сайта или
                отправьте запрос&nbsp;— так же, как это делает ученик на занятии.
              </p>
            </div>
            <ol className="projects-path" aria-label="Путь от игры к заказу">
              {projectPath.map(([n, label, stage], i) => (
                <li key={label}>
                  <span>{n}</span>
                  <strong>{label}</strong>
                  <small>{stage}</small>
                  {i < projectPath.length - 1 && (
                    <ArrowRight className="projects-path-arrow" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
            <div className="projects-grid">
              {projects.map((project, i) => (
                <article
                  key={project.title}
                  className={`project-${project.tone}`}
                >
                  <span className="project-index" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <ProjectPreview type={i} />
                  <div className="project-meta">
                    <span className="project-stage">
                      <i aria-hidden="true" />
                      {project.stage}
                    </span>
                    <span className="project-tool">{project.tool}</span>
                  </div>
                  <p className="project-try">
                    <MousePointer2 size={15} aria-hidden="true" />
                    {project.tryIt}
                  </p>
                  <h3>{project.title}</h3>
                  <p>{project.text}</p>
                  <div className="project-share">
                    <span className="project-share-icon" aria-hidden="true">
                      <project.icon size={17} />
                    </span>
                    <span>
                      <small>Результат</small>
                      <strong>{project.result}</strong>
                    </span>
                  </div>
                </article>
              ))}
            </div>
            <div className="projects-next">
              <div className="projects-next-copy">
                <span className="projects-next-icon" aria-hidden="true">
                  <Sparkles size={22} />
                </span>
                <p>
                  <strong>
                    {"Сегодня\u00a0— игра. Завтра\u00a0— первый заказ."}
                  </strong>
                  Каждый проект ребёнок собирает сам, а преподаватель проверяет
                  работу вручную.
                </p>
              </div>
              <LinkButton href="#finder" secondary>
                Подобрать первую ступень
              </LinkButton>
            </div>
          </div>
        </section>
        <TeacherReference />
        <ItCoursePricing onChoose={chooseProgram} />
        <section id="faq" className="section faq-section reveal">
          <div>
            <span className="eyebrow">ДАВАЙТЕ РАЗБЕРЁМСЯ</span>
            <h2>
              Хорошие вопросы.
              <br />
              Честные ответы.
            </h2>
            <p>
              Осталось что-то ещё?{" "}
              <a href={CONTACT_PHONE_HREF}>
                Позвоните нам <ArrowUpRight size={15} />
              </a>
            </p>
          </div>
          <div className="faq-list">
            {faqs.map(([q, a]) => (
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
        <DirectionBridge />
        <section id="enroll" className="section enroll-section reveal">
          <div className="enroll-copy">
            <span className="eyebrow">БОЛЬШОЕ НАЧИНАЕТСЯ С ЛЮБОПЫТСТВА</span>
            <h2>
              А что создаст
              <br />
              <span>ваш ребёнок?</span>
            </h2>
            <p>
              Начнём с бесплатного знакомства: обсудим интересы ребёнка и
              ответим на ваши вопросы. Готовиться заранее не нужно.
            </p>
            <div className="trial-facts">
              <span>20–30 минут</span>
              <span>Полностью бесплатно</span>
              <span>Онлайн-знакомство</span>
            </div>
            <div className="enroll-checks">
              <span>
                <Check />
                Подберём направление и уровень
              </span>
              <span>
                <Check />
                Обсудим формат, расписание и стоимость
              </span>
            </div>
            <span className="enroll-decoration" aria-hidden="true">
              {"{"}
              <Sparkles />
              {"}"}
            </span>
          </div>
          <div className="enroll-form">
            {success ? (
              <div className="form-success" role="status">
                <span>
                  <Check size={32} />
                </span>
                <h3>Начало положено!</h3>
                <p>
                  Заявка отправлена. Команда Люмики позвонит по указанному
                  номеру, чтобы согласовать бесплатное знакомство на 20–30
                  минут.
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
                <h3>Запись на пробное занятие</h3>
                <p>Бесплатно · 20–30 минут · без подготовки</p>
                <label className="program-label" htmlFor="selected-program">
                  Направление
                </label>
                <select
                  id="selected-program"
                  value={program}
                  onChange={(e) => chooseProgram(e.target.value)}
                >
                  <option>Подбор программы</option>
                  {courses.map((c) => (
                    <option key={c.name}>{c.name}</option>
                  ))}
                </select>
                {pricedCourse && (
                  <div className="it-enroll-price" aria-live="polite">
                    <strong>
                      от {formatRubles(pricedCourse.price)} ₽ в месяц ·{" "}
                      {pricedCourse.name}
                    </strong>
                    {pricedCourse.grades} · уроки по {pricedCourse.duration}{" "}
                    минут · без кредитов
                  </div>
                )}
                <LeadForm
                  id="lead-form"
                  showTitle={false}
                  showSocialProof={false}
                  initialData={{
                    selectedProgram: pricedCourse
                      ? describeItCourse(pricedCourse)
                      : program,
                    selectedTariff: pricedCourse ? "Подписка" : "",
                  }}
                  submitLabel="Записаться на пробное занятие ↗"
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
      </main>
      <footer className="section studio-footer">
        <div>
          <Brand />
          <p>Место, где любопытство становится умением.</p>
          <p><PrivacyLink /></p>
        </div>
        <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>
        <span>© {new Date().getFullYear()} Люмика</span>
        <a href="#top" className="back-top" aria-label="Наверх">
          <ArrowRight size={19} />
        </a>
      </footer>
    </div>
  );
}
