import React from "react";
import Link from "next/link";
import DemoLesson from "@/components/demolesson/demolesson";
import { ARTICLES } from "@/data/articles";
import { PROGRAMS, COMMON_FAQ } from "@/data/programs";
import { SITE_URL, SITE_NAME } from "@/data/site";
import styles from "./programPage.module.scss";

export default function ProgramPage({ slug, title, level, description, metaDescription, aboutTitle, about, faq, children }) {
  const whatsappUrl = `https://wa.me/905073195505?text=${encodeURIComponent(
    `Merhaba, ${title} programı hakkında bilgi almak istiyorum.`
  )}`;

  const articles = ARTICLES.filter((article) => article.program === slug);
  const url = `${SITE_URL}/${slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `${title} Özel Ders`,
        serviceType: "Matematik özel ders",
        description: metaDescription,
        url,
        areaServed: [
          { "@type": "City", name: "Ankara" },
          { "@type": "Country", name: "Türkiye" },
        ],
        provider: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      },
    ],
  };

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <header className={styles.header}>
        <span className={styles.level}>{level}</span>
        <h1>{title} Özel Ders</h1>
        <p>{description}</p>
        <div className={styles.actions}>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primary}
          >
            WhatsApp ile Bilgi Al
          </a>
          <Link href="/#book-trial" className={styles.secondary}>
            Tanışma Dersi Planla
          </Link>
        </div>
      </header>

      <section className={styles.about}>
        <h2>{aboutTitle}</h2>
        {about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {articles.length > 0 && (
          <p>
            Konu tekrarı için:{" "}
            {articles.map(({ path, name }, index) => (
              <React.Fragment key={path}>
                {index > 0 && ", "}
                <Link href={path}>{name}</Link>
              </React.Fragment>
            ))}
          </p>
        )}
      </section>

      <DemoLesson program={slug} />

      <section className={styles.topics}>
        <h2>Konular</h2>
        {children}
      </section>

      <section className={styles.faq}>
        <h2>Sık Sorulan Sorular</h2>
        {[...faq, ...COMMON_FAQ].map(({ question, answer }) => (
          <div key={question} className={styles.faqItem}>
            <h3>{question}</h3>
            <p>{answer}</p>
          </div>
        ))}
      </section>

      <nav className={styles.related} aria-label="Diğer programlar">
        <h2>Diğer Programlarımız</h2>
        <ul>
          {Object.entries(PROGRAMS)
            .filter(([key]) => key !== slug)
            .map(([key, program]) => (
              <li key={key}>
                <Link href={`/${key}`}>{program.title}</Link>
              </li>
            ))}
        </ul>
      </nav>
    </div>
  );
}
