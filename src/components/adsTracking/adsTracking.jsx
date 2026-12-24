"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import styles from "./adsTracking.module.scss";

// Google etiketi kimliği (G-... veya AW-...). Tanımlı değilse hiçbir şey yüklenmez.
const TAG_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID;
const STORAGE_KEY = "lokasyonCookieConsent";

export function trackLead(method) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", { method });
  }
}

function Tracking() {
  const [consent, setConsent] = useState("loading");

  useEffect(() => {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {
      // Depolama kapalıysa tercih her ziyarette sorulur
    }
    setConsent(saved || "unknown");
  }, []);

  // WhatsApp ve telefon tıklamalarını dönüşüm olarak bildir
  useEffect(() => {
    if (consent !== "granted") return;
    const handleClick = (event) => {
      const href = event.target.closest?.("a")?.href || "";
      if (href.startsWith("https://wa.me/")) trackLead("whatsapp");
      else if (href.startsWith("tel:")) trackLead("telefon");
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [consent]);

  const choose = (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {}
    setConsent(value);
  };

  if (consent === "granted") {
    return (
      <>
        <Script id="google-tag-init">
          {`window.dataLayer = window.dataLayer || [];
window.gtag = function(){window.dataLayer.push(arguments);};
window.gtag('js', new Date());
window.gtag('config', '${TAG_ID}');`}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${TAG_ID}`} />
      </>
    );
  }

  if (consent !== "unknown") return null;

  return (
    <div className={styles.banner} role="region" aria-label="Çerez tercihi">
      <p>
        Reklam ve ziyaret ölçümü için Google çerezleri kullanmak istiyoruz.{" "}
        <Link href="/lighting">Aydınlatma Metni</Link>
      </p>
      <div className={styles.actions}>
        <button type="button" onClick={() => choose("denied")}>
          Reddet
        </button>
        <button type="button" onClick={() => choose("granted")}>
          Kabul Et
        </button>
      </div>
    </div>
  );
}

export default function AdsTracking() {
  return TAG_ID ? <Tracking /> : null;
}
