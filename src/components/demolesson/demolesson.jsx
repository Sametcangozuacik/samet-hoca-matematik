import React from "react";
import { TESTS } from "@/data/tests";
import styles from "./demolesson.module.scss";

function TestList({ tests }) {
  return (
    <ul className={styles.demoLesson__list}>
      {tests.map(({ file, title, description, pages }) => (
        <li key={file} className={styles.demoLesson__item}>
          <h3>{title}</h3>
          <p>
            {description} ({pages}&nbsp;sayfa)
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
  );
}

// program verilirse yalnızca o programa ait testler, verilmezse hepsi sınıflara göre listelenir
export default function DemoLesson({ program }) {
  if (program) {
    const tests = TESTS.filter((test) => test.program === program);
    if (tests.length === 0) return null;

    return (
      <section className={styles.demoLesson}>
        <h2 className={styles.demoLesson__heading}>Ücretsiz Testler</h2>
        <TestList tests={tests} />
      </section>
    );
  }

  const groups = [...new Set(TESTS.map((test) => test.group))];

  return groups.map((group) => (
    <section key={group} className={styles.demoLesson}>
      <h2 className={styles.demoLesson__heading}>{group}</h2>
      <TestList tests={TESTS.filter((test) => test.group === group)} />
    </section>
  ));
}
