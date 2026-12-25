"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import SplitText from "../splittext/splittext.jsx";
import section from "../../../public/Privatetuition/privatetuition.webp";
import styles from "./mainsection.module.scss";

export default function MainSection() {
  const whatsappUrl =
    "https://wa.me/905073195505?text=Merhaba%2C%20%C3%BCcretsiz%20tan%C4%B1%C5%9Fma%20ve%20seviye%20analizi%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.";

  const programs = ["LGS Hazırlık", "TYT - AYT", "Okula Takviye", "Birebir Ders"];

  return (
    <section className={styles.mainSection}>
      <div className={styles.mainSectionBox}>
        <div className={styles.leftContent}>
          <div className={styles.locationBadge}>
            <span className={styles.liveDot} />
            <span>Ankara Yüz Yüze & Türkiye Geneli Online</span>
          </div>

          <h1 className={styles.titleStack}>
            <SplitText
              as="span"
              text="Matematikte Zirveye"
              className={styles.mainSectionTitleOne}
              delay={80}
              duration={0.6}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 35 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-80px"
              textAlign="left"
            />

            <SplitText
              as="span"
              text="Lokasyon Matematik"
              className={styles.mainSectionTitleTwo}
              delay={100}
              duration={0.6}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 35 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-80px"
              textAlign="left"
            />

            <SplitText
              as="span"
              text="ile Ulaşın!"
              className={styles.mainSectionTitleThree}
              delay={120}
              duration={0.6}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 35 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-80px"
              textAlign="left"
            />
          </h1>

          <p className={styles.mainP}>
            Ankara’da yüz yüze, Türkiye genelinde online matematik özel ders.
            Ezbere dayalı yöntemler yerine; öğrencinin seviyesine özel hazırlanan
            birebir ders programı ve düzenli soru analiziyle matematiği kalıcı
            başarıya dönüştürüyoruz.
          </p>

          <div className={styles.programTags}>
            {programs.map((program) => (
              <span key={program} className={styles.programTag}>
                ✓ {program}
              </span>
            ))}
          </div>

          <div className={styles.buttonGroup}>
            <a
              href={whatsappUrl}
              className={styles.mainSectionButton}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Ücretsiz Tanışma Dersi</span>
              <span className={styles.arrow}>→</span>
            </a>

            <Link href="/#book-trial" className={styles.secondaryButton}>
              Gün ve Saat Seç
            </Link>
          </div>

          <div className={styles.trustBar}>
            <div className={styles.trustItem}>
              <strong>%100 Birebir</strong>
              <span>Kişiye Özel Plan</span>
            </div>
            <span className={styles.trustDivider} />
            <div className={styles.trustItem}>
              <strong>Haftalık Takip</strong>
              <span>Veli & Öğrenci Raporu</span>
            </div>
            <span className={styles.trustDivider} />
            <div className={styles.trustItem}>
              <strong>Yeni Nesil</strong>
              <span>Soru Çözüm Analizi</span>
            </div>
          </div>
        </div>

        <figure className={styles.rightImageWrapper}>
          <Image
            src={section}
            alt="Samet Hoca, birebir matematik özel ders"
            className={styles.mainSectionImage}
            priority
          />
          <figcaption className={styles.photoCaption}>Samet Hoca</figcaption>
        </figure>
      </div>
    </section>
  );
}