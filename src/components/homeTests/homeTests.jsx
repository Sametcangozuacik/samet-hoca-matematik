import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ARTICLES } from "@/data/articles";
import { TESTS } from "@/data/tests";
import styles from "./homeTests.module.scss";

const FEATURED = TESTS.filter((test) => test.featured);
const TOTAL_QUESTIONS = TESTS.reduce((sum, test) => sum + test.questions, 0);

export default function HomeTests() {
  return (
    <section className={styles.homeTests}>
      <div className={styles.board}>
        <div className={styles.intro}>
          <h2>Örnek Testleri İndir, Kendini Dene</h2>
          <p>Lokasyon Matematik’in hazırladığı testleri çöz, takıldığın soruyu WhatsApp’tan sor.</p>
          <ul className={styles.facts}>
            <li>
              <strong>{TESTS.length}</strong> test
            </li>
            <li>
              <strong>{TOTAL_QUESTIONS}</strong> soru
            </li>
          </ul>
          <Link href="/testler" className={styles.allLink}>
            Tüm Testleri Gör
          </Link>
        </div>

        <ul className={styles.covers}>
          {FEATURED.map(({ file, cover, level, name, questions }) => (
            <li key={file}>
              <a href={file} download={`${name} ${questions} Soru.pdf`} className={styles.test}>
                <Image
                  className={styles.cover}
                  src={cover}
                  alt=""
                  width={360}
                  height={510}
                  unoptimized
                />
                <span className={styles.level}>{level}</span>
                <span className={styles.name}>{name}</span>
                <span className={styles.download}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 4v11m-5-5 5 5 5-5M5 20h14" />
                  </svg>
                  {questions} soru · PDF
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <nav className={styles.articles} aria-label="Konu anlatımları">
        <span>Önce konuyu tekrar et:</span>
        {ARTICLES.map(({ path, name }) => (
          <Link key={path} href={path}>
            {name}
          </Link>
        ))}
      </nav>
    </section>
  );
}
