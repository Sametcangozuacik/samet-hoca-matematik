"use client";

import React, { useState, useMemo } from "react";
import styles from "./Ourachievements.module.scss";

const STATS_DATA = [
    { value: "8+ Yıl", label: "Aktif Eğitim Tecrübesi" },
    { value: "+14,5 Net", label: "Ortalama Sınav Artışı" },
    { value: "%94", label: "Hedef Bölüm Yerleşimi" },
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
        before: "16,0 TYT Neti",
        after: "33,5 TYT Neti",
        duration: "6 Ay · Haftada 4 Saat",
        strategy: "Temel işlem hızı çalışması, haftalık 2 deneme analizi ve yeni nesil problem kampı ile tıp fakültesi hedefine ulaşıldı."
    },
    {
        id: "story-2",
        exam: "LGS Matematik",
        student: "Mert A. — 8. Sınıf",
        before: "11 Doğru / 5 Yanlış",
        after: "19 Doğru / 1 Yanlış",
        duration: "5 Ay · Haftada 3 Saat",
        strategy: "Mantık-muhakeme sorularında okuduğunu anlama teknikleri ve konu eksiklerini kapatan kişiselleştirilmiş soru bankası takibi."
    },
    {
        id: "story-3",
        exam: "Okul Takviye",
        student: "Ceren B. — 9. Sınıf",
        before: "52 Dönem Notu",
        after: "91 Dönem Notu",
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
            { name: "Kuzey Yıldırım", category: "lgs", detail: "LGS'de %0,45'lik yüzdelik dilime girerek hedeflediği liseye yerleşti." },
            { name: "Aslıhan Güneş", category: "yks", detail: "TYT'de 38, AYT'de 37,5 matematik neti yaparak YKS sayısalda ilk 3.200'e girdi." },
            { name: "Oğuzhan Tekin", category: "kpss-dgs-ales", detail: "DGS sayısal alanda Türkiye 188.'si olarak endüstri mühendisliğine geçiş yaptı." },
            { name: "Defne Korkmaz", category: "school-olympiad", detail: "Kanguru Matematik Türkiye finalinde derece alarak sertifika kazandı." },
            { name: "Emirhan Sarı", category: "kpss-dgs-ales", detail: "KPSS lisans genel yetenek matematik bölümünde 28 net çıkardı." },
            { name: "Beren Şen", category: "school-olympiad", detail: "Lise ara sınıf matematik yazılılarında tüm dönem 95 ve üzeri not ortalaması yakaladı." }
        ]
    },
    {
        year: "2025",
        description:
            "Birebir koçluk ve kişiye özel kaynak planlamasıyla hem merkezi sınavlarda hem okul başarısında istikrarlı sonuçlar aldık:",
        students: [
            { name: "Yusuf Karahan", category: "lgs", detail: "LGS'de tüm matematik sorularını doğru yanıtlayarak Ankara'nın önde gelen fen liselerinden birine yerleşti." },
            { name: "Melis Erdem", category: "yks", detail: "YKS sayısal alanda Türkiye 1.940.'sı olarak tercih ettiği bölüme yerleşti." },
            { name: "Berkay Tunç", category: "yks", detail: "AYT Geometri ve Matematik toplamında 39 net yaparak dikkat çekici bir sıçrama yakaladı." },
            { name: "Nisa Polat", category: "kpss-dgs-ales", detail: "ALES sayısal testinde 47 net yaparak akademik kariyer hedefinde ilk adımı attı." },
            { name: "Tuna Akın", category: "school-olympiad", detail: "IB Matematik (AA HL) sınavında 7 üzerinden 6 puan alarak yurt dışı üniversite kabulü aldı." },
            { name: "Ceren Bulut", category: "school-olympiad", detail: "9. sınıf matematik dönem notunu 52'den 91'e çıkararak takdir belgesi aldı." }
        ]
    },
    {
        year: "2024",
        description:
            "Yeni nesil soru çözüm kampları ve düzenli aylık gelişim raporlarıyla öğrencilerimizi hedeflerine taşıdık:",
        students: [
            { name: "Mert Aydın", category: "lgs", detail: "LGS matematik testinde 20 soruda 19 doğru yaparak %0,6'lık dilime girdi." },
            { name: "İrem Koç", category: "yks", detail: "TYT Matematik netini 4 ayda 16'dan 33,5'e yükselterek tıp fakültesini kazandı." },
            { name: "Canberk Öztürk", category: "yks", detail: "AYT Matematik'te 37 net yaparak ODTÜ mühendislik programına yerleşti." },
            { name: "Dilara Yavuz", category: "kpss-dgs-ales", detail: "DGS sayısal puan türünde Türkiye 410.'su oldu." },
            { name: "Ege Arslan", category: "school-olympiad", detail: "Fransız lisesi matematik müfredatında dönem ortalamasını 96'ya yükseltti." },
            { name: "Sude Çetin", category: "kpss-dgs-ales", detail: "KPSS önlisans matematik testinde 26 net yaparak memuriyet ataması kazandı." }
        ]
    },
    {
        year: "2023",
        description:
            "Dijital tahta ve online deneme analizi altyapımızı geliştirerek başarılarımızı artırdık:",
        students: [
            { name: "Ayşe Kaya", category: "school-olympiad", detail: "Okul genelinde düzenlenen matematik olimpiyatlarında altın madalya kazandı." },
            { name: "Emre Şahin", category: "yks", detail: "YKS sayısal alanında Türkiye 3.552.'si oldu." },
            { name: "Mina Yıldız", category: "kpss-dgs-ales", detail: "ALES sayısal puan türünde 86 puan alarak yüksek lisans programına yerleşti." },
            { name: "Sefa Tan", category: "kpss-dgs-ales", detail: "KPSS matematik testini 27 net ile tamamladı." },
            { name: "Kerem Öz", category: "lgs", detail: "LGS matematik testinde tam net yaparak okul birincisi oldu." },
            { name: "Elif Demir", category: "yks", detail: "TYT'de 37,5 net, AYT'de 38,5 net yaparak Türkiye sıralamasında ilk 2.800'de yer aldı." },
            { name: "Burak Yılmaz", category: "kpss-dgs-ales", detail: "DGS sayısal alanda Türkiye 215.'si olarak bilgisayar mühendisliğine yerleşti." },
            { name: "Zeynep Kara", category: "school-olympiad", detail: "Ulusal matematik yarışması bölge elemelerinde dereceye girdi." }
        ]
    },
    {
        year: "2022",
        description:
            "Öğrencilerimize kişiselleştirilmiş haftalık çalışma ve mentorluk desteği sunmaya başladık:",
        students: [
            { name: "Burak Can", category: "lgs", detail: "LGS'de 19 matematik neti ile il genelinde üst sıralarda yer aldı." },
            { name: "Zeynep Çelik", category: "school-olympiad", detail: "Matematik alanında hazırladığı proje ile TÜBİTAK bölge sergisine davet edildi." },
            { name: "Elif Demirtaş", category: "school-olympiad", detail: "Uluslararası Kanguru Matematik yarışmasında %1'lik dilime girdi." },
            { name: "Baran Doğan", category: "kpss-dgs-ales", detail: "KPSS matematik testinde 29 doğru yaparak dikkat çekici bir başarı elde etti." }
        ]
    },
    {
        year: "2021",
        description:
            "Daha fazla öğrenciye ulaşarak bireysel takip ve başarı hikayelerimizi büyüttük:",
        students: [
            { name: "Mehmet Aksoy", category: "yks", detail: "AYT Matematik testinde 38,75 net yaparak mühendislik hedefine ulaştı." },
            { name: "Ece Demir", category: "school-olympiad", detail: "TÜBİTAK bölge finallerinde matematik projesiyle mansiyon ödülü kazandı." },
            { name: "Kaan Yalçın", category: "kpss-dgs-ales", detail: "KPSS Genel Yetenek matematik testinde 28 net çıkardı." },
            { name: "Leyla Şimşek", category: "yks", detail: "YKS sayısal sıralamasında ilk 4.500 içinde yer aldı." }
        ]
    },
    {
        year: "2020",
        description:
            "İlk online eğitim programımızı başlattık ve öğrencilerimizin uzaktan eğitim sürecindeki başarılarıyla gurur duyduk:",
        students: [
            { name: "Ahmet Yılmaz", category: "lgs", detail: "LGS'de %0,8'lik yüzdelik dilime girerek hedeflediği fen lisesine yerleşti." },
            { name: "Selin Kara", category: "school-olympiad", detail: "İl geneli matematik yarışmasında birinci oldu." },
            { name: "Zeynep Arslan", category: "school-olympiad", detail: "Kanguru Matematik sınavında Türkiye finaline kalarak derece elde etti." },
            { name: "Murat Demir", category: "kpss-dgs-ales", detail: "ALES sayısal bölümünde 46 net yaparak yüksek puan aldı." }
        ]
    },
    {
        year: "2019",
        description:
            "Eğitim yolculuğumuza 2019 yılında başladık ve matematik eğitimine birebir odaklanan yeni bir yaklaşım getirdik:",
        students: [
            { name: "Arda Kılıç", category: "lgs", detail: "İlk LGS denemesinde matematik testini eksiksiz tamamladı." },
            { name: "Elif Yılmaz", category: "school-olympiad", detail: "Matematik sınavlarında okul birincisi oldu." },
            { name: "Deniz Can", category: "school-olympiad", detail: "Özel okullar arası matematik yarışmasında dereceye girdi." }
        ]
    }
];

export default function OurAchievements({ whatsappPhone = "905073195505" }) {
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedYear, setSelectedYear] = useState("all");

    const availableYears = useMemo(
        () => ["all", ...ACHIEVEMENTS_DATA.map((item) => item.year)],
        []
    );

    // Kategori ve yıla göre filtrelenmiş başarı listesi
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

    // Seçili sınava göre dinamik WhatsApp mesajı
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

            {/* 1. Özet İstatistik Şeridi */}
            <div className={styles.statsGrid}>
                {STATS_DATA.map((stat, idx) => (
                    <div key={idx} className={styles.statCard}>
                        <span className={styles.statValue}>{stat.value}</span>
                        <span className={styles.statLabel}>{stat.label}</span>
                    </div>
                ))}
            </div>

            {/* 2. "Nereden Nereye?" Gelişim Hikayeleri */}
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

            {/* 3. Sınav Türü ve Yıl Filtreleme Çubuğu */}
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

            {/* 4. Yıllara Göre Öğrenci Başarı Listesi */}
            {filteredBlocks.length > 0 ? (
                filteredBlocks.map((block) => (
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

            {/* 5. Dinamik Dönüşüm (CTA) Alanı */}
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