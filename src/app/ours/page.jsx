"use client";

import React, { useState, useEffect, useCallback } from "react";
import AboutUs from "@/components/aboutus/aboutus";
import OurAchievements from "../ours/Ourachievements/Ourachievements";
import FrequentlyAsked from "../ours/frequentlyAsked/frequentlyasked";
import styles from "./ourspage.module.scss";

const TABS = [
    { id: "about", label: "Hakkımızda" },
    { id: "faq", label: "Sıkça Sorulan Sorular" },
    { id: "achievements", label: "Başarılarımız" }
];

export default function Ours() {
    const [activeComponent, setActiveComponent] = useState("about");

    // Sayfa ilk yüklendiğinde URL'deki hash veya query parametresini kontrol et
    // Örn: /ours#faq veya /ours?tab=achievements
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const tabParam = params.get("tab");
        const hashParam = window.location.hash.replace("#", "");

        const validIds = TABS.map((t) => t.id);

        if (tabParam && validIds.includes(tabParam)) {
            setActiveComponent(tabParam);
        } else if (hashParam && validIds.includes(hashParam)) {
            setActiveComponent(hashParam);
        } else if (hashParam) {
            // Eğer doğrudan SSS içindeki bir sorunun hash'i ile gelindiyse (örn: #ucretsiz-deneme)
            // otomatik olarak SSS sekmesini aç
            setActiveComponent("faq");
        }
    }, []);

    // Sekme değiştiğinde state'i ve URL'yi güncelle (sayfa kaymasını tetiklemeden)
    const handleTabChange = useCallback((tabId) => {
        setActiveComponent(tabId);
        if (typeof window !== "undefined") {
            const newUrl = `${window.location.pathname}?tab=${tabId}`;
            window.history.replaceState(null, "", newUrl);
        }
    }, []);

    // Klavye Sağ/Sol ok tuşlarıyla sekmeler arası geçiş desteği
    const handleKeyDown = (e, currentIndex) => {
        if (e.key === "ArrowRight") {
            e.preventDefault();
            const nextIndex = (currentIndex + 1) % TABS.length;
            handleTabChange(TABS[nextIndex].id);
            document.getElementById(`tab-${TABS[nextIndex].id}`)?.focus();
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            const prevIndex = (currentIndex - 1 + TABS.length) % TABS.length;
            handleTabChange(TABS[prevIndex].id);
            document.getElementById(`tab-${TABS[prevIndex].id}`)?.focus();
        }
    };

    return (
        <main className={styles.oursPageSection}>
            <div className={styles.oursContainer}>
                <nav className={styles.oursContent} aria-label="Kurumsal Bölümler">
                    <ul className={styles.oursContentLinkBox} role="tablist">
                        {TABS.map((tab, index) => {
                            const isActive = activeComponent === tab.id;

                            return (
                                <li key={tab.id} role="presentation">
                                    <button
                                        id={`tab-${tab.id}`}
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        aria-controls={`panel-${tab.id}`}
                                        tabIndex={isActive ? 0 : -1}
                                        className={`${styles.oursContentLink} ${
                                            isActive ? styles.active : ""
                                        }`}
                                        onClick={() => handleTabChange(tab.id)}
                                        onKeyDown={(e) => handleKeyDown(e, index)}
                                    >
                                        {tab.label}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div
                    id={`panel-${activeComponent}`}
                    role="tabpanel"
                    aria-labelledby={`tab-${activeComponent}`}
                    className={styles.componentContainer}
                >
                    {activeComponent === "about" && <AboutUs />}
                    {activeComponent === "faq" && <FrequentlyAsked />}
                    {activeComponent === "achievements" && <OurAchievements />}
                </div>
            </div>
        </main>
    );
}