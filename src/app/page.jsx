"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.scss";

import MainSection from "@/components/mainsection/mainsection";
import MainTable from "@/components/maintable/maintable";
import FixedIcons from "@/components/FixedIcons/FixedIcons";
import Membership from "@/components/membership/membership";
import WithUs from "@/components/withus/withus";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [shouldRenderLoader, setShouldRenderLoader] = useState(true);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem("hasVisitedLokasyon");
    const duration = hasVisited ? 400 : 1000;

    const timer = setTimeout(() => {
      setIsLoading(false);
      sessionStorage.setItem("hasVisitedLokasyon", "true");
    }, duration);

    const removeTimer = setTimeout(() => {
      setShouldRenderLoader(false);
    }, duration + 650);

    return () => {
      clearTimeout(timer);
      clearTimeout(removeTimer);
    };
  }, []);

  return (
    <>
      {shouldRenderLoader && (
        <div
          className={`${styles.loaderWrapper} ${!isLoading ? styles.slideUp : ""}`}
          aria-hidden={!isLoading}
        >
          <div className={styles.loaderContent}>
            <div className={styles.emblem}>
              <div className={styles.arc}></div>
              <span className={styles.monogram}>LM</span>
            </div>

            <div className={styles.textGroup}>
              <span className={styles.logoText}>Lokasyon Matematik</span>
              <span className={styles.subText}>Ankara Özel Ders</span>
            </div>
          </div>
        </div>
      )}

      <div className={`${styles.main} ${!isLoading ? styles.mainVisible : ""}`}>
        <MainSection />
        <Membership />
        <MainTable />
        <WithUs />
      </div>

      {/* transform uygulanan .main içinde position: fixed çalışmadığı için dışarıda */}
      <FixedIcons />
    </>
  );
}