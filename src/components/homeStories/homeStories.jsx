import React from "react";
import Link from "next/link";
import { TRANSFORMATION_STORIES } from "@/data/stories";
import styles from "./homeStories.module.scss";

export default function HomeStories() {
  return (
    <section className={styles.stories}>
      <div className={styles.container}>
        <h2>Öğrencilerin Gelişimi</h2>
        <ul className={styles.list}>
          {TRANSFORMATION_STORIES.map(({ id, exam, student, before, after, duration }) => (
            <li key={id} className={styles.card}>
              <span className={styles.exam}>{exam}</span>
              <h3>{student}</h3>
              <p className={styles.change}>
                <span>{before}</span>
                <span aria-hidden="true">→</span>
                <strong>{after}</strong>
              </p>
              <p className={styles.duration}>{duration}</p>
            </li>
          ))}
        </ul>
        <Link href="/ours?tab=achievements" className={styles.allLink}>
          Yıllara göre tüm sonuçlar
        </Link>
      </div>
    </section>
  );
}
