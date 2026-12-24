import React from "react";
import Link from "next/link";
import styles from "@/components/programPage/programPage.module.scss";

export const metadata = {
  title: "Sayfa Bulunamadı | Lokasyon Matematik",
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <span className={styles.level}>404</span>
        <h1>Aradığınız sayfa bulunamadı</h1>
        <p>Sayfa taşınmış veya adres yanlış yazılmış olabilir.</p>
        <div className={styles.actions}>
          <Link href="/" className={styles.primary}>
            Ana Sayfaya Dön
          </Link>
          <Link href="/testler" className={styles.secondary}>
            Ücretsiz Testler
          </Link>
        </div>
      </div>
    </div>
  );
}
