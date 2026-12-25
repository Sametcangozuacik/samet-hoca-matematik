"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./splash.module.scss";

// The pin of the site logo; its tip is at (61.3, 231)
const PIN_PATH =
  "M 62.42 108.75 C 62.07 108.74 61.7 108.74 61.34 108.74 C 60.98 108.74 60.61 108.74 60.25 108.75 C 31.59 109.48 13.88 140.45 27.2 165.84 L 37.45 185.38 L 61.34 230.91 L 69.74 214.89 C 66.31 208.51 62.86 202.12 59.42 195.74 C 54.17 185.99 48.91 176.24 43.66 166.5 C 40.99 161.55 38.45 156.5 37.75 150.84 C 36.07 137.18 47.71 125.02 61.25 124.97 C 74.51 124.92 85.28 135.65 85.28 148.9 C 85.28 162.12 74.56 172.84 61.34 172.84 C 60.9 172.84 60.47 172.83 60.04 172.81 L 75.97 203.03 L 85.23 185.38 L 95.47 165.84 C 108.8 140.45 91.09 109.48 62.42 108.75";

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
