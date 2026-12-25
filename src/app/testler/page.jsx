import React from "react";
import Link from "next/link";
import DemoLesson from "@/components/demolesson/demolesson";
import { TESTS } from "@/data/tests";
import JsonLd from "@/components/jsonLd/jsonLd";
import { SITE_URL, breadcrumbSchema, pageMetadata } from "@/data/site";
import styles from "@/components/programPage/programPage.module.scss";

export const metadata = pageMetadata({
  title: "Ücretsiz Matematik Testleri PDF | LGS, 9. Sınıf, TYT, AYT",
  description:
    "LGS olasılık, 9. sınıf doğrusal fonksiyonlar, TYT özel üçgenler, AYT logaritma ve limit: 8 test, 880 soru. Ücretsiz PDF indirin.",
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
      <JsonLd data={breadcrumbSchema({ name: "Ücretsiz Testler", path: "/testler" })} />
      <header className={styles.header}>
        <span className={styles.level}>LGS · 9. Sınıf · TYT · AYT</span>
        <h1>Ücretsiz Matematik Testleri</h1>
        <p>
          Lokasyon Matematik’in hazırladığı testleri PDF olarak indirip çözebilirsin.
          Cevaplar her testin içinde.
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

      <nav className={styles.related} aria-label="Konu anlatımları">
        <h2>Konu Anlatımı</h2>
        <ul>
          <li>
            <Link href="/konu-anlatimi/ebob-ekok">EBOB – EKOK Nasıl Bulunur?</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
