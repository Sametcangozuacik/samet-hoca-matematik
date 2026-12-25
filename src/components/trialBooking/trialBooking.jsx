"use client";

import React, { useEffect, useState } from "react";
import styles from "./trialBooking.module.scss";

const PHONE = "905073195505";
const TIME_ZONE = "Europe/Istanbul";
const DAY_MS = 24 * 60 * 60 * 1000;
const DAY_COUNT = 6;

// Lessons run Monday to Saturday, 09:00 - 20:00
const HOURS = Array.from({ length: 11 }, (_, index) => `${String(index + 9).padStart(2, "0")}:00`);
const LESSON_TYPES = ["Online", "Ankara’da yüz yüze"];
const LEVELS = ["İlkokul", "Ortaokul", "LGS", "Lise", "TYT – AYT", "KPSS – ALES", "Üniversite"];

function format(date, locale, options) {
  return new Intl.DateTimeFormat(locale, { timeZone: TIME_ZONE, ...options }).format(date);
}

// The next open days, starting from tomorrow
function getOpenDays() {
  const days = [];
  for (let offset = 1; days.length < DAY_COUNT; offset += 1) {
    const date = new Date(Date.now() + offset * DAY_MS);
    if (format(date, "en-US", { weekday: "short" }) === "Sun") continue;
    days.push({
      date: format(date, "tr-TR", { day: "numeric", month: "short" }),
      weekday: format(date, "tr-TR", { weekday: "short" }),
      full: format(date, "tr-TR", { day: "numeric", month: "long", weekday: "long" }),
    });
  }
  return days;
}

function Choices({ legend, name, options, value, onChange, className }) {
  return (
    <fieldset className={styles.group}>
      <legend>{legend}</legend>
      <div className={`${styles.options} ${className}`}>
        {options.map(({ id, label }) => (
          <label key={id} className={styles.option}>
            <input
              type="radio"
              name={name}
              value={id}
              checked={value === id}
              onChange={() => onChange(id)}
            />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function TrialBooking() {
  // The dates depend on today, so they are only filled in in the browser
  const [days, setDays] = useState([]);
  const [day, setDay] = useState("");
  const [hour, setHour] = useState("");
  const [lessonType, setLessonType] = useState(LESSON_TYPES[0]);
  const [level, setLevel] = useState("");

  useEffect(() => {
    setDays(getOpenDays());
  }, []);

  const isReady = Boolean(day && hour);
  const message = [
    "Merhaba, 20 dakikalık ücretsiz tanışma dersi için uygun musunuz?",
    `Gün: ${day}`,
    `Saat: ${hour}`,
    `Ders: ${lessonType}`,
    level && `Seviye: ${level}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section id="book-trial" className={styles.booking} aria-labelledby="book-trial-title">
      <div className={styles.card}>
        <div className={styles.header}>
          <h2 id="book-trial-title">Ücretsiz Tanışma Dersini Planla</h2>
          <p>Sana uyan günü ve saati seç, mesajın WhatsApp’ta hazır açılsın.</p>
        </div>

        <Choices
          legend="Gün"
          name="trial-day"
          className={styles.days}
          options={days.map(({ full, weekday, date }) => ({
            id: full,
            label: (
              <>
                <strong>{weekday}</strong> {date}
              </>
            ),
          }))}
          value={day}
          onChange={setDay}
        />

        <Choices
          legend="Saat"
          name="trial-hour"
          className={styles.hours}
          options={HOURS.map((item) => ({ id: item, label: item }))}
          value={hour}
          onChange={setHour}
        />

        <div className={styles.row}>
          <Choices
            legend="Ders"
            name="trial-type"
            className={styles.types}
            options={LESSON_TYPES.map((item) => ({ id: item, label: item }))}
            value={lessonType}
            onChange={setLessonType}
          />
          <div className={styles.group}>
            <label htmlFor="trial-level">Seviye (isteğe bağlı)</label>
            <select id="trial-level" value={level} onChange={(event) => setLevel(event.target.value)}>
              <option value="">Seç</option>
              {LEVELS.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>

        {isReady ? (
          <a
            className={styles.submit}
            href={`https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp’tan Gönder: {day}, {hour}
          </a>
        ) : (
          <button type="button" className={styles.submit} disabled>
            Önce gün ve saat seç
          </button>
        )}
        <p className={styles.note}>
          Seçimin bir taleptir. Samet Hoca WhatsApp’tan onaylayınca dersin kesinleşir.
        </p>
      </div>
    </section>
  );
}
