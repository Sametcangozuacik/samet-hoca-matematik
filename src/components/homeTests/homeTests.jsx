import React from "react";
import Link from "next/link";
import { TestCards } from "@/components/demolesson/demolesson";
import { ARTICLES } from "@/data/articles";
import { TESTS } from "@/data/tests";
import styles from "./homeTests.module.scss";

export default function HomeTests() {
  return (
    <section className={styles.homeTests}>
      <div className={styles.header}>
        <h2>Örnek Testleri İndir</h2>
        <p>Lokasyon Matematik’in hazırladığı testleri çöz, takıldığın soruyu WhatsApp’tan sor.</p>
      </div>
      <TestCards tests={TESTS.filter((test) => test.featured)} heading="h3" />
      <Link href="/testler" className={styles.allLink}>
        {TESTS.length} Testin Tamamını Gör
      </Link>
      <nav className={styles.articles} aria-label="Konu anlatımları">
        <span>Konu anlatımları:</span>
        {ARTICLES.map(({ path, name }) => (
          <Link key={path} href={path}>
            {name}
          </Link>
        ))}
      </nav>
    </section>
  );
}
