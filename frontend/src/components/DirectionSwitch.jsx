/* Native links intentionally load each direction with its own page stylesheet. */
/* eslint-disable @next/next/no-html-link-for-pages */
import { Code2, GraduationCap, ArrowUpRight } from "lucide-react";
import "./DirectionSwitch.css";

export function DirectionBridge({ active = "it", wide = false }) {
  return (
    <nav
      className={`${wide ? "direction-bridge-wide" : "section"} direction-bridge direction-bridge-${active}`}
      aria-label="Другое направление"
    >
      <p>
        {active === "it"
          ? "Нужны школьные предметы?"
          : "Хочется создавать своё?"}
        <strong>
          {active === "it"
            ? "Репетиторство, ОГЭ и ЕГЭ"
            : "Логика, код и первые заказы"}
        </strong>
      </p>
      <div>
        <a href="/" aria-current={active === "it" ? "page" : undefined}>
          <Code2 size={18} />
          Программирование
        </a>
        <a
          href="/school"
          aria-current={active === "school" ? "page" : undefined}
        >
          <GraduationCap size={18} />
          Школа
        </a>
      </div>
    </nav>
  );
}

export default function DirectionSwitch({ active = "it" }) {
  return (
    <div className={`direction-bar direction-${active}`}>
      <div className="direction-inner">
        <span className="direction-caption">
          Одна школа.
          <br />
          <strong>С 1 по 11 класс.</strong>
        </span>
        <div
          className="direction-switch"
          role="navigation"
          aria-label="Направления школы"
        >
          <span className="direction-slider" aria-hidden="true" />
          <a href="/" aria-current={active === "it" ? "page" : undefined}>
            <Code2 />
            <span>
              Программирование<small>От логики до фриланса</small>
            </span>
            <ArrowUpRight className="direction-arrow" />
          </a>
          <a
            href="/school"
            aria-current={active === "school" ? "page" : undefined}
          >
            <GraduationCap />
            <span>
              Школа и экзамены<small>Репетиторство, ОГЭ и ЕГЭ</small>
            </span>
            <ArrowUpRight className="direction-arrow" />
          </a>
        </div>
        <span className="direction-hint">
          {active === "it" ? (
            <span>
              Развиваем таланты
              <br />с 2018 года
            </span>
          ) : (
            "Разбираемся в сложном"
          )}
          <i />
        </span>
      </div>
    </div>
  );
}
