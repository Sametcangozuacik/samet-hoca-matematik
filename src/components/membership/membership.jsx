import React from "react";
import Image from "next/image";
import Membershipone from "../../../public/membership/membershipone.png";
import Membershiptwo from "../../../public/membership/membershiptwo.png";
import Membershipthree from "../../../public/membership/membershipthree.png";
import styles from "./membership.module.scss";

const trustHighlights = [
  { icon: "⚡", text: "Aynı Gün Hızlı Dönüş" },
  { icon: "🛡️", text: "Onaylı & Deneyimli Eğitmenler" },
  { icon: "💬", text: "Komisyonsuz Doğrudan İletişim" },
  { icon: "🤝", text: "Ücretsiz İlk Ön Görüşme" },
];

const steps = [
  {
    number: "01",
    badge: "1. Adım • Öğretmen Keşfi",
    speedTag: "⏱️ 2 Dakikada Keşfet",
    title: "İhtiyacına En Uygun Öğretmeni Bul",
    description: [
      <>
        Matematik derslerine mi ihtiyacın var? <strong>Lokasyon Matematik</strong>,
        hedeflerine en uygun ve konumuna en yakın veya online matematik
        öğretmenini bulmanı sağlar.
      </>,
      <>
        İlkokul takviyesinden <strong>YKS (TYT-AYT), LGS, KPSS</strong> ve
        üniversite derslerine kadar geniş bir yelpazede uzman öğretmenleri
        gelişmiş arama motorumuz sayesinde dakikalar içinde keşfedebilirsin.
      </>,
    ],
    tags: ["İlkokul & Ortaokul", "LGS & YKS", "KPSS & ALES", "Üniversite"],
    image: Membershipone,
    alt: "Lokasyon Matematik Öğretmen Arama",
    reverse: false,
  },
  {
    number: "02",
    badge: "2. Adım • Karşılaştırma & Seçim",
    speedTag: "🔍 Şeffaf Karşılaştırma",
    title: "Profilleri İncele ve Talebini İlet",
    description: [
      <>
        Öğretmenlerin <strong>tecrübeleri, uzmanlık alanları</strong>, ders
        verdikleri bölgeler, üniversite bilgileri ve saatlik ders ücretleri gibi
        tüm detaylara şeffaf şekilde ulaşabilirsin.
      </>,
      <>
        Birçok kritere göre karşılaştırma yaparak bütçene ve hedefine en uygun
        öğretmene ders talebini ilet; öğretmenin sana dönüş sağlasın, şartları
        konuşun ve derslere hemen başlayın. Lokasyon Matematik&apos;te saatlik
        ücret aralığı genellikle <strong>1.000 TL – 2.000 TL</strong> bandında
        her bütçeye uygun seçenekler sunar.
      </>,
    ],
    tags: ["Şeffaf Ücretler", "Detaylı Özgeçmiş", "Veli & Öğrenci Dostu"],
    image: Membershiptwo,
    alt: "Matematik Öğretmeni Profil Karşılaştırma",
    reverse: true,
  },
  {
    number: "03",
    badge: "3. Adım • Hızlı İletişim",
    speedTag: "⚡ Gün İçinde Dönüş",
    title: "Genel Talep Oluştur veya Doğrudan Ara",
    description: [
      <>
        Alternatifleri değerlendirmek istersen, kullanım kolaylığı sunan
        panelimizden <strong>&quot;Genel Ders Talebi&quot;</strong>{" "}
        oluşturabilirsin. İsteklerini net bir şekilde belirttiğinde kriterlerine
        en uygun öğretmenler gün içerisinde seninle iletişime geçer.
      </>,
      <>
        Dilersen öğretmen profillerindeki <strong>arama ve WhatsApp</strong>{" "}
        iletişim butonlarını kullanarak aracısız ve hızlı bir şekilde görüşme
        sağlayabilir, ders detaylarını doğrudan konuşabilirsin.
      </>,
    ],
    tags: ["Gün İçinde Dönüş", "WhatsApp İletişimi", "Doğrudan Görüşme"],
    image: Membershipthree,
    alt: "Hızlı Ders Talebi ve WhatsApp İletişimi",
    reverse: false,
  },
];

export default function Membership() {
  return (
    <section className={styles.memberShipSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionBadge}>Nasıl Çalışır?</span>
          <h2 className={styles.memberShipSectionHeading}>
            Ders Alabileceğin En İyi Öğretmenlere{" "}
            <span>Nasıl Ulaşabilirsin?</span>
          </h2>
          <p className={styles.sectionSubtitle}>
            Üç kolay adımda sana en uygun matematik öğretmenini keşfet, iletişime
            geç ve hedeflerine emin adımlarla ilerle.
          </p>

          <div className={styles.trustBar}>
            {trustHighlights.map((item) => (
              <div key={item.text} className={styles.trustItem}>
                <span className={styles.trustIcon}>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.stepsWrapper}>
          {steps.map((step) => (
            <div
              key={step.number}
              className={`${styles.memberShipSectionContent} ${
                step.reverse ? styles.reverse : ""
              }`}
            >
              <div className={styles.imageColumn}>
                <div className={styles.imageCard}>
                  <span className={styles.floatingStepNumber}>
                    {step.number}
                  </span>
                  <span className={styles.floatingSpeedBadge}>
                    {step.speedTag}
                  </span>
                  <Image
                    src={step.image}
                    alt={step.alt}
                    width={500}
                    height={500}
                    className={styles.stepImage}
                  />
                </div>
              </div>

              <div className={styles.memberShipSectionContentText}>
                <span className={styles.stepBadge}>{step.badge}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                {step.description.map((paragraph, idx) => (
                  <p key={idx} className={styles.memberShipParagraph}>
                    {paragraph}
                  </p>
                ))}
                <div className={styles.stepTags}>
                  {step.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}