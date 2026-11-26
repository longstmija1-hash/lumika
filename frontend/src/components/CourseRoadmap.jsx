"use client";
import { useState } from "react";
import {
  ArrowUpRight,
  Box,
  Briefcase,
  Bug,
  Check,
  ChevronRight,
  Code2,
  Flag,
  Gamepad2,
  Info,
  Lightbulb,
  Monitor,
  PanelsTopLeft,
  Send,
  Terminal,
  Trophy,
} from "lucide-react";
import { trackFunnel } from "../lib/funnelAnalytics";
import { inAccusative } from "../data/itCoursePricing";
import "./CourseRoadmap.css";
import "./CourseRoadmapReference.css";

const programs = [
  {
    name: "Логика",
    grades: "1–5 класс",
    entry: "С нуля · уроки по 60 минут",
    stages: [
      {
        label: "ЛОГИКА",
        title: "Учимся рассуждать",
        text: "Инженерная и математическая логика на онлайн-доске: графы, таблицы истинности и задачи-головоломки.",
        result: "Логика и алгоритмы",
      },
      {
        label: "КОМПЬЮТЕР",
        title: "Дружим с компьютером",
        text: "Файлы и папки, слепая печать, текстовые редакторы, таблицы и презентации. Плюс цифровая гигиена.",
        result: "Уверенный пользователь ПК",
      },
      {
        label: "SCRATCH PRO",
        title: "Создаём свои игры",
        text: "Циклы, условия, переменные, координаты и события. Собираем истории, викторины и 2D-игры.",
        result: "Своя игра или викторина",
      },
    ],
  },
  {
    name: "Кодинг",
    grades: "6–8 класс",
    entry: "Можно после «Логики» или с нуля · уроки по 90 минут",
    stages: [
      {
        label: "PYTHON · JS",
        title: "Переходим к тексту",
        text: "Python и JavaScript без страха: переменные, условия, циклы и функции в песочнице прямо в браузере.",
        result: "Первые программы",
      },
      {
        label: "ДОСКА И КОД",
        title: "Думаем, а не копируем",
        text: "Осознанный вайбкодинг: раскладываем задачу на шаги, читаем код и вручную отлаживаем его на доске.",
        result: "Умение найти ошибку",
      },
      {
        label: "ПЕТ-ПРОЕКТЫ",
        title: "Делаем свои проекты",
        text: "Четыре пет-проекта: мини-игры, Telegram-боты и веб-страницы. Каждый показываем и объясняем.",
        result: "4 проекта в портфолио",
      },
    ],
  },
  {
    name: "Фриланс",
    grades: "8–11 класс",
    entry: "После «Кодинга» или с опытом · уроки по 90 минут",
    stages: [
      {
        label: "ВЕБ И ДАННЫЕ",
        title: "Осваиваем взрослый стек",
        text: "Python, SQL, HTML5/CSS3, JavaScript, REST API и Git. Многостраничные сайты и реляционные базы данных.",
        result: "Сайт с базой данных",
      },
      {
        label: "MINI APPS",
        title: "Делаем продукт для бизнеса",
        text: "Telegram Mini Apps для магазинов и онлайн-записи. Каждую строчку разбираем на строгом код-ревью.",
        result: "Telegram Mini App",
      },
      {
        label: "GITHUB И ЗАКАЗЫ",
        title: "Выходим на фриланс",
        text: "Портфолио на GitHub и первые заказы — с преподавателем. На биржи выходим с согласия родителей.",
        result: "Портфолио на GitHub",
      },
    ],
  },
];

const courseIcons = [Gamepad2, Box, Terminal];
const stageIcons = [Lightbulb, Code2, Flag];
const resultIcons = [
  [Flag, Monitor, Gamepad2],
  [Terminal, Bug, Trophy],
  [PanelsTopLeft, Send, Briefcase],
];
const resultNotes = [
  [
    "Ребёнок решает логические задачи, строит графы и таблицы истинности и может объяснить ход своих рассуждений.",
    "Уверенно работает с файлами, печатает вслепую, оформляет текст, таблицу и презентацию и знает правила цифровой гигиены.",
    "Своя история, викторина или 2D-игра в Scratch Pro. Ребёнок показывает проект и объясняет, как он устроен.",
  ],
  [
    "Небольшие программы на Python и JavaScript, которые ученик пишет сам и может разобрать по строчкам.",
    "Ученик раскладывает задачу на шаги, читает чужой код и находит ошибку сам — без копирования готовых ответов.",
    "Четыре завершённых пет-проекта: мини-игры, Telegram-боты и веб-страницы, которые можно показать друзьям и родителям.",
  ],
  [
    "Многостраничный сайт с бизнес-логикой и реляционной базой данных, а код хранится в Git.",
    "Telegram Mini App для магазина или онлайн-записи, прошедший ручное код-ревью преподавателя.",
    "Портфолио на GitHub и первые заказы на биржах: с 14 лет — в статусе самозанятого и с согласия родителей.",
  ],
];
function RoadmapMark({ className = "" }) {
  return (
    <svg
      className={`rm-mark ${className}`}
      viewBox="0 0 42 62"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m8 18 12-12M14 30l22-6M13 45l13 8"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
function StageConnection() {
  return (
    <svg
      className="rm-connection"
      viewBox="0 0 65 86"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 8C53-3 10 74 59 70"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="2 3"
      />
      <path
        d="m54 65 6 5-7 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CourseRoadmap({ onChoose }) {
  const [selected, setSelected] = useState(0);
  const course = programs[selected];
  return (
    <section
      id="curriculum"
      className="section section-space course-roadmap roadmap-ref reveal"
      aria-labelledby="curriculum-title"
    >
      <div className="rm-heading">
        <div>
          <span className="rm-eyebrow">ПОНЯТНЫЙ ПУТЬ К СВОЕМУ ПРОЕКТУ</span>
          <h2 id="curriculum-title">
            От первого шага
            <br />
            до <span>«я сделал сам»</span>.<RoadmapMark />
          </h2>
        </div>
        <p className="rm-heading-copy">
          У каждого этапа — своя задача и видимый результат. Вот как устроены
          ступени.
          <svg
            className="rm-intro-arrow"
            viewBox="0 0 88 76"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M79 4C69 43 40 55 33 37C25 18 13 45 35 43C51 42 25 65 8 68M13 59l-7 10 12 2"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </p>
      </div>
      <div className="roadmap-tabs" role="tablist" aria-label="Программа курса">
        {programs.map((item, index) => {
          const Icon = courseIcons[index];
          return (
            <button
              key={item.name}
              id={`roadmap-tab-${index}`}
              role="tab"
              aria-selected={selected === index}
              aria-controls="roadmap-panel"
              tabIndex={selected === index ? 0 : -1}
              onClick={() => {
                setSelected(index);
                trackFunnel("course_select", item.name);
              }}
              onKeyDown={(event) => {
                if (
                  !["ArrowLeft", "ArrowRight", "Home", "End"].includes(
                    event.key,
                  )
                )
                  return;
                event.preventDefault();
                const next =
                  event.key === "Home"
                    ? 0
                    : event.key === "End"
                      ? 2
                      : (index + (event.key === "ArrowRight" ? 1 : 2)) % 3;
                setSelected(next);
                document.getElementById(`roadmap-tab-${next}`)?.focus();
                trackFunnel("course_select", programs[next].name);
              }}
            >
              <Icon size={25} aria-hidden="true" />
              <strong>{item.name}</strong>
              <span>{item.grades}</span>
            </button>
          );
        })}
      </div>
      <div
        id="roadmap-panel"
        role="tabpanel"
        aria-labelledby={`roadmap-tab-${selected}`}
        tabIndex={0}
      >
        <p className="roadmap-entry">
          <Check size={17} />
          {course.entry}
        </p>
        <ol className="roadmap-grid">
          {course.stages.map((stage, index) => {
            const StageIcon = stageIcons[index];
            const ResultIcon = resultIcons[selected][index];
            return (
              <li key={`${course.name}-${index}`}>
                <div className="roadmap-step">
                  <span>0{index + 1}</span>
                  <span>{stage.label}</span>
                </div>
                <span className="rm-stage-icon">
                  <StageIcon size={29} strokeWidth={1.9} />
                  <RoadmapMark />
                </span>
                <h3>{stage.title}</h3>
                <p>{stage.text}</p>
                <div className="roadmap-result">
                  <span>РЕЗУЛЬТАТ ЭТАПА</span>
                  <details className="rm-result-detail">
                    <summary>
                      <ResultIcon size={25} aria-hidden="true" />
                      <strong>{stage.result}</strong>
                      <ChevronRight
                        size={20}
                        className="rm-result-chevron"
                        aria-hidden="true"
                      />
                    </summary>
                    <p>{resultNotes[selected][index]}</p>
                  </details>
                </div>
                {index < 2 && <StageConnection />}
              </li>
            );
          })}
        </ol>
        <div className="roadmap-bottom">
          <p>
            <Info size={20} aria-hidden="true" />
            Это ориентир: сложность и темп подбираем под ученика, а работы
            проверяем вручную.
          </p>
          <a
            href="#enroll"
            className="text-link"
            onClick={() => onChoose(course.name)}
          >
            Обсудить «{inAccusative(course.name)}»
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
