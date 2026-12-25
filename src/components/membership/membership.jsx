import React from "react";
import styles from "./membership.module.scss";

const HIGHLIGHTS = [
  "Gazi Üniversitesi Matematik",
  "8 Yılı Aşkın Ders Deneyimi",
  "Hocayla Doğrudan İletişim",
];

const STEPS = [
  {
    title: "20 Dakikalık Ücretsiz Tanışma",
    text: "Samet Hoca seviyeni, eksik konularını ve hedefini seninle ve velinle birlikte belirler.",
  },
  {
    title: "Sana Özel Haftalık Plan",
    text: (
      <>
        Okul ve sınav takvimine uyan plan hazırlanır. Saatlik ders ücreti genellikle{" "}
        <strong>1.000 TL – 2.000 TL</strong> arasındadır; seviyeye ve dersin online ya da yüz
        yüze olmasına göre değişir.
      </>
    ),
  },
  {
    title: "Birebir Ders ve Takip",
    text: "Dersler Ankara’da yüz yüze ya da grafik tabletle online yapılır. Ödevlerin kontrol edilir, gelişimin velinle paylaşılır. Takıldığın soruyu WhatsApp’tan gönderirsin.",
  },
];

export default function Membership() {
  return (
    <section className={styles.memberShipSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2>Samet Hoca ile Dersler Nasıl İşliyor?</h2>
          <p>
            <strong>Samet Hoca</strong>, Gazi Üniversitesi’nde Matematik eğitimi aldı, ardından
            matematik alanında yüksek lisans yaptı. Formül ezberletmek yerine konunun mantığını
            kavratır; amacı, yeni nesil sorulara kendi başına yaklaşabilmen.
          </p>
          <ul className={styles.highlights}>
            {HIGHLIGHTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <ol className={styles.steps}>
          {STEPS.map(({ title, text }, index) => (
            <li key={title} className={styles.step}>
              <span className={styles.stepNumber}>{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
