"use client";

import React from "react";
import styles from "./aboutus.module.scss";

const METHODOLOGY_STEPS = [
    {
        step: "01",
        title: "Ücretsiz Ön Görüşme & Seviye Analizi",
        description:
            "Öğrencimizin mevcut akademik durumunu, eksik kazanımlarını ve hedeflerini belirlemek amacıyla veli ve öğrenciyle ücretsiz bir tanışma ve seviye tespit görüşmesi gerçekleştiriyoruz."
    },
    {
        step: "02",
        title: "Kişiye Özel Haftalık Çalışma Programı",
        description:
            "Her öğrencinin öğrenme hızına ve okul/sınav takvimine göre esnek, sürdürülebilir ve hafta hafta takip edilen kişiselleştirilmiş bir ders ve ödev planı oluşturuyoruz."
    },
    {
        step: "03",
        title: "Etkileşimli Ders & Seçkin Kaynak Kullanımı",
        description:
            "Ankara içi yüz yüze veya grafik tablet ve dijital beyaz tahta destekli online derslerde; Karekök, Orijinal, Bilgi Sarmal, 345, Hız ve Fenomen gibi güncel yayınlarla konuları pekiştiriyoruz."
    },
    {
        step: "04",
        title: "Düzenli Ödev Kontrolü & Veli Bilgilendirme",
        description:
            "Ders dışında çözülemeyen sorulara hızlı destek sağlıyor; işlenen konular, çözülen test sayıları ve deneme netlerindeki gelişimi düzenli olarak velilerimizle paylaşıyoruz."
    }
];

const CORE_VALUES = [
    {
        title: "Akademik Derinlik & 8 Yıllık Saha Tecrübesi",
        description:
            "Gazi Üniversitesi Matematik ve Bilgisayar Mühendisliği çift anadal lisans formasyonu, Matematik yüksek lisans uzmanlığı ve 8 yıllık birebir özel ders ile dershane birikimini birleştiriyoruz."
    },
    {
        title: "Ezber Karşıtı, Analitik Bakış Açısı",
        description:
            "Formülleri ezberletmek yerine kavramların mantığını kavratıyor; öğrencilerin yeni nesil ve yorum gerektiren problemlere farklı açılardan yaklaşabilmelerini sağlıyoruz."
    },
    {
        title: "Yabancı Okullar & Uluslararası Müfredat Uyumu",
        description:
            "Standart MEB ve ÖSYM müfredatlarının yanı sıra Fransız liseleri ve yabancı dilde matematik eğitimi veren okulların müfredatlarına tam uyumlu birebir destek sunuyoruz."
    }
];

const TARGET_PROGRAMS = [
    { group: "Ortaokul & Lise Giriş", items: "5, 6, 7. Sınıf Takviye · LGS Hazırlık" },
    { group: "Lise & Üniversite Giriş", items: "9, 10, 11. Sınıf Yazılı Hazırlık · YKS (TYT - AYT)" },
    { group: "Akademik & Kariyer Sınavları", items: "DGS · ALES · KPSS Matematik & Geometri" },
    { group: "Özel Müfredat & Yükseköğretim", items: "Fransız Liseleri Müfredatı · Üniversite Matematik Dersleri" }
];

const RESOURCE_PARTNERS = [
    "Orijinal Yayınları",
    "Bilgi Sarmal",
    "345 Yayınları",
    "Karekök Yayınları",
    "Özdemir Yayınları",
    "Fenomen & Hız Yayınları",
    "Antrenmanlarla Matematik"
];

export default function AboutUs({ whatsappPhone = "905073195505" }) {
    const whatsappUrl = `https://wa.me/${whatsappPhone.replace(
        /\D/g,
        ""
    )}?text=${encodeURIComponent(
        "Merhaba, Lokasyon Matematik eğitim sistemi ve ücretsiz ön görüşme hakkında bilgi almak istiyorum."
    )}`;

    return (
        <article className={styles.aboutUs} aria-labelledby="about-main-title">
            {/* 1. Üst Başlık ve Kurumsal Hikaye */}
            <header className={styles.heroHeader}>
                <span className={styles.eyebrowBadge}>Lokasyon Matematik · Kurumsal Profil</span>
                <h1 id="about-main-title" className={styles.mainTitle}>
                    Matematiği Korkulan Bir Ders Olmaktan Çıkarıp, Güçlü Bir Başarı Alanına Dönüştürüyoruz
                </h1>
                <p className={styles.leadParagraph}>
                    Lokasyon Matematik; 8 yılı aşkın birebir özel ders ve dershane deneyimini, Matematik ve Bilgisayar Mühendisliği disiplinlerinin analitik düşünce yapısıyla birleştiren modern bir eğitim platformudur. Temel amacımız; öğrencilere ezberden uzak, sağlam bir matematik temeli kazandırarak akademik hedeflerine özgüvenle ulaşmalarını sağlamaktır.
                </p>
            </header>

            {/* 2. Eğitim Vizyonu & Çift Sütunlu Anlatım */}
            <div className={styles.storySection}>
                <div className={styles.storyContent}>
                    <h2>Eğitim Yaklaşımımız ve Hikayemiz</h2>
                    <p>
                        Matematik pek çok öğrenci için karmaşık ve zorlayıcı görünebilir; ancak doğru yöntem, sabırlı bir rehberlik ve kişiye özel bir planlamayla her öğrencinin bu dersi anlayabileceğine inanıyoruz. Öğrencilerimizin yalnızca sınavlarda yüksek netlere ulaşmasını değil, matematiğin mantığını kavrayarak kalıcı bir özgüven kazanmasını hedefliyoruz.
                    </p>
                    <p>
                        Ankara’da yüz yüze, Türkiye’nin ve yurt dışının her noktasından öğrencilerimizle ise Google Meet ve Zoom üzerinden grafik tablet destekli etkileşimli online sınıflarımızda buluşuyoruz. Derslerimizde öğrencimiz pasif bir dinleyici değil; dijital tahta üzerinde aktif çözüm üreten, soru soran ve sürecin merkezinde yer alan bir katılımcıdır.
                    </p>
                </div>

                {/* Program Kapsamı Kartı */}
                <aside className={styles.programsCard}>
                    <h3>Eğitim ve Sınav Programlarımız</h3>
                    <ul className={styles.programList}>
                        {TARGET_PROGRAMS.map((prog, index) => (
                            <li key={index} className={styles.programItem}>
                                <span className={styles.programGroup}>{prog.group}</span>
                                <span className={styles.programDetail}>{prog.items}</span>
                            </li>
                        ))}
                    </ul>
                </aside>
            </div>

            {/* 3. Temel Değerler (3 Sütun) */}
            <section className={styles.valuesSection} aria-label="Temel Değerlerimiz">
                <h2 className={styles.sectionHeading}>Bizi Farklı Kılan Özellikler</h2>
                <div className={styles.valuesGrid}>
                    {CORE_VALUES.map((val, idx) => (
                        <div key={idx} className={styles.valueCard}>
                            <h3>{val.title}</h3>
                            <p>{val.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4. 4 Adımlı Çalışma Metodolojisi */}
            <section className={styles.methodologySection} aria-label="Çalışma Sistemimiz">
                <div className={styles.methodologyHeader}>
                    <h2 className={styles.sectionHeading}>4 Adımda Çalışma Sistemimiz</h2>
                    <p>
                        İlk tanışma dersinden sınav gününe kadar tüm süreci planlı ve ölçülebilir adımlarla yönetiyoruz.
                    </p>
                </div>
                <div className={styles.stepsGrid}>
                    {METHODOLOGY_STEPS.map((item) => (
                        <div key={item.step} className={styles.stepCard}>
                            <span className={styles.stepBadge}>{item.step}</span>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 5. Kullanılan Kaynaklar Şeridi */}
            <section className={styles.resourcesSection} aria-label="Eğitim Kaynaklarımız">
                <h3>Derslerde Takip Ettiğimiz Başlıca Kaynaklar</h3>
                <p>
                    Öğrencinin seviyesine (temel, orta, ileri) uygun olarak Türkiye’nin en seçkin soru bankaları ve deneme setleriyle çalışıyoruz:
                </p>
                <div className={styles.resourceChips}>
                    {RESOURCE_PARTNERS.map((pub, index) => (
                        <span key={index} className={styles.resourceChip}>
                            {pub}
                        </span>
                    ))}
                </div>
            </section>

            {/* 6. Alt Dönüşüm (CTA) Alanı */}
            <footer className={styles.ctaBanner}>
                <div className={styles.ctaText}>
                    <h3>Öğrencimize Özel Yol Haritasını Birlikte Oluşturalım</h3>
                    <p>
                        Ücretsiz ön görüşme ve seviye tespiti için hemen iletişime geçin; hedeflerinize en uygun çalışma programını planlayalım.
                    </p>
                </div>
                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.ctaButton}
                >
                    WhatsApp&apos;tan Ön Görüşme Planla
                </a>
            </footer>
        </article>
    );
}