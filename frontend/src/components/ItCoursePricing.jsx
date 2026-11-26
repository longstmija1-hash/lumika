"use client";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Gamepad2,
  Globe2,
  Terminal,
  Clock3,
} from "lucide-react";
import {
  IT_COURSE_PRICING,
  WEBINAR_PRICE,
  formatRubles,
  inAccusative,
} from "../data/itCoursePricing";
import "./ItCoursePricing.css";
import { trackFunnel } from "../lib/funnelAnalytics";

const icons = [Gamepad2, Globe2, Terminal];
const formatLabels = ["группа", "4 урока", "8 уроков"];
export default function ItCoursePricing({ onChoose }) {
  const [index, setIndex] = useState(0);
  const course = IT_COURSE_PRICING[index];
  const [group, ...individual] = course.formats;
  return (
    <section
      id="it-pricing"
      className="section section-space it-pricing reveal"
    >
      <div className="section-heading">
        <div>
          <span className="eyebrow">ВСЯ СТОИМОСТЬ — СРАЗУ</span>
          <h2>
            Помесячно.
            <br />
            <span>Без кредитов.</span>
          </h2>
        </div>
        <p>
          Прямая подписка на месяц занятий — без банков и рассрочек. Выберите
          направление: все форматы и цены уже указаны.
        </p>
      </div>
      <div className="it-pricing-grid">
        <div
          className="it-price-options"
          role="group"
          aria-label="Направление для расчёта стоимости"
        >
          {IT_COURSE_PRICING.map((item, i) => {
            const Icon = icons[i];
            return (
              <button
                key={item.name}
                type="button"
                aria-pressed={index === i}
                className={index === i ? "active" : ""}
                onClick={() => {
                  setIndex(i);
                  trackFunnel("course_select", item.name);
                }}
              >
                <span className={`it-price-icon it-price-icon-${i}`}>
                  <Icon />
                </span>
                <span className="it-price-option-text">
                  <strong>{item.name}</strong>
                  <span>
                    {item.grades} · {item.duration} минут
                  </span>
                </span>
                <span className="it-price-ladder">
                  {item.formats.map((format, n) => (
                    <span key={format.name}>
                      <small>{formatLabels[n]}</small>
                      <b>{formatRubles(format.price)}</b>
                    </span>
                  ))}
                </span>
                <span className="it-price-check" aria-hidden="true">
                  {index === i && <Check size={15} />}
                </span>
              </button>
            );
          })}
          <p className="it-price-format">
            <Clock3 size={18} /> Онлайн · оплата помесячно · работы проверяем
            вручную
          </p>
        </div>
        <div className="it-price-detail">
          <div aria-live="polite" aria-atomic="true">
            <div className="it-price-kicker">
              <span>ПОДПИСКА / {course.name}</span>
              <span>Без кредитов</span>
            </div>
            <p className="it-price-total">
              {formatRubles(group.price)} <span>₽/мес</span>
            </p>
            <p className="it-price-equation">
              {group.name} · уроки по <strong>{course.duration} минут</strong>
            </p>
            <div className="it-price-result">
              <span>РЕЗУЛЬТАТ</span>
              <h3>{course.result}</h3>
            </div>
            <ol className="it-price-stages">
              {course.stages.map((stage) => (
                <li key={stage}>{stage}</li>
              ))}
            </ol>
            <div className="it-price-timing">
              {individual.map((format) => (
                <span key={format.name}>
                  {format.name}{" "}
                  <b>{formatRubles(format.price)}&nbsp;₽ в месяц</b>
                </span>
              ))}
            </div>
          </div>
          <a
            href="#enroll"
            className="studio-button"
            onClick={() => onChoose(course.name)}
          >
            Выбрать «{inAccusative(course.name)}»
            <ArrowUpRight size={19} />
          </a>
          <p className="it-price-note">
            Цена за месяц занятий, оплата напрямую школе. Тематические вебинары
            для 6–11 класса — {formatRubles(WEBINAR_PRICE)}&nbsp;₽ за эфир. Заявка
            не обязывает к оплате.
          </p>
        </div>
      </div>
    </section>
  );
}
