"use client";

import React, { useState, useMemo, useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import styles from "./frequentlyasked.module.scss";

const FAQ_CATEGORIES = [
    { id: "all", label: "Tümü" },
    { id: "general", label: "Ders İşleyişi" },
    { id: "online", label: "Online Eğitim" },
    { id: "pricing", label: "Ücret & İptal" },
    { id: "quality", label: "Eğitmen & Takip" }
];

const POPULAR_TAGS = [
    "Ücretsiz Deneme",
    "Paket",
    "LGS",
    "İptal",
    "Kardeş İndirimi"
];

const FAQ_ITEMS = [
    {
        id: "ders-isleyisi",
        category: "general",
        isPopular: true,
        question: "Dersleriniz nasıl işliyor?",
        answer: "Derslerimiz online ve yüz yüze olarak gerçekleşmektedir. İlk görüşmede yapılan seviye tespitinin ardından öğrencilerimizin ihtiyaçlarına ve öğrenme hızlarına göre kişiselleştirilmiş özel ders programları hazırlanarak eksiklerini tamamlamaları hedeflenir."
    },
    {
        id: "ucretsiz-deneme",
        category: "general",
        isPopular: true,
        question: "Ücretsiz deneme dersi yapıyor musunuz?",
        answer: "Evet, eğitim metodumuzu tanımanız, online altyapımızı deneyimlemeniz ve eğitmenimizle uyumunuzu görmeniz adına ilk tanışma ve seviye belirleme dersimizi 20 dakikalık ücretsiz deneme dersi olarak gerçekleştiriyoruz.",
        hasWhatsappCta: true
    },
    {
        id: "ders-ucretleri",
        category: "pricing",
        isPopular: true,
        question: "Derslerinizin ücretleri nedir ve paket seçenekleri var mı?",
        answer: "Ders ücretleri; alınacak ders sayısına, dersin online veya yüz yüze olmasına ve seçilen eğitim seviyesine göre değişiklik göstermektedir. Tekli derslerin yanı sıra 8, 16 ve 32 derslik avantajlı aylık/dönemlik paket seçeneklerimiz mevcuttur."
    },
    {
        id: "egitmen-degisikligi",
        category: "quality",
        question: "Eğitmenle uyum sağlanmazsa öğretmen değişikliği yapabilir miyim?",
        answer: "Evet. Öğrenci ve eğitmen arasındaki iletişim başarının en temel anahtarıdır. İlk derslerde veya süreç içerisinde uyum sağlanamaması durumunda, hiçbir ek ücret ödemeden öğrencimizin profiline uygun başka bir uzman eğitmenle eşleştirme yapıyoruz."
    },
    {
        id: "okul-yazililari",
        category: "general",
        question: "Sadece sınav senesi (LGS/YKS) öğrencileri mi alıyorsunuz, ara sınıfların okul yazılıları için de programınız var mı?",
        answer: "Hayır, yalnızca sınav gruplarına değil; ilkokul, ortaokul ve lise ara sınıflarına (5, 6, 7, 9, 10 ve 11. sınıflar) yönelik okul derslerine takviye, ödev takibi ve yazılı sınavlara hazırlık programlarımız da mevcuttur."
    },
    {
        id: "ders-suresi",
        category: "general",
        question: "Derslerinizin süresi ne kadardır?",
        answer: "Standart bir ders oturumumuz 40 ile 50 dakika arasında sürmektedir. Öğrencinin dikkat süresine ve programın yoğunluğuna göre 40+40 dakikalık blok ders seçenekleri de uygulanabilmektedir."
    },
    {
        id: "kardes-arkadas-indirimi",
        category: "pricing",
        question: "Aynı aileden iki kardeş ders alırsa veya arkadaşımla birlikte grup dersi oluşturursam indirim uygulanıyor mu?",
        answer: "Evet. Aynı aileden birden fazla öğrencinin ders alması durumunda kardeş indirimi uygulanmaktadır. Ayrıca aynı seviyede olan 2-4 kişilik arkadaş grupları için kişi başı maliyeti düşüren özel mini grup tarifelerimiz bulunmaktadır."
    },
    {
        id: "online-gereksinimler",
        category: "online",
        question: "Online derslere katılmak için neye ihtiyacım var?",
        answer: "Stabil bir internet bağlantısı, bilgisayar, tablet veya akıllı telefon yeterlidir. Dijital tahta üzerinde etkileşimi artırmak ve verimli iletişim kurmak için mikrofon ve kamera kullanımı önerilmektedir."
    },
    {
        id: "ders-kaydi",
        category: "online",
        question: "Online dersler kaydediliyor mu? Sonradan tekrar izleyebilir miyim?",
        answer: "Öğrencimizin onayı ve talebi doğrultusunda online ders oturumları kayıt altına alınabilmektedir. Bu sayede öğrenci sınav öncelerinde veya konu tekrarı yaparken dersi dilediği zaman yeniden izleyebilir."
    },
    {
        id: "paket-kullanim-suresi",
        category: "pricing",
        question: "Satın aldığımız 8 veya 16 derslik paketleri ne kadar süre içinde kullanmamız gerekiyor?",
        answer: "Paketlerimizin kullanım süreleri esnektir. 8 derslik paketler için 2 ay, 16 derslik paketler için 4 ay ve 32 derslik paketler için 8 ay kullanım süresi tanınır; hastalık veya tatil gibi durumlarda paket dondurma hakkınız mevcuttur."
    },
    {
        id: "iptal-erteleme",
        category: "pricing",
        question: "Derslerinizi iptal etmek veya ertelemek mümkün mü?",
        answer: "Evet, planlanan dersten en az 24 saat önce bilgi vermeniz durumunda dersinizi ücretsiz olarak erteleyebilir veya telafi dersi planlayabilirsiniz. 24 saatten kısa süre kala yapılan haber verilmemiş iptallerde ders hakkı kullanılmış sayılır."
    },
    {
        id: "egitmen-secimi",
        category: "quality",
        question: "Eğitmenleriniz hangi kriterlere göre seçiliyor?",
        answer: "Kadromuzda yalnızca alanında uzman, pedagojik formasyona sahip, Türkiye'nin önde gelen üniversitelerinden mezun veya aktif olarak eğitim veren, referansları ve mülakat süreçleri doğrulanmış deneyimli eğitmenler yer almaktadır."
    },
    {
        id: "haftalik-ders-saati",
        category: "general",
        question: "Haftada kaç saat özel ders almalıyız?",
        answer: "Bu süre öğrencinin mevcut akademik seviyesine ve hedefine göre belirlenir. Okul derslerine takviye için genellikle haftada 2 saat (1 blok), LGS ve YKS gibi yoğun sınav hazırlık süreçlerinde ise haftada 4 ila 6 saat arası ders önerilmektedir."
    },
    {
        id: "online-etkilesim",
        category: "online",
        question: "Online sınıfta etkileşim ve soru çözümü nasıl sağlanıyor?",
        answer: "Derslerde çift yönlü kullanılabilen dijital beyaz tahtalar, grafik tabletler, etkileşimli sunumlar ve yeni nesil soru bankaları kullanılır. Öğrenci de kendi ekranından tahtaya yazı yazıp soru çözebilir."
    },
    {
        id: "odeme-secenekleri",
        category: "pricing",
        question: "Ödemeleri nasıl ve ne zaman yapabilirim?",
        answer: "Ödemelerinizi banka havalesi/EFT veya 3D Secure güvencesiyle kredi kartı üzerinden gerçekleştirebilirsiniz. Çoklu ders paketlerinde taksit imkanı sunulmaktadır."
    },
    {
        id: "gelisim-takibi",
        category: "quality",
        question: "Öğrencinin gelişimi nasıl takip ediliyor ve velilere bilgi veriliyor mu?",
        answer: "Her ders sonrasında işlenen konular ve verilen ödevler sisteme işlenir. Ayrıca her ay sonunda öğrencinin deneme sonuçları, ödev disiplini ve gelişim grafiğini içeren 'Aylık Gelişim Raporu' veli ile paylaşılır."
    },
    {
        id: "sinav-hazirlik",
        category: "general",
        question: "Sınavlara (YKS, LGS, YDS, IB vb.) yönelik özel programlarınız var mı?",
        answer: "Evet; LGS, TYT-AYT, YDS/YÖKDİL ve uluslararası sınavlara hazırlanan öğrenciler için konu anlatımı, deneme analizi ve soru çözüm tekniklerini kapsayan birebir ders programlarımız bulunmaktadır."
    },
    {
        id: "ders-materyalleri",
        category: "general",
        question: "Ders materyallerini ve kaynakları siz mi sağlıyorsunuz?",
        answer: "Evet, derslerde işlenecek tüm dijital dokümanlar, konu özetleri, yaprak testler ve ek kaynaklar eğitmenlerimiz tarafından öğrenciye ücretsiz olarak dijital ortamda iletilmektedir."
    },
    {
        id: "ders-disi-soru",
        category: "quality",
        question: "Ders dışında eğitmene çözemediğim soruları sorabilir miyim?",
        answer: "Elbette. Öğrencilerimiz ders dışındaki bireysel çalışmalarında takıldıkları soruları WhatsApp veya öğrenci iletişim kanalımız üzerinden eğitmenlerine göndererek çözüm desteği alabilirler."
    }
];

function HighlightText({ text, highlight }) {
    const query = (highlight || "").trim().toLocaleLowerCase("tr-TR");
    if (!query) {
        return <>{text}</>;
    }

    // Regex "i" bayrağı İ/i ve I/ı eşleşmesini bilmediği için Türkçe küçük harfle aranır
    const lowerText = text.toLocaleLowerCase("tr-TR");
    const parts = [];
    let cursor = 0;
    let matchIndex = lowerText.indexOf(query);
    while (matchIndex !== -1) {
        parts.push(text.slice(cursor, matchIndex));
        cursor = matchIndex + query.length;
        parts.push(text.slice(matchIndex, cursor));
        matchIndex = lowerText.indexOf(query, cursor);
    }
    parts.push(text.slice(cursor));

    return (
        <>
            {parts.map((part, i) =>
                i % 2 === 1 ? (
                    <mark key={i} className={styles.highlight}>
                        {part}
                    </mark>
                ) : (
                    <React.Fragment key={i}>{part}</React.Fragment>
                )
            )}
        </>
    );
}

const NO_IDS = [];

export default function FrequentlyAsked({
    items: allItems = FAQ_ITEMS,
    excludeIds = NO_IDS,
    headingTag: Heading = "h2",
    categories = FAQ_CATEGORIES,
    popularTags = POPULAR_TAGS,
    defaultOpenId = "ders-isleyisi",
    initialVisibleCount = 8,
    allowMultiple = false,
    enableSeoSchema = true,
    contactHref = "/communication",
    whatsappPhone = "905073195505",
    whatsappMessage = "Merhaba, ücretsiz deneme dersi hakkında bilgi almak ve randevu oluşturmak istiyorum."
}) {
    const items = useMemo(
        () => allItems.filter((item) => !excludeIds.includes(item.id)),
        [allItems, excludeIds]
    );
    const [openIds, setOpenIds] = useState(() => (defaultOpenId ? [defaultOpenId] : []));
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [showAll, setShowAll] = useState(false);
    const [copiedId, setCopiedId] = useState(null);

    const searchInputRef = useRef(null);

    const buildWhatsappUrl = useCallback(
        (customText) => {
            const cleanPhone = whatsappPhone.replace(/\D/g, "");
            const encodedText = encodeURIComponent(customText || whatsappMessage);
            return `https://wa.me/${cleanPhone}?text=${encodedText}`;
        },
        [whatsappPhone, whatsappMessage]
    );

    const defaultWhatsappUrl = useMemo(() => buildWhatsappUrl(), [buildWhatsappUrl]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            const tag = e.target.tagName.toLowerCase();
            if (e.key === "/" && tag !== "input" && tag !== "textarea") {
                e.preventDefault();
                searchInputRef.current?.focus();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    useEffect(() => {
        const hash = window.location.hash.replace("#", "");
        if (!hash) return;

        const targetIndex = items.findIndex((item) => item.id === hash);
        if (targetIndex !== -1) {
            setSelectedCategory("all");
            setSearchQuery("");
            if (targetIndex >= initialVisibleCount) {
                setShowAll(true);
            }
            setOpenIds([hash]);

            setTimeout(() => {
                const element = document.getElementById(`faq-item-${hash}`);
                element?.scrollIntoView({ behavior: "smooth", block: "center" });
            }, 150);
        }
    }, [items, initialVisibleCount]);

    const handleToggle = useCallback(
        (id) => {
            setOpenIds((prev) => {
                const isCurrentlyOpen = prev.includes(id);
                if (allowMultiple) {
                    return isCurrentlyOpen ? prev.filter((item) => item !== id) : [...prev, id];
                }
                return isCurrentlyOpen ? [] : [id];
            });
        },
        [allowMultiple]
    );

    const handleCopyLink = async (id) => {
        const url = `${window.location.origin}${window.location.pathname}#${id}`;
        try {
            await navigator.clipboard.writeText(url);
        } catch {
            window.prompt("Bağlantıyı kopyalayın:", url);
            return;
        }
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const categoryCounts = useMemo(() => {
        const counts = { all: items.length };
        for (const item of items) {
            counts[item.category] = (counts[item.category] || 0) + 1;
        }
        return counts;
    }, [items]);

    const filteredFaqs = useMemo(() => {
        const normalizedQuery = searchQuery.trim().toLocaleLowerCase("tr-TR");

        return items.filter((item) => {
            const matchesCategory =
                selectedCategory === "all" || item.category === selectedCategory;

            if (!matchesCategory) return false;
            if (!normalizedQuery) return true;

            const questionMatch = item.question
                .toLocaleLowerCase("tr-TR")
                .includes(normalizedQuery);
            const answerMatch = item.answer
                .toLocaleLowerCase("tr-TR")
                .includes(normalizedQuery);

            return questionMatch || answerMatch;
        });
    }, [items, selectedCategory, searchQuery]);

    const isFiltering = selectedCategory !== "all" || searchQuery.trim() !== "";
    const visibleFaqs = useMemo(() => {
        if (isFiltering || showAll) return filteredFaqs;
        return filteredFaqs.slice(0, initialVisibleCount);
    }, [filteredFaqs, isFiltering, showAll, initialVisibleCount]);

    const hasMoreItems = !isFiltering && !showAll && filteredFaqs.length > initialVisibleCount;

    const areAllFilteredOpen =
        visibleFaqs.length > 0 && visibleFaqs.every((item) => openIds.includes(item.id));

    const handleToggleAll = () => {
        if (areAllFilteredOpen) {
            setOpenIds([]);
        } else {
            setOpenIds(visibleFaqs.map((item) => item.id));
        }
    };

    const handleResetFilters = () => {
        setSearchQuery("");
        setSelectedCategory("all");
    };

    const faqSchema = useMemo(() => {
        if (!enableSeoSchema) return null;
        return {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                    "@type": "Answer",
                    text: item.answer
                }
            }))
        };
    }, [items, enableSeoSchema]);

    return (
        <section
            className={styles.frequentlyAsked}
            aria-labelledby="faq-main-heading"
        >
            {enableSeoSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                />
            )}

            <div className={styles.layoutWrapper}>
                <aside className={styles.infoColumn}>
                    <span className={styles.badge}>Merak Edilenler</span>
                    <Heading id="faq-main-heading" className={styles.frequentlyAskedTitle}>
                        Sıkça Sorulan Sorular
                    </Heading>
                    <p className={styles.subtitle}>
                        Eğitim sürecimiz, online ders altyapımız ve programlarımız hakkında en çok merak edilen soruları sizin için yanıtladık.
                    </p>

                    <div className={styles.helpCard}>
                        <div className={styles.helpCardHeader}>
                            <span className={styles.statusDot} aria-hidden="true" />
                            <span>Sorularınızı Yanıtlıyoruz</span>
                        </div>
                        <h3>Aradığınız cevabı bulamadınız mı?</h3>
                        <p>
                            Öğrencimizin seviyesine uygun özel ders planlaması ve ücretsiz deneme dersi için bizimle doğrudan iletişime geçebilirsiniz.
                        </p>
                        <div className={styles.helpActions}>
                            <Link href={contactHref} className={styles.primaryBtn}>
                                Bize Ulaşın
                            </Link>
                            <a
                                href={defaultWhatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.secondaryBtn}
                            >
                                Ücretsiz Deneme Dersi (WhatsApp)
                            </a>
                        </div>
                    </div>
                </aside>

                <div className={styles.rightColumn}>
                    <div className={styles.searchWrapper}>
                        <label htmlFor="faq-search-input" className={styles.srOnly}>
                            Sıkça sorulan sorularda ara
                        </label>
                        <div className={styles.searchBox}>
                            <svg
                                className={styles.searchIcon}
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                aria-hidden="true"
                            >
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input
                                ref={searchInputRef}
                                id="faq-search-input"
                                type="search"
                                placeholder="Soru veya anahtar kelime arayın (örn: ücret, deneme dersi, iptal)..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className={styles.searchInput}
                            />
                            {searchQuery ? (
                                <button
                                    type="button"
                                    className={styles.clearBtn}
                                    onClick={() => setSearchQuery("")}
                                    aria-label="Arama metnini temizle"
                                >
                                    ✕
                                </button>
                            ) : (
                                <kbd className={styles.shortcutHint} title="Aramak için / tuşuna basın">
                                    /
                                </kbd>
                            )}
                        </div>

                        <div className={styles.popularTags}>
                            <span className={styles.popularLabel}>Popüler aramalar:</span>
                            {popularTags.map((tag) => (
                                <button
                                    key={tag}
                                    type="button"
                                    className={`${styles.tagChip} ${
                                        searchQuery.toLocaleLowerCase("tr-TR") ===
                                        tag.toLocaleLowerCase("tr-TR")
                                            ? styles.activeChip
                                            : ""
                                    }`}
                                    onClick={() => {
                                        setSelectedCategory("all");
                                        setSearchQuery(
                                            searchQuery === tag ? "" : tag
                                        );
                                    }}
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.toolbar}>
                        <div
                            className={styles.categoryTabs}
                            role="tablist"
                            aria-label="Soru Kategorileri"
                        >
                            {categories.map((cat) => {
                                const isSelected = selectedCategory === cat.id;
                                return (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={isSelected}
                                        className={`${styles.tabBtn} ${
                                            isSelected ? styles.activeTab : ""
                                        }`}
                                        onClick={() => setSelectedCategory(cat.id)}
                                    >
                                        <span>{cat.label}</span>
                                        <span className={styles.tabCount}>
                                            {categoryCounts[cat.id] || 0}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {allowMultiple && visibleFaqs.length > 0 && (
                            <button
                                type="button"
                                className={styles.expandAllBtn}
                                onClick={handleToggleAll}
                            >
                                {areAllFilteredOpen ? "Tümünü Daralt" : "Tümünü Genişlet"}
                            </button>
                        )}
                    </div>

                    <div
                        className={styles.frequentlyAskedContainer}
                        aria-live="polite"
                    >
                        {visibleFaqs.length > 0 ? (
                            visibleFaqs.map((item, index) => {
                                const isOpen = openIds.includes(item.id);
                                const formattedNumber = String(index + 1).padStart(2, "0");
                                const headingId = `faq-heading-${item.id}`;
                                const panelId = `faq-panel-${item.id}`;
                                const questionWhatsappUrl = buildWhatsappUrl(
                                    `Merhaba, "${item.question}" konusu hakkında detaylı bilgi almak istiyorum.`
                                );

                                return (
                                    <article
                                        id={`faq-item-${item.id}`}
                                        key={item.id}
                                        className={`${styles.frequentlyAskedBox} ${
                                            isOpen ? styles.active : ""
                                        }`}
                                    >
                                        <h3 className={styles.headingReset}>
                                            <button
                                                id={headingId}
                                                type="button"
                                                className={styles.frequentlyAskedHeader}
                                                onClick={() => handleToggle(item.id)}
                                                aria-expanded={isOpen}
                                                aria-controls={panelId}
                                            >
                                                <span className={styles.titleGroup}>
                                                    <span className={styles.number}>
                                                        {formattedNumber}
                                                    </span>
                                                    <span className={styles.titleContent}>
                                                        <span className={styles.frequentlyAskedBoxTitle}>
                                                            <HighlightText
                                                                text={item.question}
                                                                highlight={searchQuery}
                                                            />
                                                        </span>
                                                        {item.isPopular && (
                                                            <span className={styles.popularBadge}>
                                                                En Çok Sorulan
                                                            </span>
                                                        )}
                                                    </span>
                                                </span>

                                                <span
                                                    className={styles.iconWrapper}
                                                    aria-hidden="true"
                                                >
                                                    <svg
                                                        width="18"
                                                        height="18"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2.5"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    >
                                                        <polyline points="6 9 12 15 18 9" />
                                                    </svg>
                                                </span>
                                            </button>
                                        </h3>

                                        <div
                                            id={panelId}
                                            role="region"
                                            aria-labelledby={headingId}
                                            className={styles.accordionCollapse}
                                        >
                                            <div className={styles.accordionInner}>
                                                <div className={styles.frequentlyAskedBoxDescription}>
                                                    <p className={styles.answerText}>
                                                        <HighlightText
                                                            text={item.answer}
                                                            highlight={searchQuery}
                                                        />
                                                    </p>

                                                    <div className={styles.answerFooter}>
                                                        <a
                                                            href={
                                                                item.hasWhatsappCta
                                                                    ? defaultWhatsappUrl
                                                                    : questionWhatsappUrl
                                                            }
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className={styles.whatsappInlineBtn}
                                                        >
                                                            {item.hasWhatsappCta
                                                                ? "WhatsApp üzerinden ücretsiz deneme dersi planla →"
                                                                : "Bu konuyla ilgili WhatsApp'tan sor →"}
                                                        </a>

                                                        <button
                                                            type="button"
                                                            className={styles.copyLinkBtn}
                                                            onClick={() => handleCopyLink(item.id)}
                                                            title="Bu sorunun doğrudan bağlantısını kopyala"
                                                        >
                                                            {copiedId === item.id
                                                                ? "✓ Bağlantı Kopyalandı"
                                                                : "Bağlantıyı Kopyala"}
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })
                        ) : (
                            <div className={styles.emptyState}>
                                <p>
                                    &quot;<strong>{searchQuery}</strong>&quot; aramasına uygun bir soru bulunamadı.
                                </p>
                                <button type="button" onClick={handleResetFilters}>
                                    Filtreleri Temizle ve Tümünü Göster
                                </button>
                            </div>
                        )}
                    </div>

                    {!isFiltering && filteredFaqs.length > initialVisibleCount && (
                        <div className={styles.loadMoreWrapper}>
                            <button
                                type="button"
                                className={styles.loadMoreBtn}
                                onClick={() => setShowAll((prev) => !prev)}
                            >
                                {hasMoreItems
                                    ? `Tüm Soruları Gör (${filteredFaqs.length - initialVisibleCount} soru daha)`
                                    : "Daha Az Soru Göster"}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}