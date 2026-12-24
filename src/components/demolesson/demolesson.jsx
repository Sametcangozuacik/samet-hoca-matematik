import React from "react";
import { TESTS } from "@/data/tests";
import styles from "./demolesson.module.scss";

// program verilirse yalnızca o programa ait testler listelenir
export default function DemoLesson({ program }) {
  const tests = program ? TESTS.filter((test) => test.program === program) : TESTS;
  if (tests.length === 0) return null;

  return (
    <section className={styles.demoLesson}>
      <h2 className={styles.demoLesson__heading}>
        {program ? "Ücretsiz Testler" : "PDF Testleri İndir"}
      </h2>
      <ul className={styles.demoLesson__list}>
        {tests.map(({ file, title, description, pages }) => (
          <li key={file} className={styles.demoLesson__item}>
            <h3>{title}</h3>
            <p>
              {description} ({pages} sayfa)
            </p>
            <a
              className={styles.demoLesson__button}
              href={file}
              download
              aria-label={`${title} PDF indir`}
            >
              PDF İndir
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
