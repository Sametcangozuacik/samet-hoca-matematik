import React from "react";
import Link from "next/link";
import { PIN_PATH } from "@/data/logo";
import { TRANSFORMATION_STORIES } from "@/data/stories";
import styles from "./homeStories.module.scss";

// Plot area inside the 300 x 184 drawing
const PLOT = { left: 24, right: 288, top: 42, bottom: 160 };
const START_X = 62;
const END_X = 236;

const formatScore = (score) => score.toLocaleString("tr-TR");

function GrowthChart({ from, to, max }) {
  const toY = (score) => PLOT.bottom - (score / max) * (PLOT.bottom - PLOT.top);
  const startY = toY(from);
  const endY = toY(to);
  const line = `M ${START_X} ${startY} C ${START_X + 80} ${startY} ${END_X - 70} ${endY} ${END_X} ${endY}`;

  return (
    <svg className={styles.chart} viewBox="0 0 300 184" aria-hidden="true">
      {[0.25, 0.5, 0.75, 1].map((step) => (
        <line
          key={step}
          className={styles.grid}
          x1={PLOT.left}
          x2={PLOT.right}
          y1={toY(max * step)}
          y2={toY(max * step)}
        />
      ))}
      <path className={styles.axis} d={`M ${PLOT.left} 22 V ${PLOT.bottom} H ${PLOT.right}`} />
      <path
        className={styles.area}
        d={`${line} V ${PLOT.bottom} H ${START_X} Z`}
      />
      <path className={styles.line} d={line} />

      <circle className={styles.start} cx={START_X} cy={startY} r="6" />
      <text className={styles.startScore} x={START_X} y={startY - 14}>
        {formatScore(from)}
      </text>
      <text className={styles.tick} x={START_X} y="178">
        Önce
      </text>

      <svg x={END_X - 11.3} y={endY - 36} width="23" height="36" viewBox="22 108 79 123">
        <circle className={styles.pinDot} cx="61.3" cy="148.9" r="24.5" />
        <path className={styles.pin} d={PIN_PATH} />
      </svg>
      <text className={styles.tick} x={END_X} y="178">
        Sonra
      </text>
    </svg>
  );
}

export default function HomeStories() {
  return (
    <section className={styles.stories}>
      <div className={styles.container}>
        <h2>Öğrencilerin Gelişimi</h2>
        <p className={styles.intro}>Derslere başlarken ve ders dönemi sonunda aldıkları sonuçlar.</p>

        <ul className={styles.list}>
          {TRANSFORMATION_STORIES.map(({ id, exam, student, chart, duration }) => (
            <li key={id} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.exam}>{exam}</span>
                <span className={styles.gain}>{chart.gain}</span>
              </div>
              <GrowthChart {...chart} />
              <p className={styles.score}>
                <span>{formatScore(chart.from)}</span>
                <span aria-hidden="true">→</span>
                <strong>{formatScore(chart.to)}</strong>
                <span className={styles.label}>{chart.label}</span>
              </p>
              <div className={styles.student}>
                <h3>{student}</h3>
                <p>{duration}</p>
              </div>
            </li>
          ))}
        </ul>

        <Link href="/ours?tab=achievements" className={styles.allLink}>
          Yıllara Göre Tüm Sonuçlar
        </Link>
      </div>
    </section>
  );
}
