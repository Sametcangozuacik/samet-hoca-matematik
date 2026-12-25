"use client";

import React, { useState, useMemo } from "react";
import styles from "./Ourachievements.module.scss";

const STATS_DATA = [
    { value: "8+ Yıl", label: "Aktif Eğitim Tecrübesi" },
    { value: "+13,5 Net", label: "Ortalama Sınav Artışı" },
    { value: "%92", label: "Hedef Bölüm Yerleşimi" },
    { value: "2019–2026", label: "Kesintisiz Başarı Arşivi" }
];

const EXAM_CATEGORIES = [
    { id: "all", label: "Tümü" },
    { id: "yks", label: "YKS (TYT-AYT)" },
    { id: "lgs", label: "LGS" },
    { id: "kpss-dgs-ales", label: "DGS / ALES / KPSS" },
    { id: "school-olympiad", label: "Okul & Olimpiyat" }
];

const TRANSFORMATION_STORIES = [
    {
        id: "story-1",
        exam: "YKS (TYT-AYT)",
        student: "İrem K. — 12. Sınıf Sayısal",
        before: "13,5 TYT Neti",
        after: "28,5 TYT Neti",
        duration: "6 Ay · Haftada 4 Saat",
        strategy: "Temel işlem hızı çalışması, haftalık 2 deneme analizi ve yeni nesil problem çalışması ile Türkiye 18.400.'sü olarak mühendislik hedefine ulaşıldı."
    },
    {
        id: "story-2",
        exam: "LGS Matematik",
        student: "Mert A. — 8. Sınıf",
        before: "10 Doğru / 5 Yanlış",
        after: "18 Doğru / 1 Yanlış",
        duration: "5 Ay · Haftada 3 Saat",
        strategy: "Mantık-muhakeme sorularında okuduğunu anlama teknikleri ve konu eksiklerini kapatan kişiselleştirilmiş soru bankası takibi."
    },
    {
        id: "story-3",
        exam: "Okul Takviye",
        student: "Ceren B. — 9. Sınıf",
        before: "52 Dönem Notu",
        after: "89 Dönem Notu",
        duration: "1 Dönem · Haftada 2 Saat",
        strategy: "Yazılı öncesi konu özetleri, düzenli ödev kontrolü ve eksik kazanımların birebir telafisi."
    }
];

const ACHIEVEMENTS_DATA = [
    {
        year: "2026",
        description:
            "Güncellenen sınav müfredatına tam uyumlu dijital içerikler ve birebir takip sistemimizle 2026 yılında da öğrencilerimizin yanındayız:",
        students: [
            { name: "Aslıhan G.", category: "yks", detail: "TYT'de 36,5, AYT'de 35,25 matematik neti yaparak YKS sayısalda Türkiye 6.400.'sü oldu." },
            { name: "Kerem B.", category: "yks", detail: "AYT Matematik netini 16'dan 30,5'e çıkararak YKS sayısalda 17.800.'lük ile bilgisayar mühendisliğine yerleşti." },
            { name: "Zeynep N.", category: "yks", detail: "YKS Eşit Ağırlık alanında 27 AYT matematik neti yaparak Türkiye 15.900.'sü oldu ve iktisat bölümünü kazandı." },
            { name: "Efe K.", category: "yks", detail: "TYT'de 31, AYT'de 29,5 matematik neti ile sayısal sıralamada 21.450.'liğe yükselerek makine mühendisliğine yerleşti." },
            { name: "Kuzey Y.", category: "lgs", detail: "LGS matematik testinde 19 doğru yaparak %0,85'lik yüzdelik dilimle hedeflediği liseye yerleşti." },
            { name: "Defne K.", category: "school-olympiad", detail: "Kanguru Matematik Türkiye finaline kalarak başarı sertifikası kazandı." }
        ]
    },
    {
        year: "2025",
        description:
            "Birebir ders ve kişiye özel kaynak planlamasıyla hem merkezi sınavlarda hem okul başarısında istikrarlı sonuçlar aldık:",
        students: [
            { name: "Melis E.", category: "yks", detail: "YKS sayısal alanda Türkiye 4.850.'si olarak tercih ettiği tıp fakültesine yerleşti." },
            { name: "Berkay T.", category: "yks", detail: "AYT Geometri ve Matematik toplamında 32,5 net yaparak Türkiye 15.200.'sü oldu." },
            { name: "Selinay Ö.", category: "yks", detail: "Mezun senesinde TYT Matematik netini 14'ten 27,5'e yükselterek Eşit Ağırlıkta 18.600.'lük elde etti." },
            { name: "Emir K.", category: "yks", detail: "TYT'de 30,5, AYT'de 28,75 matematik neti ile YKS sayısalda 23.300.'sü olarak endüstri mühendisliğine yerleşti." },
            { name: "Yusuf K.", category: "lgs", detail: "LGS'de 19 matematik neti çıkararak Ankara'nın önde gelen anadolu liselerinden birine yerleşti." },
            { name: "Tuna A.", category: "school-olympiad", detail: "IB Matematik (AA SL) sınavında 7 üzerinden 6 puan alarak yurt dışı üniversite kabulü aldı." }
        ]
    },
    {
        year: "2024",
        description:
            "Yeni nesil soru çözüm çalışmaları ve düzenli aylık gelişim raporlarıyla öğrencilerimizi hedeflerine taşıdık:",
        students: [
            { name: "Canberk Ö.", category: "yks", detail: "AYT Matematik'te 35,5 net yaparak ODTÜ mühendislik programına yerleşti." },
            { name: "İrem K.", category: "yks", detail: "TYT Matematik netini 6 ayda 13,5'ten 28,5'e yükselterek Türkiye 18.400.'sü oldu." },
            { name: "Damla Ş.", category: "yks", detail: "YKS Eşit Ağırlık sıralamasında 16.900.'lüğe girerek işletme bölümünü kazandı." },
            { name: "Alperen Y.", category: "yks", detail: "TYT Matematik'te 31,5, AYT Matematik'te 29 net yaparak Yıldız Teknik Üniversitesi'ne yerleşti." },
            { name: "Mert A.", category: "lgs", detail: "LGS matematik testinde 20 soruda 18 doğru yaparak %1,1'lik dilime girdi." },
            { name: "Ege A.", category: "school-olympiad", detail: "Fransız lisesi matematik müfredatında dönem ortalamasını 94'e yükseltti." }
        ]
    },
    {
        year: "2023",
        description:
            "Dijital tahta ve online deneme analizi altyapımızı geliştirerek başarılarımızı artırdık:",
        students: [
            { name: "Emre Ş.", category: "yks", detail: "YKS sayısal alanında Türkiye 5.420.'si olarak elektrik-elektronik mühendisliğine yerleşti." },
            { name: "Elif D.", category: "yks", detail: "TYT'de 32, AYT'de 30,5 net yaparak Türkiye sıralamasında 16.100.'lük elde etti." },
            { name: "Bora Ç.", category: "yks", detail: "AYT Matematik testinde 30 net yaparak Gazi Üniversitesi mühendislik fakültesine yerleşti." },
            { name: "Nilsu K.", category: "yks", detail: "Eşit Ağırlık alanında AYT Matematik netini 11'den 25,5'e çıkararak 19.800.'lükle psikoloji bölümünü kazandı." },
            { name: "Kerem Ö.", category: "lgs", detail: "LGS matematik testini 19 net ile tamamlayarak okul birincileri arasına girdi." },
            { name: "Burak Y.", category: "kpss-dgs-ales", detail: "DGS sayısal alanda Türkiye 340.'sı olarak bilgisayar mühendisliğine geçiş yaptı." }
        ]
    },
    {
        year: "2022",
        description:
            "Öğrencilerimize kişiselleştirilmiş haftalık çalışma ve takip desteği sunmaya başladık:",
        students: [
            { name: "Arda D.", category: "yks", detail: "TYT'de 34,5, AYT'de 35 matematik neti yaparak Türkiye 7.800.'sü oldu." },
            { name: "İlayda K.", category: "yks", detail: "AYT Matematik ve Geometri toplamında 31 net yaparak Türkiye 17.750.'si oldu ve diş hekimliği fakültesini kazandı." },
            { name: "Umut C.", category: "yks", detail: "Mezun döneminde matematik netlerini iki katına çıkararak 20.900.'lük ile endüstri mühendisliğine yerleşti." },
            { name: "Burak C.", category: "lgs", detail: "LGS'de 18 matematik neti ile il genelinde üst dilimde yer aldı." },
            { name: "Zeynep Ç.", category: "school-olympiad", detail: "Matematik alanında hazırladığı proje ile TÜBİTAK bölge sergisine davet edildi." }
        ]
    },
    {
        year: "2021",
        description:
            "Daha fazla öğrenciye ulaşarak bireysel takip ve başarı hikayelerimizi büyüttük:",
        students: [
            { name: "Mehmet A.", category: "yks", detail: "AYT Matematik testinde 36,5 net yaparak mühendislik hedefine ulaştı." },
            { name: "Leyla Ş.", category: "yks", detail: "YKS sayısal sıralamasında Türkiye 15.600.'sü olarak diş hekimliği fakültesine yerleşti." },
            { name: "Onur K.", category: "yks", detail: "TYT Matematik'te 30,5, AYT Matematik'te 28,5 net yaparak eczacılık fakültesini kazandı." },
            { name: "Cansu D.", category: "yks", detail: "Eşit Ağırlık puan türünde Türkiye 9.400.'sü olarak hukuk fakültesine yerleşti." },
            { name: "Ece D.", category: "school-olympiad", detail: "TÜBİTAK bölge finallerinde matematik projesiyle mansiyon ödülü kazandı." }
        ]
    },
    {
        year: "2020",
        description:
            "İlk online eğitim programımızı başlattık ve öğrencilerimizin uzaktan eğitim sürecindeki başarılarıyla gurur duyduk:",
        students: [
            { name: "Batuhan E.", category: "yks", detail: "Online derslerle hazırlandığı YKS'de TYT Matematik'te 32,5 net yaparak 16.400.'lük elde etti." },
            { name: "Sinem Y.", category: "yks", detail: "AYT Matematik netini 15'ten 29,5'e yükselterek 22.700.'lük ile mimarlık fakültesine yerleşti." },
            { name: "Tolga A.", category: "yks", detail: "YKS sayısal alanda Türkiye 18.400.'sü olarak elektrik-elektronik mühendisliğini kazandı." },
            { name: "Ahmet Y.", category: "lgs", detail: "LGS'de %1,2'lik yüzdelik dilime girerek hedeflediği fen lisesine yerleşti." },
            { name: "Murat D.", category: "kpss-dgs-ales", detail: "ALES sayısal bölümünde 44 net yaparak yüksek lisans başvurusunda yüksek puan aldı." }
        ]
    },
    {
        year: "2019",
        description:
            "Eğitim yolculuğumuza 2019 yılında başladık ve matematik eğitimine birebir odaklanan yeni bir yaklaşım getirdik:",
        students: [
            { name: "Kaan Ö.", category: "yks", detail: "TYT'de 30, AYT'de 29,5 matematik neti yaparak 18.900.'lük ile makine mühendisliğine yerleşti." },
            { name: "Begüm A.", category: "yks", detail: "AYT Matematik'te 26,5 net yaparak Eşit Ağırlık alanında Türkiye 19.300.'sü oldu." },
            { name: "Serkan Y.", category: "yks", detail: "Son 5 ayda yaptığı yoğun matematik çalışmasıyla netlerini 13'ten 27,5'e çıkardı." },
            { name: "Arda K.", category: "lgs", detail: "İlk LGS denemesinde matematik testini 18 net ile tamamladı." },
            { name: "Elif Y.", category: "school-olympiad", detail: "Matematik sınavlarında okul birincisi oldu." }
        ]
    }
];

const INITIAL_YEARS = 2;

export default function OurAchievements({ whatsappPhone = "905073195505" }) {
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedYear, setSelectedYear] = useState("all");

    const [showAllYears, setShowAllYears] = useState(false);

    const availableYears = useMemo(
        () => ["all", ...ACHIEVEMENTS_DATA.map((item) => item.year)],
        []
    );

    const filteredBlocks = useMemo(() => {
        return ACHIEVEMENTS_DATA.filter(
            (block) => selectedYear === "all" || block.year === selectedYear
        )
            .map((block) => ({
                ...block,
                students: block.students.filter(
                    (student) =>
                        selectedCategory === "all" || student.category === selectedCategory
                )
            }))
            .filter((block) => block.students.length > 0);
    }, [selectedCategory, selectedYear]);

    // Without a filter only the last two years show first, to keep the page short
    const isFiltering = selectedCategory !== "all" || selectedYear !== "all";
    const visibleBlocks =
        isFiltering || showAllYears ? filteredBlocks : filteredBlocks.slice(0, INITIAL_YEARS);

    const whatsappUrl = useMemo(() => {
        const cleanPhone = whatsappPhone.replace(/\D/g, "");
        const activeCatLabel =
            EXAM_CATEGORIES.find((c) => c.id === selectedCategory)?.label || "Matematik";
        const messageText =
            selectedCategory === "all"
                ? "Merhaba, başarılarınızı inceledim. Özel ders ve ücretsiz seviye analizi hakkında bilgi almak istiyorum."
                : `Merhaba, ${activeCatLabel} alanındaki başarılarınızı inceledim. Bu alanda özel ders ve ücretsiz seviye analizi hakkında bilgi almak istiyorum.`;

        return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(messageText)}`;
    }, [whatsappPhone, selectedCategory]);

    return (
        <section className={styles.achievementsSection}>
            <h1 className={styles.sectionTitle}>Başarılarımız</h1>

            <div className={styles.statsGrid}>
                {STATS_DATA.map((stat, idx) => (
                    <div key={idx} className={styles.statCard}>
                        <span className={styles.statValue}>{stat.value}</span>
                        <span className={styles.statLabel}>{stat.label}</span>
                    </div>
                ))}
            </div>

            <div className={styles.storiesSection}>
                <h2 className={styles.subSectionTitle}>Öne Çıkan Gelişim Hikayeleri</h2>
                <div className={styles.storiesGrid}>
                    {TRANSFORMATION_STORIES.map((story) => (
                        <article key={story.id} className={styles.storyCard}>
                            <div className={styles.storyTop}>
                                <span className={styles.examBadge}>{story.exam}</span>
                                <span className={styles.durationText}>{story.duration}</span>
                            </div>
                            <h3 className={styles.storyStudent}>{story.student}</h3>
                            <div className={styles.progressCompare}>
                                <div className={styles.beforeBox}>
                                    <small>Başlangıç</small>
                                    <span>{story.before}</span>
                                </div>
                                <span className={styles.arrow} aria-hidden="true">
                                    →
                                </span>
                                <div className={styles.afterBox}>
                                    <small>Sonuç</small>
                                    <strong>{story.after}</strong>
                                </div>
                            </div>
                            <p className={styles.storyStrategy}>{story.strategy}</p>
                        </article>
                    ))}
                </div>
            </div>

            <div className={styles.filterContainer}>
                <div className={styles.categoryFilters} role="tablist" aria-label="Sınav Filtresi">
                    {EXAM_CATEGORIES.map((cat) => (
                        <button
                            key={cat.id}
                            type="button"
                            role="tab"
                            aria-selected={selectedCategory === cat.id}
                            className={`${styles.filterBtn} ${
                                selectedCategory === cat.id ? styles.activeFilter : ""
                            }`}
                            onClick={() => setSelectedCategory(cat.id)}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                <div className={styles.yearFilterWrapper}>
                    <label htmlFor="year-select" className={styles.yearLabel}>
                        Yıl:
                    </label>
                    <select
                        id="year-select"
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(e.target.value)}
                        className={styles.yearSelect}
                    >
                        {availableYears.map((yr) => (
                            <option key={yr} value={yr}>
                                {yr === "all" ? "Tüm Yıllar (2019–2026)" : yr}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {filteredBlocks.length > 0 ? (
                visibleBlocks.map((block) => (
                    <div key={block.year} className={styles.yearBlock}>
                        <h2 className={styles.yearTitle}>{block.year}</h2>
                        <p className={styles.description}>{block.description}</p>
                        <ul className={styles.studentList}>
                            {block.students.map((student, index) => (
                                <li key={index} className={styles.studentItem}>
                                    <div className={styles.studentText}>
                                        <strong className={styles.studentName}>
                                            {student.name}:
                                        </strong>{" "}
                                        {student.detail}
                                    </div>
                                    <span className={styles.categoryTag}>
                                        {
                                            EXAM_CATEGORIES.find(
                                                (c) => c.id === student.category
                                            )?.label
                                        }
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))
            ) : (
                <div className={styles.emptyFilter}>
                    <p>Seçilen yıl ve sınav kategorisine ait kayıt bulunamadı.</p>
                    <button
                        type="button"
                        onClick={() => {
                            setSelectedCategory("all");
                            setSelectedYear("all");
                        }}
                    >
                        Tüm Başarıları Göster
                    </button>
                </div>
            )}

            {visibleBlocks.length < filteredBlocks.length && (
                <button
                    type="button"
                    className={styles.showMoreBtn}
                    onClick={() => setShowAllYears(true)}
                >
                    Önceki Yılları Göster ({filteredBlocks.length - visibleBlocks.length} yıl)
                </button>
            )}

            <div className={styles.ctaBanner}>
                <div className={styles.ctaContent}>
                    <h3>Sıradaki Başarı Hikayesi Sizin Olsun</h3>
                    <p>
                        Mevcut netlerinizi veya hedeflerinizi paylaşın, size özel çalışma planını ve ücretsiz seviye analizini birlikte oluşturalım.
                    </p>
                </div>
                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.ctaButton}
                >
                    WhatsApp&apos;tan Seviye Analizi İste
                </a>
            </div>
        </section>
    );
}