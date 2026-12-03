import React from "react";
import styles from "./footer.module.scss";
import Image from "next/image";
import Link from "next/link";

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
    label: "Twitter",
    icon: twitter,
  },
];

const EDUCATION_LINKS = [
  { href: "/ilkokul", label: "İlkokul", icon: book },
  { href: "/ortaokul", label: "Ortaokul", icon: bookclosed },
  { href: "/liseye-hazirlik", label: "Liseye Hazırlık", icon: bookopen },
  { href: "/universite-hazirlik", label: "Üniversiteye Hazırlık", icon: university },
  { href: "/kpss-ales", label: "KPSS & ALES", icon: kpss },
];

const ABOUT_LINKS = [
  { href: "/ours", label: "Biz Kimiz?", icon: question },
  { href: "/lighting", label: "Aydınlatma Metni", icon: lamp },
  { href: "/kvkk", label: "KVKK Politikaları", icon: policy },
];

const CONTACT_LINKS = [
  {
    href: "https://wa.me/905073195505",
    label: "+90 507 319 5505",
    icon: whatsapp,
    alt: "WhatsApp",
    external: true,
  },
  {
    href: "mailto:lokasyonmatematik@gmail.com",
    label: "lokasyonmatematik@gmail.com",
    icon: gmail,
    alt: "E-posta",
    external: false,
  },
  {
    href: "https://www.instagram.com/lokasyonmatematik",
    label: "lokasyonmatematik",
    icon: instagramicon,
    alt: "Instagram",
    external: true,
  },
  {
    href: "https://maps.google.com/?q=Ankara",
    label: "Ankara, Türkiye",
    icon: location,
    alt: "Konum",
    external: true,
  },
];

export default function Footer() {
  return (
    <footer className={styles.footerWrapper}>
      {/* Üst Çağrı Alanı (CTA Banner) */}
      <div className={styles.ctaContainer}>
        <div className={styles.ctaBanner}>
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Matematikte Hedefine Bir Adım Daha Yaklaş!</h2>
            <p className={styles.ctaSubtitle}>
              Özel ders programları, kaynak önerileri ve eğitim içerikleri için bizimle iletişime geç.
            </p>
          </div>
          <a
            href="https://wa.me/905073195505"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaButton}
          >
            <Image src={whatsapp} width={20} height={20} alt="" unoptimized />
            <span>Hemen Bilgi Al</span>
          </a>
        </div>
      </div>

      {/* Ana Footer İçeriği */}
      <div className={styles.footer}>
        {/* Marka Kartı */}
        <div className={styles.brandCard}>
          <Link href="/" aria-label="Lokasyon Matematik Ana Sayfa" className={styles.logoLink}>
            <Image
              className={styles.colImage}
              src={logo}
              width={240}
              height={160}
              alt="Lokasyon Matematik Logo"
              unoptimized
            />
          </Link>
          <p className={styles.colText}>
            Matematiğe dair her şey! Öğrenci odaklı yaklaşım ve modern kaynaklarla başarıya giden en doğru lokasyon.
          </p>
          <div className={styles.socialGroup}>
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className={styles.socialBtn}
              >
                <Image src={item.icon} width={20} height={20} alt="" unoptimized />
              </a>
            ))}
          </div>
        </div>

        {/* Eğitim */}
        <div className={styles.footerBox}>
          <h3 className={styles.footerHeading}>Eğitim</h3>
          <ul className={styles.footerBoxList}>
            {EDUCATION_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.footerLink}>
                  <span className={styles.iconBadge}>
                    <Image src={item.icon} width={18} height={18} alt="" unoptimized />
                  </span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Hakkında */}
        <div className={styles.footerBox}>
          <h3 className={styles.footerHeading}>Hakkında</h3>
          <ul className={styles.footerBoxList}>
            {ABOUT_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.footerLink}>
                  <span className={styles.iconBadge}>
                    <Image src={item.icon} width={18} height={18} alt="" unoptimized />
                  </span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* İletişim */}
        <div className={styles.footerBox}>
          <h3 className={styles.footerHeading}>İletişim</h3>
          <ul className={styles.footerBoxList}>
            {CONTACT_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className={styles.footerLink}
                >
                  <span className={styles.iconBadge}>
                    <Image src={item.icon} width={18} height={18} alt={item.alt} unoptimized />
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Alt Copyright */}
      <div className={styles.footerBottom}>
        <div className={styles.footerBottomBox}>
          <p className={styles.footerBottomText}>
            © {new Date().getFullYear()} <strong>Lokasyon Matematik</strong>. Tüm Hakları Saklıdır.
          </p>
          <span className={styles.footerLocation}>Ankara, Türkiye</span>
        </div>
      </div>
    </footer>
  );
}