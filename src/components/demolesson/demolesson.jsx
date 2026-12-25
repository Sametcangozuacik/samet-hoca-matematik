import React from "react";
import Image from "next/image";
import { TESTS } from "@/data/tests";
import styles from "./demolesson.module.scss";

export function TestCards({ tests, heading: Heading }) {
  return (
    <ul className={styles.demoLesson__list}>
      {tests.map(({ file, title, level, name, questions, feature, cover }) => (
        <li key={file} className={styles.demoLesson__card}>
          <div className={styles.demoLesson__cover}>
            <Image src={cover} alt={`${name} testinin kapağı`} width={360} height={510} unoptimized />
          </div>
          <div className={styles.demoLesson__body}>
            <span className={styles.demoLesson__level}>{level}</span>
            <Heading className={styles.demoLesson__name}>{name}</Heading>
            <p>
              {questions}&nbsp;soru · {feature}
            </p>
            <a
              className={styles.demoLesson__button}
              href={file}
              download={`${name} ${questions} Soru.pdf`}
              aria-label={`${title} PDF indir`}
            >
              PDF İndir
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}

// With a program, only its tests are listed; without one, all tests are listed
export default function DemoLesson({ program }) {
  if (!program) {
    return (
      <section className={styles.demoLesson}>
        <TestCards tests={TESTS} heading="h2" />
      </section>
    );
  }

  const tests = TESTS.filter((test) => test.program === program);
  if (tests.length === 0) return null;

  return (
    <section className={styles.demoLesson}>
      <h2 className={styles.demoLesson__heading}>Örnek Testler</h2>
      <TestCards tests={tests} heading="h3" />
    </section>
  );
}
