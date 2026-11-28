"use client";
import { useId, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Gamepad2,
  Calculator,
  Sparkles,
  Star,
} from "lucide-react";
import "./ReferenceHero.css";

function Note({ children, className = "" }) {
  return (
    <div className={`ref-note ${className}`} aria-hidden="true">
      {children}
      <svg viewBox="0 0 70 65" fill="none">
        <path
          d="M5 6C36-1 63 35 44 26C27 18 59 6 62 54M53 44l10 12 3-15"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
function Leaves() {
  const id = useId();
  return (
    <svg className="ref-leaves" viewBox="0 0 170 245" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#b8e4c9" />
          <stop offset=".5" stopColor="#6bae99" />
          <stop offset="1" stopColor="#2e8465" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`}>
        <ellipse
          cx="48"
          cy="80"
          rx="22"
          ry="64"
          transform="rotate(-38 48 80)"
        />
        <ellipse cx="99" cy="62" rx="21" ry="58" transform="rotate(12 99 62)" />
        <ellipse
          cx="62"
          cy="143"
          rx="23"
          ry="58"
          transform="rotate(-53 62 143)"
        />
        <ellipse
          cx="119"
          cy="136"
          rx="24"
          ry="62"
          transform="rotate(27 119 136)"
        />
        <ellipse
          cx="92"
          cy="195"
          rx="24"
          ry="55"
          transform="rotate(-54 92 195)"
        />
      </g>
      <path
        d="M102 235Q95 117 52 69"
        fill="none"
        stroke="#3c8868"
        strokeOpacity=".35"
        strokeWidth="3"
      />
    </svg>
  );
}
function Mascot({ school }) {
  return (
    <div className={`ref-mascot ${school ? "ref-mascot-school" : ""}`}>
      <div className="ref-speech">
        Привет!
        <br />
        <strong>{school ? "Я МИКА" : "Я ЛЮ"}</strong>
        <span>{school ? "♥" : "✧"}</span>
      </div>
      <div className="ref-character">
        <img
          src={school ? "/hero/luma-mascots.webp" : "/hero/ly-waving.webp"}
          alt={
            school
              ? "Хамелеон Мика с книгой"
              : "Хамелеон ЛЮ приветствует будущего программиста"
          }
          width={school ? 1920 : 900}
          height={school ? 800 : 900}
          fetchPriority="high"
        />
      </div>
    </div>
  );
}
function RocketArt() {
  return (
    <svg className="ref-rocket" viewBox="0 0 110 160" aria-hidden="true">
      <defs>
        <linearGradient id="ref-ship">
          <stop stopColor="#a080ec" />
          <stop offset=".45" stopColor="#fff" />
          <stop offset="1" stopColor="#e0d4fa" />
        </linearGradient>
        <linearGradient id="ref-flame" x2="0" y2="1">
          <stop stopColor="#ffd36a" />
          <stop offset="1" stopColor="#ff8777" />
        </linearGradient>
      </defs>
      <path
        d="M42 109Q18 127 38 154L53 132 65 148Q83 124 66 109"
        fill="url(#ref-flame)"
      />
      <path
        d="M28 66Q4 80 8 117L34 105M77 67Q104 79 100 118L75 103"
        fill="#9770e9"
      />
      <path d="M29 110Q16 50 54 7Q94 48 79 110Z" fill="url(#ref-ship)" />
      <path d="M37 27L54 7 71 28Q55 38 37 27" fill="#bc9cf3" />
      <circle cx="54" cy="63" r="18" fill="#8063b5" />
      <circle cx="54" cy="63" r="13" fill="#d2e6ff" />
      <path
        d="M47 57q7-8 15 0"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M49 97h10l-1 28h-8z" fill="#a084d3" />
    </svg>
  );
}
function SpaceDemo() {
  return (
    <div className="ref-space">
      <p className="ref-space-caption">
        Твоя вселенная.
        <br />
        Твои правила.
      </p>
      <span className="ref-level">LEVEL 01</span>
      <div className="ref-planet">
        <i />
        <i />
      </div>
      <svg className="ref-trajectory" viewBox="0 0 430 300" aria-hidden="true">
        <path
          d="M25 272C204 335 243 49 354 44"
          fill="none"
          stroke="#d5c6ff"
          strokeWidth="1.5"
          strokeDasharray="6 9"
        />
      </svg>
      {[0, 2, 5, 7].map((i) => (
        <span key={i} className={`ref-star ref-star-${i}`} aria-hidden="true">
          ✦
        </span>
      ))}
      <RocketArt />
    </div>
  );
}
function HeroWebPanel() {
  return (
    <div className="ref-static-panel ref-static-web">
      <div className="ref-window-bar">
        <span>
          <i />
          <i />
          <i />
        </span>
        my-universe / index.html
        <Code2 size={16} />
      </div>
      <div className="ref-static-web-body">
        <div className="ref-static-web-nav">
          orbit® <span>DESIGN YOUR WORLD</span>
        </div>
        <span className="ref-static-label">МОЙ ПЕРВЫЙ САЙТ</span>
        <h3>
          Make it
          <br />
          <em>your own.</em>
        </h3>
        <div className="ref-static-orb" aria-hidden="true" />
      </div>
    </div>
  );
}
function HeroCodePanel() {
  return (
    <div className="ref-static-panel ref-static-code">
      <div className="ref-window-bar">
        <span>
          <i />
          <i />
          <i />
        </span>
        booking-app / main.py
        <Code2 size={16} />
      </div>
      <div className="ref-static-code-body">
        <span className="ref-static-live">
          <i />
          API запущен
        </span>
        <pre>
          <code>
            <span>
              <b>@app.post</b>(<em>"/booking"</em>)
            </span>
            <span>
              <b>def</b> book(slot):
            </span>
            <span>
              {"    "}db.save(slot)
            </span>
            <span>
              {"    "}
              <b>return</b> {"{"}
              <em>"ok"</em>: True{"}"}
            </span>
          </code>
        </pre>
        <p className="ref-static-result">
          <Check size={14} />
          200 OK · заявка сохранена
        </p>
      </div>
    </div>
  );
}
function ProgrammingDemo() {
  const [project, setProject] = useState(0);
  const labels = ["Scratch", "JS", "Python"];
  const files = ["space-adventure.sb3", null, null];
  return (
    <div className="ref-window ref-program-window">
      <div
        className="ref-demo-tabs"
        role="tablist"
        aria-label="Примеры направлений"
        onKeyDown={(e) => {
          if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key))
            return;
          e.preventDefault();
          const next =
            e.key === "Home"
              ? 0
              : e.key === "End"
                ? 2
                : (project + (e.key === "ArrowRight" ? 1 : 2)) % 3;
          setProject(next);
          document.getElementById(`project-tab-${next}`)?.focus();
        }}
      >
        {labels.map((label, i) => (
          <button
            key={label}
            role="tab"
            aria-label={
              i === 0 ? "Scratch" : i === 1 ? "JavaScript" : "Python"
            }
            id={`project-tab-${i}`}
            aria-controls="hero-project"
            aria-selected={project === i}
            tabIndex={project === i ? 0 : -1}
            onClick={() => setProject(i)}
          >
            {i === 0 ? (
              <Gamepad2 />
            ) : i === 1 ? (
              <span className="ref-js-icon">JS</span>
            ) : (
              <span className="ref-go-icon">Py</span>
            )}
            {label}
          </button>
        ))}
      </div>
      <div
        id="hero-project"
        role="tabpanel"
        aria-labelledby={`project-tab-${project}`}
      >
        {project === 0 ? (
          <>
            <div className="ref-window-bar">
              <span>
                <i />
                <i />
                <i />
              </span>
              {files[0]}
              <Code2 size={16} />
            </div>
            <SpaceDemo />
          </>
        ) : project === 1 ? (
          <HeroWebPanel />
        ) : (
          <HeroCodePanel />
        )}
      </div>
    </div>
  );
}
function SchoolBoard() {
  return (
    <div className="ref-window ref-school-window">
      <div className="ref-static-panel ref-static-lesson">
        <div className="ref-window-bar">
          <span>
            <i />
            <i />
            <i />
          </span>
          математика · ОГЭ
          <Calculator size={16} />
        </div>
        <div className="ref-static-lesson-body">
          <span className="ref-static-label">ПРИМЕР · 9 КЛАСС</span>
          <h3>
            Квадратное
            <br />
            <em>уравнение.</em>
          </h3>
          <p className="ref-static-eq">x² − 5x + 6 = 0</p>
          <ol className="ref-static-steps">
            <li>
              <span>1</span>
              <p>разложим</p>
              <strong>(x−2)(x−3)</strong>
            </li>
            <li>
              <span>2</span>
              <p>найдём корни</p>
              <strong>2 и 3</strong>
            </li>
          </ol>
          <p className="ref-static-answer">
            <Check size={14} />
            Ответ: x = 2 и x = 3
          </p>
        </div>
      </div>
    </div>
  );
}
function HeroArt({ school }) {
  return (
    <div className={`ref-art ${school ? "ref-art-school" : "ref-art-it"}`}>
      <div className="ref-glow" aria-hidden="true" />
      <div className="ref-organic" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      {school ? (
        <>
          <div className="ref-plant-left">
            <Leaves />
          </div>
          <Note className="ref-note-top">
            Сложное
            <br />
            становится понятным!
          </Note>
          <Star
            className="ref-gold-star"
            fill="currentColor"
            aria-hidden="true"
          />
          <SchoolBoard />
        </>
      ) : (
        <>
          <div className="ref-plant-left">
            <Leaves />
          </div>
          <Note className="ref-note-top">
            Из «а что, если…»
            <br />в «я сделал!»
          </Note>
          <Star
            className="ref-gold-star ref-gold-star-it"
            fill="currentColor"
            aria-hidden="true"
          />
          <ProgrammingDemo />
        </>
      )}
      <Mascot school={school} />
      {school ? (
        <div className="ref-success">
          <span className="ref-success-icon">
            <Check />
          </span>
          <span>
            <strong>Ты справишься!</strong>
            <small>Я рядом на каждом шаге</small>
          </span>
          <Sparkles />
        </div>
      ) : (
        <div className="ref-success ref-success-it">
          <span className="ref-success-icon">
            <Check />
          </span>
          <span>
            <strong>Это я создал!</strong>
            <small>Первый проект уже готов</small>
          </span>
        </div>
      )}
    </div>
  );
}
export default function ReferenceHero({ school = false }) {
  return (
    <section
      className={`ref-hero ${school ? "ref-hero-school" : "ref-hero-it"}`}
      aria-labelledby="ref-hero-title"
    >
      <div className="ref-hero-inner">
        <div className="ref-copy">
          <span className="ref-eyebrow">
            <i />
            {school
              ? "РЕПЕТИТОРСТВО · 1–11 КЛАСС · ОГЭ · ЕГЭ"
              : "ЛОГИКА И ПРОГРАММИРОВАНИЕ · 1–11 КЛАСС"}
          </span>
          <h1 id="ref-hero-title">
            {school ? (
              <>
                От «не понимаю»
                <br />к уверенному
                <br />
                <span>«я могу».</span>
              </>
            ) : (
              <>
                Сегодня играет.
                <br />
                Завтра —<br />
                <span>
                  создаёт своё.
                  <svg viewBox="0 0 530 18" aria-hidden="true">
                    <path
                      d="M5 11Q265-3 525 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="10"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </>
            )}
          </h1>
          <p>
            {school ? (
              <>
                Готовим к ОГЭ и ЕГЭ и закрываем пробелы: урок 60 минут
                <br className="ref-desktop-break" /> с преподавателем предмета.
                Ментор проверяет ДЗ
                <br className="ref-desktop-break" /> и каждую неделю пишет
                родителям.
              </>
            ) : (
              <>
                От логики и первых игр в 1–5 классе — до сайтов,
                <br className="ref-desktop-break" /> Telegram-ботов и заказов в
                6–11.
                <br className="ref-desktop-break" /> На фриланс — только вместе с
                преподавателем.
              </>
            )}
          </p>
          <div className="ref-actions">
            <a
              className="ref-primary"
              href={school ? "#school-finder" : "#enroll"}
            >
              {school ? "Найти свой предмет" : "Первое бесплатное занятие"}
              <ArrowUpRight size={20} />
            </a>
            <a
              className="ref-secondary"
              href={school ? "#school-method" : "#finder"}
            >
              {school ? "Как проходит обучение" : "Подобрать за 3 вопроса"}
              <ArrowRight size={21} />
            </a>
          </div>
          <div className="ref-benefits">
            {(school
              ? ["Уроки по 60 минут", "Личный ментор", "Отчёт каждую неделю"]
              : ["С 1 по 11 класс", "Живая проверка работ", "Без кредитов"]
            ).map((text) => (
              <span key={text}>
                <i>
                  <Check />
                </i>
                {text}
              </span>
            ))}
          </div>
        </div>
        <HeroArt school={school} />
      </div>
    </section>
  );
}
