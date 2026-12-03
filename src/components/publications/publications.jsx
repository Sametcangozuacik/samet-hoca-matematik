import React from "react";
import Image from "next/image";
import styles from "./publications.module.scss";

const PUBLICATIONS = [
  { src: "/publications/karekoklogo.png", alt: "Karekök Yayınları" },
  { src: "/publications/ozdemirlogo.png", alt: "Özdemir Yayınları" },
  { src: "/publications/fenomenlogo.png", alt: "Fenomen Yayınları" },
  { src: "/publications/bilgisarmallogo.png", alt: "Bilgi Sarmal Yayınları" },
  { src: "/publications/orijinallogo.png", alt: "Orijinal Yayınları" },
  { src: "/publications/345logo.svg", alt: "345 Yayınları" },
  { src: "/publications/antrenmanlogo.png", alt: "Antrenman Yayınları" },
  { src: "/publications/hizlogo.svg", alt: "Hız Yayınları" },
];

export default function Publications() {
  return (
    <section className={styles.publicationsContainer}>
      <h2 className={styles.title}>Kullandığımız Yayınlar</h2>
      <div className={styles.publicationsBox}>
        {PUBLICATIONS.map(({ src, alt }) => (
          <div key={alt} className={styles.logoCard}>
            <Image
              src={src}
              width={140}
              height={45}
              alt={alt}
              className={styles.publicationsBoxLogo}
            />
          </div>
        ))}
      </div>
    </section>
  );
}