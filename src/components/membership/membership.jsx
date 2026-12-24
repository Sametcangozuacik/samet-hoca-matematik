import React from "react";
import Image from "next/image";
import sametHoca from "../../../public/Privatetuition/privatetuition.webp";
import planImage from "../../../public/membership/membershiptwo.png";
import lessonImage from "../../../public/membership/membershipone.png";
import styles from "./membership.module.scss";

const trustHighlights = [
  { icon: "🎓", text: "Gazi Üniversitesi Matematik" },
  { icon: "📘", text: "8 Yılı Aşkın Ders Deneyimi" },
  { icon: "💬", text: "Hocayla Doğrudan İletişim" },
  { icon: "🤝", text: "Ücretsiz Tanışma Dersi" },
];

const steps = [
  {
    number: "01",
    badge: "1. Adım • Tanışma",
    speedTag: "👋 Merhaba!",
    title: "Samet Hoca ile Tanış",
    description: [
      <>
        <strong>Samet Hoca</strong>, Gazi Üniversitesi’nde Matematik
        eğitimi aldı, ardından matematik alanında yüksek lisans yaptı. 8 yılı aşkın süredir birebir ders veriyor.
      </>,
      <>
        Derslerinde formül ezberletmek yerine <strong>konunun mantığını</strong>{" "}
        kavratıyor. Amacı, öğrencinin yeni nesil sorulara kendi başına ve
        güvenle yaklaşabilmesi.
      </>,
    ],
    tags: ["İlkokul & Ortaokul", "LGS & YKS", "KPSS & ALES", "Üniversite"],
    image: sametHoca,
    alt: "Lokasyon Matematik’ten Samet Hoca",
    isPhoto: true,
    reverse: false,
  },
  {
    number: "02",
    badge: "2. Adım • Seviye Analizi & Plan",
    speedTag: "⏱️ 20 Dakika Ücretsiz",
    title: "Ücretsiz Görüşme ve Sana Özel Plan",
    description: [
      <>
        Her şey <strong>20 dakikalık ücretsiz tanışma dersiyle</strong> başlar.
        Samet Hoca seviyeni, eksik konularını ve hedefini seninle ve velinle
        birlikte belirler.
      </>,
      <>
        Ardından okul ve sınav takvimine uyan <strong>haftalık çalışma planını</strong>{" "}
        hazırlar. Saatlik ders ücreti genellikle{" "}
        <strong>1.000 TL – 2.000 TL</strong> arasındadır; seviyeye ve dersin
        online ya da yüz yüze olmasına göre değişir.
      </>,
    ],
    tags: ["Seviye Tespiti", "Haftalık Plan", "Net Ücret Bilgisi"],
    image: planImage,
    alt: "Öğrenciye özel haftalık çalışma planı",
    reverse: true,
  },
  {
    number: "03",
    badge: "3. Adım • Birebir Ders & Takip",
    speedTag: "📈 Düzenli Takip",
    title: "Birebir Ders, Ödev ve Gelişim Takibi",
    description: [
      <>
        Dersler <strong>Ankara’da yüz yüze</strong> ya da grafik tablet ve
        dijital tahtayla <strong>online</strong> yapılır. Dersi yalnızca
        dinlemezsin; soruları tahtada kendin çözer, takıldığın yeri hemen
        sorarsın.
      </>,
      <>
        Ödevlerin kontrol edilir, deneme netlerin takip edilir ve gelişimin
        velinle paylaşılır. Ders dışında çözemediğin soruları{" "}
        <strong>WhatsApp</strong> üzerinden gönderebilirsin.
      </>,
    ],
    tags: ["Yüz Yüze & Online", "Ödev Kontrolü", "Veli Bilgilendirme"],
    image: lessonImage,
    alt: "Tahta başında etkileşimli matematik dersi",
    reverse: false,
  },
];

export default function Membership() {
  return (
    <section className={styles.memberShipSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionBadge}>Samet Hoca & Ders İşleyişi</span>
          <h2 className={styles.memberShipSectionHeading}>
            Samet Hoca ile Dersler <span>Nasıl İşliyor?</span>
          </h2>
          <p className={styles.sectionSubtitle}>
            İlk görüşmeden sınav gününe kadar seni nasıl bir süreç beklediğini üç
            adımda gör.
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
                    className={`${styles.stepImage} ${
                      step.isPhoto ? styles.stepPhoto : ""
                    }`}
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