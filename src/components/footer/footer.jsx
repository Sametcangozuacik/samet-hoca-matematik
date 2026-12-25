"use client";

import React, { useEffect, useState } from "react";
import styles from "./footer.module.scss";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Görseller
import logo from "../../../public/header/sametmathsicon.svg";
import book from "../../../public/footer/bookicon.svg";
import bookopen from "../../../public/footer/bookopenicon.svg";
import bookclosed from "../../../public/footer/bookclosedicon.svg";
import university from "../../../public/footer/universtyicon.svg";
import instagram from "../../../public/ınform/instagramlogoicon.svg";
import youtube from "../../../public/ınform/youtubeicon.svg";
import whatsapp from "../../../public/ınform/wplogicon.svg";
import gmail from "../../../public/ınform/gmaillogoicon.svg";
import twitter from "../../../public/ınform/twiterlogoicon.svg";
import kpss from "../../../public/footer/kpssicon.svg";
import lamp from "../../../public/footer/lampicon.svg";
import policy from "../../../public/footer/policyicon.svg";
import question from "../../../public/footer/questionicon.svg";
import instagramicon from "../../../public/footer/instagramicon.svg";
import location from "../../../public/CommunicationPage/location.icon.svg";

const EDUCATION_LINKS = [
  { href: "/ilkokul", label: "İlkokul Matematiği", icon: book },
  { href: "/ortaokul", label: "Ortaokul & LGS", icon: bookclosed },
  { href: "/liseye-hazirlik", label: "Lise Ara Sınıflar", icon: bookopen },
  { href: "/universite-hazirlik", label: "YKS (TYT - AYT)", icon: university },
  { href: "/kpss-ales", label: "KPSS & ALES", icon: kpss },
];

const ABOUT_LINKS = [
  { href: "/ours", label: "Biz Kimiz?", icon: question },
  { href: "/testler", label: "Örnek Testler", icon: bookopen },
  { href: "/sss", label: "Sıkça Sorulan Sorular", icon: question },
  { href: "/lighting", label: "Aydınlatma Metni", icon: lamp },
  { href: "/kvkk", label: "KVKK Politikaları", icon: policy },
];

const SOCIAL_LINKS = [
  {
    href: "https://www.instagram.com/lokasyonmatematik",
    label: "Instagram",
    icon: instagram,
  },
  {
    href: "https://www.youtube.com/@lokasyonmatematik",
    label: "YouTube",
    icon: youtube,
  },
  {
    href: "https://twitter.com/lokasyonmat",
    label: "X (Twitter)",
    icon: twitter,
  },
];

const FEATURE_TAGS = [
  "Online & Yüz Yüze",
  "Birebir Takip",
  "Yeni Nesil Sorular",
];

const BUILD_YEAR = 2026;

// These pages already end with the booking form, so the footer call to action is left out
const PAGES_WITH_BOOKING = ["/", "/communication"];

export default function Footer() {
  const showCta = !PAGES_WITH_BOOKING.includes(usePathname());

  // Avoid a hydration error when the build year and the visit year differ:
  // the year is updated after the page loads.
  const [currentYear, setCurrentYear] = useState(BUILD_YEAR);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={`${styles.footerWrapper}`}>
      <div className={styles.footerContainer}>
        {/* Üst Hızlı İletişim / Çağrı Kartı */}
        {showCta && (
          <div className={styles.ctaBanner}>
            <div className={styles.ctaText}>
              <div className={styles.ctaBadgeRow}>
                <span className={styles.ctaBadge}>
                  <span className={styles.statusDot} aria-hidden="true" />
                  Ücretsiz Ön Görüşme & Seviye Analizi
                </span>
              </div>
              <h2 className={styles.ctaTitle}>
                Matematik hedeflerine birlikte ulaşalım.
              </h2>
              <p className={styles.ctaSubtitle}>
                Öğrenciye özel ders planı ve program detayları için WhatsApp üzerinden hemen bilgi
                alabilirsin.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <a
                href="https://wa.me/905073195505"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ctaPrimaryBtn}
              >
                WhatsApp ile Yaz
              </a>
              <Link href="/ours" className={styles.ctaSecondaryBtn}>
                Bizi Tanıyın
              </Link>
            </div>
          </div>
        )}

        {/* Ana Link Grid Alanı */}
        <div className={styles.footerGrid}>
          {/* Marka Kolonu */}
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logoLink} aria-label="Lokasyon Matematik Ana Sayfa">
              <div className={styles.logoBox}>
                <Image
                  className={styles.logoImage}
                  src={logo}
                  width={180}
                  height={56}
                  alt="Lokasyon Matematik Logo"
                  unoptimized
                />
              </div>
            </Link>

            <p className={styles.brandDesc}>
              Matematiğe dair her şey! Öğrenci odaklı yaklaşım ve adım adım konu takibiyle kalıcı
              başarı.
            </p>

            {/* Öne Çıkan Eğitim Etiketleri */}
            <div className={styles.featureTags}>
              {FEATURE_TAGS.map((tag) => (
                <span key={tag} className={styles.featureTag}>
                  {tag}
                </span>
              ))}
            </div>

            <div className={styles.socialLinks}>
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className={styles.socialLink}
                >
                  <Image src={item.icon} width={19} height={19} alt="" unoptimized />
                </a>
              ))}
            </div>
          </div>

          {/* Eğitim Programları */}
          <nav className={styles.linkCol} aria-labelledby="footer-edu-heading">
            <h3 id="footer-edu-heading" className={styles.colHeading}>
              Eğitim Programları
            </h3>
            <ul className={styles.linkList}>
              {EDUCATION_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.navLink}>
                    <span className={styles.iconPill}>
                      <Image src={item.icon} width={16} height={16} alt="" unoptimized />
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Kurumsal */}
          <nav className={styles.linkCol} aria-labelledby="footer-about-heading">
            <h3 id="footer-about-heading" className={styles.colHeading}>
              Kurumsal
            </h3>
            <ul className={styles.linkList}>
              {ABOUT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.navLink}>
                    <span className={styles.iconPill}>
                      <Image src={item.icon} width={16} height={16} alt="" unoptimized />
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* İletişim & Çalışma Saatleri */}
          <div className={styles.linkCol}>
            <h3 className={styles.colHeading}>İletişim</h3>
            <address className={styles.contactAddress}>
              <ul className={styles.linkList}>
                <li>
                  <a
                    href="https://wa.me/905073195505"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.navLink}
                  >
                    <span className={styles.iconPill}>
                      <Image src={whatsapp} width={16} height={16} alt="" unoptimized />
                    </span>
                    <span>+90 507 319 5505</span>
                  </a>
                </li>
                <li>
                  <a href="mailto:lokasyonmatematik@gmail.com" className={styles.navLink}>
                    <span className={styles.iconPill}>
                      <Image src={gmail} width={16} height={16} alt="" unoptimized />
                    </span>
                    <span>lokasyonmatematik@gmail.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/lokasyonmatematik"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.navLink}
                  >
                    <span className={styles.iconPill}>
                      <Image src={instagramicon} width={16} height={16} alt="" unoptimized />
                    </span>
                    <span>@lokasyonmatematik</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://maps.google.com/?q=Ankara"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.navLink}
                  >
                    <span className={styles.iconPill}>
                      <Image src={location} width={16} height={16} alt="" unoptimized />
                    </span>
                    <span>Ankara, Türkiye</span>
                  </a>
                </li>
              </ul>
            </address>

            {/* Çalışma Saatleri Kartı */}
            <div className={styles.hoursCard}>
              <span className={styles.hoursLabel}>Ders & İletişim Saatleri</span>
              <span className={styles.hoursValue}>Pzt – Cmt: 09:00 – 20:00</span>
            </div>
          </div>
        </div>

        {/* Alt Telif Şeridi + Yukarı Çık Butonu */}
        <div className={styles.footerBottom}>
          <p className={styles.copyrightText}>
            © {currentYear} Lokasyon Matematik. Tüm hakları saklıdır.
          </p>

          <div className={styles.bottomRight}>
            <div className={styles.bottomLinks}>
              <Link href="/kvkk">KVKK Politikaları</Link>
              <span aria-hidden="true">•</span>
              <Link href="/lighting">Aydınlatma Metni</Link>
            </div>

            <button
              type="button"
              onClick={handleScrollTop}
              className={styles.scrollTopBtn}
              aria-label="Sayfanın en üstüne çık"
            >
              ↑ Yukarı Çık
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}