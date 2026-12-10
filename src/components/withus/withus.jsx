"use client";
import React, { useState } from "react";
import styles from "./withus.module.scss";

const CONTENT = {
  student: {
    badge: "Birebir & Online Özel Ders",
    titleStart: "Matematikte Hedefine",
    titleHighlight: "Bizimle Ulaş",
    description:
      "Tüm süreçlerinde maksimum verimde çalışmak, zamanını en iyi şekilde yönetmek ve sınav hedefine doğrudan ilerlemek için kişiye özel ders programıyla şimdi tanış!",
    tags: ["✓ Kişiye Özel Planlama", "✓ Yeni Nesil Soru Çözümü", "✓ Düzenli Takip"],
    buttonText: "Öğrenci Olarak İletişime Geç",
    note: "Ücretsiz ön görüşme ve seviye analizi için mesaj atabilirsin.",
    whatsappMessage:
      "Merhaba, Lokasyon Matematik'ten özel ders almak ve program hakkında bilgi edinmek istiyorum.",
    cards: [
      {
        id: 1,
        title: "Sana Özel Çalışma Programı",
        description: "Eksik konularına ve sınav takvimine göre birebir hazırlanan yol haritası.",
        accent: "blue",
      },
      {
        id: 2,
        title: "YKS, LGS ve Okul Takviye",
        description: "Temelden ileri seviyeye tüm sınav grupları ve okul derslerine tam destek.",
        accent: "amber",
      },
      {
        id: 3,
        title: "Ankara Yüz Yüze veya Online",
        description: "İster Ankara içi birebir yüz yüze, ister Türkiye geneli etkileşimli online ders.",
        accent: "emerald",
      },
    ],
  },
  tutor: {
    badge: "Eğitmen Alımı Başladı",
    titleStart: "Lokasyon Matematik",
    titleHighlight: "Ekibine Katıl",
    description:
      "Matematik alanında uzman bir eğitmen veya derece yapmış başarılı bir üniversite öğrencisi misin? Güçlü eğitim ağımıza katılarak bilgini kazanca dönüştür.",
    tags: ["#MatematikÖğretmeni", "#DereceÖğrencileri", "#YKS", "#LGS"],
    buttonText: "Eğitmen Olarak Başvur",
    note: "Başvurular için 24 saat içinde ön görüşme dönüşü sağlanır.",
    whatsappMessage:
      "Merhaba, Lokasyon Matematik eğitmen kadrosuna katılmak için başvuruda bulunmak istiyorum.",
    cards: [
      {
        id: 1,
        title: "Esnek Çalışma Saatleri",
        description: "Kendi programını kendin belirle, ders saatlerini özgürce yönet.",
        accent: "blue",
      },
      {
        id: 2,
        title: "Hazır Öğrenci Ağı",
        description: "Öğrenci bulma derdi olmadan doğrudan ders vermeye odaklan.",
        accent: "amber",
      },
      {
        id: 3,
        title: "Online veya Yüz Yüze",
        description: "İster Ankara içi yüz yüze, ister Türkiye geneli online ders ver.",
        accent: "emerald",
      },
    ],
  },
};

export default function WithUs() {
  const [activeTab, setActiveTab] = useState("student");
  const current = CONTENT[activeTab];

  const phoneNumber = "905073195505";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    current.whatsappMessage
  )}`;

  return (
    <section className={styles.joinSection} aria-labelledby="join-section-heading">
      <div className={styles.gridOverlay} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.tabHeader}>
          <div className={styles.tabSwitcher} role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "student"}
              className={`${styles.tabButton} ${
                activeTab === "student" ? styles.activeTab : ""
              }`}
              onClick={() => setActiveTab("student")}
            >
              Ders Almak İstiyorum
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "tutor"}
              className={`${styles.tabButton} ${
                activeTab === "tutor" ? styles.activeTab : ""
              }`}
              onClick={() => setActiveTab("tutor")}
            >
              Eğitmen Olmak İstiyorum
            </button>
          </div>
        </div>

        <div className={styles.wrapper}>
          <div className={styles.leftColumn}>
            <div className={styles.badge}>
              <span className={styles.pulseDot} />
              <span>{current.badge}</span>
            </div>

            <h2 id="join-section-heading">
              {current.titleStart}{" "}
              <span className={styles.highlight}>{current.titleHighlight}</span>
            </h2>

            <p>{current.description}</p>

            <div className={styles.tags}>
              {current.tags.map((tag, index) => (
                <span key={index}>{tag}</span>
              ))}
            </div>

            <div className={styles.actionGroup}>
              <a
                href={whatsappUrl}
                className={styles.mainSectionBoxButton}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
                </svg>
                <span>{current.buttonText}</span>
              </a>
              <span className={styles.responseNote}>{current.note}</span>
            </div>
          </div>

          <div className={styles.rightColumn}>
            {current.cards.map((card, idx) => (
              <div key={card.id} className={styles.card}>
                <div className={`${styles.cardNumber} ${styles[card.accent]}`}>
                  0{idx + 1}
                </div>
                <div className={styles.cardBody}>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}