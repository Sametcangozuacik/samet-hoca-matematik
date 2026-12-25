"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PIN_PATH } from "@/data/logo";
import styles from "./splash.module.scss";

const subscribe = () => () => {};

// The whole timeline, including the exit, runs in CSS: the page opens even if JavaScript is late.
export default function Splash() {
  // True only when the browser loads this page itself, not when a visitor comes from another page of the site
  const isPageLoad = useSyncExternalStore(
    subscribe,
    () => false,
    () => true
  );
  const [isVisible, setIsVisible] = useState(isPageLoad);
  const splashRef = useRef(null);

  const finish = () => setIsVisible(false);

  useEffect(() => {
    const splash = splashRef.current;
    if (!splash) return;
    // Already over before the page became interactive
    if (getComputedStyle(splash).visibility === "hidden") finish();
  }, []);

  if (!isVisible) return null;

  return (
    <div
      ref={splashRef}
      className={styles.splash}
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) finish();
      }}
    >
      <div className={styles.origin}>
        <span className={styles.axisX} />
        <span className={styles.axisY} />
        <span className={styles.ring} />
        <span className={`${styles.ring} ${styles.ringLate}`} />
        <svg className={styles.pin} viewBox="22 108 79 123">
          <circle className={styles.dot} cx="61.3" cy="148.9" r="24.5" />
          <path d={PIN_PATH} />
        </svg>
      </div>

      <div className={styles.text}>
        <span className={styles.name}>Lokasyon Matematik</span>
        <span className={styles.tagline}>Ankara Özel Ders</span>
      </div>
    </div>
  );
}
