"use client";
import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import Image from "next/image";
import Link from "next/link";
// Not: Klasör adındaki Türkçe 'ı' karakterini 'inform' olarak değiştirirseniz burayı da güncelleyin.
import whatsapp from "../../../public/ınform/wplogicon.svg";
import gmail from "../../../public/ınform/gmaillogoicon.svg";
import location from "../../../public/CommunicationPage/location.icon.svg";
import phoneicon from "../../../public/footer/phoneicon.svg";
import instagramicon from "../../../public/footer/instagramicon.svg";
import { trackLead } from "@/components/adsTracking/adsTracking";
import TrialBooking from "@/components/trialBooking/trialBooking";
import styles from "./CommunicationPage.module.scss";

export default function CommunicationPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [kvkkAccepted, setKvkkAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [copied, setCopied] = useState(false);

  function formatPhoneNumber(value) {
    // Strip the +90 / 0090 / 90 country code (paste and autofill)
    let digits = value.replace(/\D/g, "").replace(/^0*90/, "");
    if (digits.length > 0 && digits[0] !== "0") {
      digits = "0" + digits;
    }
    digits = digits.slice(0, 11);

    if (digits.length <= 4) return digits;
    if (digits.length <= 7) return `${digits.slice(0, 4)} ${digits.slice(4)}`;
    if (digits.length <= 9)
      return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
    return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(
      7,
      9
    )} ${digits.slice(9, 11)}`;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    const formattedValue =
      name === "phone" ? formatPhoneNumber(value) : value;

    setFormData((prev) => ({
      ...prev,
      [name]: formattedValue,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function validateForm() {
    const newErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 3) {
      newErrors.name = "Lütfen adınızı ve soyadınızı giriniz.";
    }
    const rawPhone = formData.phone.replace(/\D/g, "");
    if (!/^0[2-5]\d{9}$/.test(rawPhone)) {
      newErrors.phone = "Geçerli bir telefon numarası giriniz (05XX...).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Geçerli bir e-posta adresi giriniz.";
    }
    if (!formData.subject) {
      newErrors.subject = "Lütfen bir konu seçiniz.";
    }
    if (!kvkkAccepted) {
      newErrors.kvkk = "Aydınlatma Metni onayı zorunludur.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleCopyEmail(e) {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText("lokasyonmatematik@gmail.com");
    } catch {
      window.prompt("E-posta adresini kopyalayın:", "lokasyonmatematik@gmail.com");
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    setStatus({ type: "", text: "" });

    if (!validateForm()) return;

    setIsSubmitting(true);

    const serviceId = "service_ao71e3h";
    const templateId = "template_rhsafw4";
    const publicKey = "5LXQXhUKEv187iC2W";

    const templateParams = {
      name: formData.name.trim(),
      from_name: formData.name.trim(),
      email: formData.email.trim(),
      reply_to: formData.email.trim(),
      subject: formData.subject,
      phone: formData.phone,
      message: formData.message.trim() || "Not belirtilmedi.",
    };

    try {
      await emailjs.send(serviceId, templateId, templateParams, {
        publicKey: publicKey,
      });
      trackLead("form");

      setStatus({
        type: "success",
        text: "Mesajınız başarıyla alındı! En kısa sürede sizinle iletişime geçeceğiz.",
      });
      setFormData({
        name: "",
        phone: "",
        email: "",
        subject: "",
        message: "",
      });
      setKvkkAccepted(false);
      setErrors({});
    } catch (error) {
      console.error("EmailJS Hatası:", error);
      const errorDetail = error?.text || error?.message || "";
      setStatus({
        type: "error",
        text: `Mesaj gönderilemedi${
          errorDetail ? ` (${errorDetail})` : ""
        }. Dilerseniz sağdaki WhatsApp butonundan anında ulaşabilirsiniz.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const whatsappDirectUrl =
    "https://wa.me/905073195505?text=Merhaba%2C%20Lokasyon%20Matematik%20e%C4%9Fitim%20programlar%C4%B1%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.";

  return (
    <>
    <section className={styles.contactPageSection}>
      <div className={styles.headerWrapper}>
        <span className={styles.badge}>Bize Ulaşın</span>
        <h1 className={styles.contactPageH1}>
          Lokasyon Matematik ile tanışmaya hazır mısınız?
        </h1>
        <p className={styles.contactSubText}>
          Öğrencimizin seviyesine uygun birebir özel ders ve sınav hazırlık
          programlarımız hakkında detaylı bilgi almak için formu doldurabilirsiniz.
        </p>
      </div>

      <div className={styles.contactSectionPage}>
        {/* SOL KART: İLETİŞİM FORMU */}
        <div className={styles.contactCard}>
          <div className={styles.cardHeader}>
            <h2 className={styles.contactPageH2}>Hızlı İletişim Formu</h2>
            <p className={styles.cardSub}>
              Formu doldurun, aynı gün içinde sizi arayalım.
            </p>
          </div>

          {status.text && (
            <div
              className={`${styles.statusBox} ${
                status.type === "success" ? styles.success : styles.error
              }`}
              role="alert"
            >
              {status.text}
            </div>
          )}

          <form
            className={styles.contactPageForm}
            onSubmit={handleSubmit}
            noValidate
          >
            <div className={styles.fieldWrapper}>
              <label className={styles.fieldLabel} htmlFor="name">
                Adınız ve Soyadınız <span>*</span>
              </label>
              <input
                id="name"
                className={`${styles.contactPageFormInput} ${
                  errors.name ? styles.inputError : ""
                }`}
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text"
                placeholder="Örn: Ahmet Yılmaz"
                disabled={isSubmitting}
              />
              {errors.name && (
                <span className={styles.errorText}>{errors.name}</span>
              )}
            </div>

            <div className={styles.rowInputs}>
              <div className={styles.fieldWrapper}>
                <label className={styles.fieldLabel} htmlFor="phone">
                  Telefon Numaranız <span>*</span>
                </label>
                <input
                  id="phone"
                  className={`${styles.contactPageFormInput} ${
                    errors.phone ? styles.inputError : ""
                  }`}
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  type="tel"
                  placeholder="05XX XXX XX XX"
                  disabled={isSubmitting}
                />
                {errors.phone && (
                  <span className={styles.errorText}>{errors.phone}</span>
                )}
              </div>

              <div className={styles.fieldWrapper}>
                <label className={styles.fieldLabel} htmlFor="email">
                  E-posta Adresiniz <span>*</span>
                </label>
                <input
                  id="email"
                  className={`${styles.contactPageFormInput} ${
                    errors.email ? styles.inputError : ""
                  }`}
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="ornek@email.com"
                  disabled={isSubmitting}
                />
                {errors.email && (
                  <span className={styles.errorText}>{errors.email}</span>
                )}
              </div>
            </div>

            <div className={styles.fieldWrapper}>
              <label className={styles.fieldLabel} htmlFor="subject">
                Danışmak İstediğiniz Konu <span>*</span>
              </label>
              <select
                id="subject"
                className={`${styles.contactPageFormInput} ${
                  errors.subject ? styles.inputError : ""
                }`}
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                disabled={isSubmitting}
              >
                <option value="" disabled>
                  Bir program veya konu seçiniz...
                </option>
                <option value="Birebir Özel Ders">Birebir Özel Ders</option>
                <option value="LGS Matematik Hazırlık">
                  LGS Matematik Hazırlık
                </option>
                <option value="YKS (TYT - AYT) Hazırlık">
                  YKS (TYT - AYT) Hazırlık
                </option>
                <option value="Okula Takviye Programı">
                  Okula Takviye Programı
                </option>
                <option value="Ücret ve Ders Programı Bilgisi">
                  Ücret ve Ders Programı Bilgisi
                </option>
                <option value="Diğer">Diğer</option>
              </select>
              {errors.subject && (
                <span className={styles.errorText}>{errors.subject}</span>
              )}
            </div>

            <div className={styles.fieldWrapper}>
              <label className={styles.fieldLabel} htmlFor="message">
                Mesajınız <small>(Opsiyonel)</small>
              </label>
              <textarea
                id="message"
                className={`${styles.contactPageFormInput} ${styles.textarea}`}
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Öğrencinin sınıf düzeyi veya müsait olduğunuz saatleri belirtebilirsiniz..."
                rows={4}
                disabled={isSubmitting}
              />
            </div>

            <div className={styles.fieldWrapper}>
              <label className={styles.kvkkLabel}>
                <input
                  type="checkbox"
                  checked={kvkkAccepted}
                  onChange={(e) => {
                    setKvkkAccepted(e.target.checked);
                    if (errors.kvkk)
                      setErrors((prev) => ({ ...prev, kvkk: "" }));
                  }}
                  disabled={isSubmitting}
                />
                <span>
                  <Link
                    href="/lighting"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Aydınlatma Metni
                  </Link>
                  ’ni okudum, kişisel verilerimin iletişim amacıyla işlenmesini
                  kabul ediyorum.
                </span>
              </label>
              {errors.kvkk && (
                <span className={styles.errorText}>{errors.kvkk}</span>
              )}
            </div>

            <button
              className={styles.contactPageFormInputBtn}
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Gönderiliyor..." : "Mesajı Gönder"}
            </button>
          </form>
        </div>

        {/* SAĞ KART: DOĞRUDAN İLETİŞİM & SOSYAL MEDYA */}
        <div className={styles.contactCard}>
          <div className={styles.cardHeader}>
            <h2 className={styles.contactPageH2}>Doğrudan İletişim</h2>
            <p className={styles.cardSub}>
              Size en uygun kanal üzerinden bizimle hemen bağlantı kurun.
            </p>
          </div>

          {/* 1. WHATSAPP HIZLI HATTI */}
          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsappBanner}
          >
            <div className={styles.bannerIcon}>
              <Image src={whatsapp} width={26} height={26} alt="WhatsApp" />
            </div>
            <div className={styles.bannerContent}>
              <strong>WhatsApp’tan Hemen Yazın</strong>
              <span>Genellikle 15 dakika içinde dönüş sağlanır</span>
            </div>
            <span className={styles.arrowBadge}>↗</span>
          </a>

          {/* 2. TELEFON & KONUM (2'Lİ MİNİ KARTLAR) */}
          <div className={styles.miniGrid}>
            <a href="tel:+905073195505" className={styles.miniCard}>
              <div className={styles.miniTop}>
                <div className={styles.iconBox}>
                  <Image src={phoneicon} width={22} height={22} alt="Telefon" />
                </div>
                <span className={styles.miniTag}>Telefon</span>
              </div>
              <span className={styles.miniValue}>+90 507 319 5505</span>
              <span className={styles.miniSub}>Pzt - Cmt • 09:00 - 20:00</span>
            </a>

            <div className={styles.miniCard}>
              <div className={styles.miniTop}>
                <div className={styles.iconBox}>
                  <Image src={location} width={22} height={22} alt="Konum" />
                </div>
                <span className={styles.miniTag}>Konum</span>
              </div>
              <span className={styles.miniValue}>Ankara, Türkiye</span>
              <span className={styles.miniSub}>Yüz Yüze & Online Eğitim</span>
            </div>
          </div>

          {/* 3. E-POSTA KARTI */}
          <div className={styles.emailCard}>
            <a
              href="mailto:lokasyonmatematik@gmail.com"
              className={styles.emailLeft}
            >
              <div className={styles.iconBox}>
                <Image src={gmail} width={22} height={22} alt="E-posta" />
              </div>
              <div className={styles.emailTexts}>
                <span className={styles.miniTag}>E-posta Adresi</span>
                <span className={styles.emailValue}>
                  lokasyonmatematik@gmail.com
                </span>
              </div>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className={`${styles.copyBtn} ${copied ? styles.copied : ""}`}
            >
              {copied ? "Kopyalandı ✓" : "Kopyala"}
            </button>
          </div>

          {/* 4. INSTAGRAM ÖZEL VİTRİN KARTI */}
          <a
            href="https://www.instagram.com/lokasyonmatematik?igsh=MW10bmFnN25xODVtdw%3D%3D&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.instagramCard}
          >
            <div className={styles.igLeft}>
              <div className={styles.igIconRing}>
                <div className={styles.igIconInner}>
                  <Image
                    src={instagramicon}
                    width={22}
                    height={22}
                    alt="Instagram"
                  />
                </div>
              </div>
              <div className={styles.igTexts}>
                <div className={styles.igTitleRow}>
                  <strong>@lokasyonmatematik</strong>
                  <span className={styles.igPill}>Instagram</span>
                </div>
                <span>Soru çözümleri, sınav ipuçları ve duyurular</span>
              </div>
            </div>
            <span className={styles.igAction}>Takip Et ↗</span>
          </a>

          {/* 5. HARİTA */}
          <div className={styles.mapWrapper}>
            <iframe
              title="Lokasyon Matematik Ankara Konumu"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d195884.7199739243!2d32.76276475!3d39.90337655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d347d520732db1%3A0xbdc57b0c0842b8d!2sAnkara!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str"
              width="100%"
              height="150"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
    <TrialBooking />
    </>
  );
}