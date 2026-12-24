import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import styles from "./maintabel.module.scss";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ABILITIES = [
  {
    name: "İlköğretim Matematik",
    level: "1 – 4. Sınıf",
    description:
      "Matematiği sevdirerek temel işlem becerisi, mantık yürütme ve kalıcı öğrenme alışkanlığı kazandırıyoruz.",
    tags: ["Temel Kavramlar", "Oyunlaştırılmış Anlatım"],
    href: "/ilkokul",
    image: "/maintable/maintabloone.svg",
  },
  {
    name: "Ortaokul Matematik",
    level: "5 – 8. Sınıf & LGS",
    description:
      "Okul derslerine tam destek ve LGS odaklı yeni nesil soru çözüm stratejileriyle adım adım ilerleme.",
    tags: ["LGS Hazırlık", "Yeni Nesil Sorular"],
    href: "/ortaokul",
    image: "/maintable/maintablotwo.svg",
  },
  {
    name: "Lise Matematik",
    level: "9 – 12. Sınıf",
    description:
      "Yazılı sınavlara hazırlık, konu eksiklerini kapatma ve sağlam bir temel oluşturma programı.",
    tags: ["Yazılıya Hazırlık", "Konu Takibi"],
    href: "/liseye-hazirlik",
    image: "/maintable/maintablothree.svg",
  },
  {
    name: "YKS Matematik",
    level: "TYT – AYT",
    description:
      "Süre yönetimi, deneme analizi ve hedef odaklı birebir ders ile sınav netlerini zirveye taşıyoruz.",
    tags: ["TYT - AYT", "Deneme Analizi"],
    href: "/universite-hazirlik",
    image: "/maintable/maintablosix.svg",
  },
  {
    name: "KPSS & ALES Matematik",
    level: "Lisans / Ön Lisans",
    description:
      "Sınav formatına uygun pratik çözüm teknikleri, hız kazandıran yöntemler ve çıkmış soru analizleri.",
    tags: ["Hızlı Çözüm", "Soru Pratiği"],
    href: "/kpss-ales",
    image: "/maintable/maintablofour.svg",
  },
  {
    name: "Üniversite Matematik",
    level: "Lisans Dersleri",
    description:
      "Calculus, Lineer Cebir ve Diferansiyel Denklemler gibi temel üniversite derslerinde vize-final desteği.",
    tags: ["Calculus I-II", "Lineer Cebir"],
    href: "/universite-hazirlik#universite-dersleri",
    image: "/maintable/maintablofive.svg",
  },
];

export default function MainTable() {
  return (
    <section
      className={`${styles.abilities} ${jakarta.className}`}
      aria-labelledby="abilities-title"
    >
      <div className={styles.sectionInner}>
        {/* Bölüm Üst Başlık Alanı */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionEyebrow}>Eğitim Programlarımız</span>
          <h2 id="abilities-title" className={styles.abilitiesTitle}>
            Her Seviyeye Özel Matematik Desteği
          </h2>
          <p className={styles.sectionSubtitle}>
            Öğrencinin seviyesine ve hedefine göre planlanan birebir ve online ders
            programlarımızı inceleyin.
          </p>
        </div>

        {/* Kartlar Grid Alanı */}
        <div className={styles.abilitiesContainer}>
          {ABILITIES.map(({ name, level, description, tags, href, image }, index) => (
            <Link key={name} href={href} className={styles.abilityCard}>
              {/* Kart Üst Satır: İkon + Seviye Rozeti */}
              <div className={styles.cardTop}>
                <div className={styles.iconWrapper}>
                  <Image
                    src={image}
                    alt=""
                    width={36}
                    height={36}
                    className={styles.abilityImage}
                    priority={index < 3}
                  />
                </div>
                <span className={styles.levelBadge}>{level}</span>
              </div>

              {/* Başlık & Açıklama */}
              <h3 className={styles.abilityName}>{name}</h3>
              <p className={styles.abilityDesc}>{description}</p>

              {/* Alt Etiketler */}
              <div className={styles.cardTags}>
                {tags.map((tag) => (
                  <span key={tag} className={styles.cardTag}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Kart Alt Yönlendirme */}
              <div className={styles.cardFooter}>
                <span className={styles.cardAction}>
                  Programı İncele <span className={styles.arrow}>→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}