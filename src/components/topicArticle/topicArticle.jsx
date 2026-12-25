import React from "react";
import Link from "next/link";
import JsonLd from "@/components/jsonLd/jsonLd";
import { ARTICLES } from "@/data/articles";
import { PROGRAMS } from "@/data/programs";
import { SITE_NAME, SITE_URL, breadcrumbSchema } from "@/data/site";
import { TESTS } from "@/data/tests";
import styles from "@/components/programPage/programPage.module.scss";

export function Example({ title, children }) {
  return (
    <div className={styles.example}>
      <h3>{title}</h3>
      {children}
    </div>
  );
}

export default function TopicArticle({ article, intro, children }) {
  const { path, name, title, description, heading, level, program } = article;
  const test = TESTS.find(({ file }) => file === article.test);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    inLanguage: "tr",
    image: `${SITE_URL}/og-image.png`,
    datePublished: "2026-12-25",
    mainEntityOfPage: `${SITE_URL}${path}`,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <div className={styles.page}>
      <JsonLd data={schema} />
      <JsonLd
        data={breadcrumbSchema({ name: "Örnek Testler", path: "/testler" }, { name, path })}
      />

      <header className={styles.header}>
        <span className={styles.level}>{level}</span>
        <h1>{heading}</h1>
        <p>{intro}</p>
      </header>

      <article className={styles.article}>
        {children}

        <h2>Şimdi sıra sende</h2>
        <p>
          Yukarıdaki örnekleri çözüme bakmadan bir kez de kendin çöz.{" "}
          {test ? (
            <>
              Ardından{" "}
              <a href={test.file} download={`${test.name} ${test.questions} Soru.pdf`}>
                {test.questions} soruluk {test.name} testini indir
              </a>
              .
            </>
          ) : (
            <>
              Diğer konular için <Link href="/testler">örnek testlerimizi</Link> indirebilirsin.
            </>
          )}
        </p>
        <div className={styles.actions}>
          <a
            href={`https://wa.me/905073195505?text=${encodeURIComponent(
              `Merhaba, ${name} konusunda çözemediğim bir soru var.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primary}
          >
            WhatsApp’tan Soru Sor
          </a>
          <Link href={`/${program}`} className={styles.secondary}>
            {PROGRAMS[program].title} Özel Ders
          </Link>
        </div>
      </article>

      <nav className={styles.related} aria-label="Diğer konu anlatımları">
        <h2>Diğer Konu Anlatımları</h2>
        <ul>
          {ARTICLES.filter((item) => item.path !== path).map((item) => (
            <li key={item.path}>
              <Link href={item.path}>{item.name}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
