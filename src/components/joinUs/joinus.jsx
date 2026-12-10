import React from "react";
import styles from "./joinus.module.scss";

const BENEFITS = [
  {
    id: 1,
    title: "Esnek Çalışma Saatleri",
    description: "Kendi programını kendin belirle, ders saatlerini özgürce yönet.",
    accent: "blue",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Hazır Öğrenci Ağı",
    description: "Öğrenci bulma derdi olmadan doğrudan ders vermeye odaklan.",
    accent: "amber",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Online veya Yüz Yüze",
    description: "İster Ankara içi yüz yüze, ister Türkiye geneli online ders ver.",
    accent: "emerald",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
];

export default function JoinUs() {
  const phoneNumber = "905073195505";
  const defaultMessage = encodeURIComponent(
    "Merhaba, Lokasyon Matematik eğitmen kadrosuna katılmak için başvuruda bulunmak istiyorum."
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${defaultMessage}`;

  return (
    <section className={styles.joinUs} aria-labelledby="join-us-heading">
      <div className={styles.gridOverlay} aria-hidden="true" />
      
      <div className={styles.joinUsWrapper}>
        {/* Sol Kısım */}
        <div className={styles.joinUsLeft}>
          <div className={styles.joinUsBadge}>
            <span className={styles.pulseDot} />
            <span>Eğitmen Alımı Başladı</span>
          </div>

          <h2 id="join-us-heading">
            Lokasyon Matematik <span className={styles.highlight}>Ekibine Katıl</span>
          </h2>

          <p>
            Matematik alanında uzman veya derece yapmış başarılı bir üniversite
            öğrencisi misin? Güçlü eğitim ağımıza katılarak bilgini kazanca
            dönüştür ve daha fazla öğrencinin hayatına dokun.
          </p>

          <div className={styles.joinUsTags}>
            <span>#MatematikÖğretmeni</span>
            <span>#DereceÖğrencileri</span>
            <span>#YKS</span>
            <span>#LGS</span>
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
              <span>WhatsApp ile Hemen Başvur</span>
            </a>
            <span className={styles.responseNote}>
              Ön görüşme için 24 saat içinde dönüş sağlanır.
            </span>
          </div>
        </div>

        {/* Sağ Kısım: Avantaj Kartları */}
        <div className={styles.joinUsRight}>
          {BENEFITS.map((item) => (
            <div key={item.id} className={styles.joinUsCard}>
              <div className={`${styles.cardIcon} ${styles[item.accent]}`}>
                {item.icon}
              </div>
              <div className={styles.cardBody}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}