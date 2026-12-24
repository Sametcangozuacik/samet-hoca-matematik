import React from "react";
import Link from "next/link";
import DemoLesson from "@/components/demolesson/demolesson";
import { TESTS } from "@/data/tests";
import { SITE_URL, pageMetadata } from "@/data/site";
import styles from "@/components/programPage/programPage.module.scss";

export const metadata = pageMetadata({
  title: "Ücretsiz Matematik Testleri PDF | 5, 6, 8, 10. Sınıf ve TYT",
  description:
    "Örüntüler, bölünebilme, EBOB-EKOK, sayma, faktöriyel ve TYT hareket problemleri testlerini ücretsiz PDF olarak indirin.",
  path: "/testler",
});

const schema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: TESTS.map((test, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "LearningResource",
      name: test.title,
      description: test.description,
      url: `${SITE_URL}${test.file}`,
      learningResourceType: "Test",
      inLanguage: "tr",
      isAccessibleForFree: true,
    },
  })),
};

export default function Tests() {
  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <header className={styles.header}>
        <span className={styles.level}>5. Sınıftan TYT’ye</span>
        <h1>Ücretsiz Matematik Testleri</h1>
        <p>
          Lokasyon Matematik’in hazırladığı testleri PDF olarak indirip çözebilirsin.
          Takıldığın soruları WhatsApp’tan sorabilirsin.
        </p>
        <div className={styles.actions}>
          <a
            href={`https://wa.me/905073195505?text=${encodeURIComponent(
              "Merhaba, sitedeki testlerde çözemediğim bir soru var."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primary}
          >
            WhatsApp’tan Soru Sor
          </a>
          <Link href="/communication" className={styles.secondary}>
            Özel Ders Bilgisi Al
          </Link>
        </div>
      </header>
      <DemoLesson />
    </div>
  );
}
