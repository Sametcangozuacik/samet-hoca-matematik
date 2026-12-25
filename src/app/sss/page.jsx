import React from "react";
import FrequentlyAsked from "../ours/frequentlyAsked/frequentlyasked";
import JsonLd from "@/components/jsonLd/jsonLd";
import { breadcrumbSchema, pageMetadata } from "@/data/site";
import styles from "../ours/ourspage.module.scss";

export const metadata = pageMetadata({
  title: "Matematik Özel Ders Sıkça Sorulan Sorular | Lokasyon Matematik",
  description:
    "Ders ücretleri, paketler, ders süresi, online ders, iptal koşulları ve ücretsiz deneme dersi hakkında merak edilenler.",
  path: "/sss",
});

// Ana sayfadaki Samet Hoca tanıtımıyla çeliştiği için netleşene kadar burada gösterilmiyor
const EXCLUDED = ["egitmen-degisikligi", "egitmen-secimi"];

export default function Faq() {
  return (
    <div className={styles.oursPageSection}>
      <JsonLd data={breadcrumbSchema({ name: "Sıkça Sorulan Sorular", path: "/sss" })} />
      <div className={styles.oursContainer}>
        <div className={styles.componentContainer}>
          <FrequentlyAsked headingTag="h1" excludeIds={EXCLUDED} initialVisibleCount={50} />
        </div>
      </div>
    </div>
  );
}
