"use client";

import {
  ArrowRight,
  Lightbulb,
  MousePointer2,
  Play,
  Sparkles,
  Star,
} from "lucide-react";
import "./ApproachReference.css";

const stages = [
  { label: "Понять", hint: "идею" },
  { label: "Попробовать", hint: "на практике" },
  { label: "Создать", hint: "своё" },
];

const steps = [
  {
    n: "01",
    icon: Lightbulb,
    title: "Начинаем с интереса",
    text: "Ставим цель на занятие: что сегодня должно заработать.",
  },
  {
    n: "02",
    icon: MousePointer2,
    title: "Разбираемся на практике",
    text: "Сразу пробуем. Преподаватель видит код и помогает с ошибкой.",
  },
  {
    n: "03",
    icon: Sparkles,
    title: "Замечаем результат",
    text: "Ребёнок показывает результат, работы проверяем вручную.",
  },
];

function DoodleArrow({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 72 28"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 16C22 4 48 4 64 14M56 6l10 9-12 3"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AccentStroke() {
  return (
    <svg viewBox="0 0 220 18" fill="none" aria-hidden="true">
      <path
        d="M4 12C62 2 148 2 216 13"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ApproachReference() {
  return (
    <section
      id="approach"
      className="approach-ref reveal"
      aria-labelledby="approach-title"
    >
      <div className="ap-atmosphere" aria-hidden="true">
        <i />
        <i />
        <i />
        <Star className="ap-star ap-star-a" fill="currentColor" />
        <Star className="ap-star ap-star-b" fill="currentColor" />
        <svg className="ap-curve" viewBox="0 0 900 220" fill="none">
          <path
            d="M20 160C180 40 320 210 480 90C620 -10 760 120 880 70"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="7 11"
          />
        </svg>
      </div>

      <div className="ap-inner">
        <div className="ap-heading">
          <div className="ap-stages" aria-hidden="true">
            {stages.map((stage, i) => (
              <div key={stage.label} className={`ap-stage ap-stage-${i + 1}`}>
                <strong>{stage.label}</strong>
                <small>{stage.hint}</small>
                {i < stages.length - 1 && (
                  <DoodleArrow className="ap-stage-arrow" />
                )}
              </div>
            ))}
          </div>

          <h2 id="approach-title">
            Не зритель урока.
            <br />
            <span>
              Автор своего проекта.
              <AccentStroke />
            </span>
          </h2>

          <p>
            Мышку держит ребёнок. Преподаватель рядом и помогает найти
            решение.
          </p>
        </div>

        <div className="ap-stage-grid">
          <div className="ap-board-wrap">
            <div className="ap-sticky" aria-hidden="true">
              Мышку держит
              <br />
              ребёнок
              <MousePointer2
                className="ap-cursor"
                fill="currentColor"
                strokeWidth={1.6}
              />
            </div>

            <div className="ap-board">
              <div className="ap-board-top">
                <span>
                  <i className="ap-live" />
                  Онлайн-доска
                </span>
              </div>

              <div className="ap-logic ap-logic-yellow">
                когда нажат <Play size={14} fill="currentColor" />
              </div>
              <div className="ap-logic ap-logic-purple">
                повторить <b>10</b> раз
                <div className="ap-logic ap-logic-blue">
                  идти <b>10</b> шагов <ArrowRight size={15} />
                </div>
              </div>

              <div className="ap-comment">
                <span>ДФ</span>
                <p>
                  «А что изменится, если увеличить число шагов? Давай проверим.»
                </p>
              </div>

              <span className="ap-caption">
                Не даём готовый ответ. Помогаем его найти.
              </span>
            </div>
          </div>

          <ol className="ap-steps">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <li key={step.n} className={`ap-step ap-step-${i + 1}`}>
                  <span className="ap-step-badge" aria-hidden="true">
                    <Icon size={20} strokeWidth={2.3} />
                  </span>
                  <div>
                    <span className="ap-step-num">{step.n}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
