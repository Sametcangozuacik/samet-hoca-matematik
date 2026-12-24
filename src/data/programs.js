// Eğitim programı sayfalarının (/ilkokul, /ortaokul ...) içerikleri
export const PROGRAMS = {
  ilkokul: {
    title: "İlkokul Matematik",
    level: "1 – 4. Sınıf",
    description:
      "Matematiği sevdirerek temel işlem becerisi, mantık yürütme ve kalıcı öğrenme alışkanlığı kazandırıyoruz.",
    metaTitle: "İlkokul Matematik Özel Ders Ankara | Lokasyon Matematik",
    metaDescription:
      "Ankara’da ve online ilkokul matematik özel ders. Temel işlem becerisi, problem çözme ve okula takviye. 20 dakikalık ücretsiz tanışma dersi.",
    faq: [
      {
        question: "Dersler ne kadar sürüyor?",
        answer:
          "Bir ders 40 – 50 dakikadır. Süre, öğrencinin yaşına ve dikkat süresine göre ayarlanır.",
      },
      {
        question: "Haftada kaç saat ders önerirsiniz?",
        answer:
          "Okul derslerine takviye için genellikle haftada 2 saat yeterlidir. Net sayıyı ilk görüşmedeki seviye tespitinden sonra birlikte belirliyoruz.",
      },
    ],
  },
  ortaokul: {
    title: "Ortaokul Matematik & LGS",
    level: "5 – 8. Sınıf & LGS",
    description:
      "Okul derslerine tam destek ve LGS odaklı yeni nesil soru çözüm stratejileriyle adım adım ilerleme.",
    metaTitle: "LGS ve Ortaokul Matematik Özel Ders Ankara | Lokasyon Matematik",
    metaDescription:
      "Ankara’da ve online LGS matematik özel ders. 5, 6, 7 ve 8. sınıf okula takviye, yeni nesil soru çözümü ve deneme analizi. Ücretsiz tanışma dersi.",
    faq: [
      {
        question: "LGS için haftada kaç saat matematik dersi gerekir?",
        answer:
          "LGS hazırlığında haftada 4 – 6 saat, 5, 6 ve 7. sınıf okul takviyesinde ise 2 saat öneriyoruz. Program, seviye tespitine göre kişiye özel hazırlanır.",
      },
      {
        question: "Hangi kaynaklarla çalışıyorsunuz?",
        answer:
          "Öğrencinin seviyesine göre Karekök, Orijinal, Bilgi Sarmal, 345, Hız ve Fenomen gibi güncel yayınlardan yararlanıyoruz.",
      },
    ],
  },
  "liseye-hazirlik": {
    title: "Lise Matematik",
    level: "9 – 12. Sınıf",
    description:
      "Yazılı sınavlara hazırlık, konu eksiklerini kapatma ve sağlam bir temel oluşturma programı.",
    metaTitle: "Lise Matematik Özel Ders Ankara | Lokasyon Matematik",
    metaDescription:
      "Ankara’da ve online lise matematik özel ders. 9, 10, 11 ve 12. sınıf yazılıya hazırlık, eksik konu telafisi ve düzenli takip. Ücretsiz tanışma dersi.",
    faq: [
      {
        question: "Okul yazılılarına hazırlık yapıyor musunuz?",
        answer:
          "Evet. Yazılı öncesinde eksik konuları belirliyor, konu tekrarı ve soru çözümüyle öğrenciyi sınava hazırlıyoruz.",
      },
      {
        question: "Yabancı müfredatla eğitim veren liselere destek var mı?",
        answer:
          "Evet. Fransız liseleri ve yabancı dilde matematik eğitimi veren okulların müfredatına uygun birebir destek veriyoruz.",
      },
    ],
  },
  "universite-hazirlik": {
    title: "YKS Matematik",
    level: "TYT – AYT",
    description:
      "Süre yönetimi, deneme analizi ve hedef odaklı birebir ders ile sınav netlerini zirveye taşıyoruz.",
    metaTitle: "TYT AYT Matematik Özel Ders Ankara | Lokasyon Matematik",
    metaDescription:
      "Ankara’da ve online TYT-AYT matematik özel ders. Kişiye özel YKS programı, geometri, deneme analizi ve soru çözüm teknikleri. Ücretsiz tanışma dersi.",
    faq: [
      {
        question: "YKS için haftada kaç saat matematik dersi almalıyım?",
        answer:
          "YKS hazırlığında genellikle haftada 4 – 6 saat öneriyoruz. Süreyi mevcut netlerinize ve hedefinize göre belirliyoruz.",
      },
      {
        question: "Ders dışında soru sorabilir miyim?",
        answer:
          "Evet. Çözemediğiniz soruları WhatsApp üzerinden eğitmeninize gönderip destek alabilirsiniz.",
      },
    ],
  },
  "kpss-ales": {
    title: "KPSS & ALES Matematik",
    level: "Lisans / Ön Lisans",
    description:
      "Sınav formatına uygun pratik çözüm teknikleri, hız kazandıran yöntemler ve çıkmış soru analizleri.",
    metaTitle: "KPSS, ALES ve DGS Matematik Özel Ders Ankara | Lokasyon Matematik",
    metaDescription:
      "Ankara’da ve online KPSS, ALES ve DGS matematik özel ders. Temelden başlayan program, pratik çözüm teknikleri ve çıkmış soru analizi.",
    faq: [
      {
        question: "DGS için de ders veriyor musunuz?",
        answer:
          "Evet. KPSS ve ALES’in yanında DGS matematik ve geometri hazırlığı da yapıyoruz.",
      },
      {
        question: "Çalışıyorum, dersleri sonradan izleyebilir miyim?",
        answer:
          "Talep ederseniz online dersler kaydedilebilir, konu tekrarı yaparken yeniden izleyebilirsiniz.",
      },
    ],
  },
};

// Bütün program sayfalarında gösterilen ortak sorular
export const COMMON_FAQ = [
  {
    question: "Dersler Ankara’da yüz yüze mi, online mı?",
    answer:
      "İkisi de mümkün. Ankara’da yüz yüze, Türkiye’nin her yerinden ise Google Meet ve Zoom üzerinden grafik tablet destekli online ders yapıyoruz.",
  },
  {
    question: "Ücretsiz deneme dersi var mı?",
    answer:
      "Evet. İlk tanışma ve seviye belirleme dersi 20 dakikadır ve ücretsizdir.",
  },
  {
    question: "Ders ücretleri nasıl belirleniyor?",
    answer:
      "Ücret; ders sayısına, dersin online veya yüz yüze olmasına ve seviyeye göre değişir. Tek derslerin yanında 8, 16 ve 32 derslik paketler vardır.",
  },
];

// Sınıf konuları 2026-2027 eğitim yılı programına göredir
export const GRADE_5_TOPICS = [
  "Doğal Sayılar ve Dört İşlem",
  "Kesirler",
  "Ondalık Gösterim ve Yüzdeler",
  "Eşitlik ve İşlem Önceliği",
  "Sayı Örüntüleri",
  "Temel Geometrik Çizimler ve Açılar",
  "Çokgenler ve Üçgenler",
  "Çevre ve Alan",
  "Veri Toplama ve Grafikler",
  "Olasılığa Giriş",
];

export const GRADE_6_TOPICS = [
  "Çarpanlar ve Katlar",
  "Bölünebilme Kuralları",
  "Asal Sayılar",
  "Kesirlerle İşlemler",
  "Ondalık Gösterimler",
  "Cebirsel İfadeler ve Örüntüler",
  "Paralel Doğrularda Açılar",
  "Üçgenler ve Dörtgenler",
  "Alan ve Uzunluk Ölçme",
  "Çember",
  "Veri Analizi",
  "Deneysel Olasılık",
];

export const GRADE_7_TOPICS = [
  "Tam Sayılar ve Rasyonel Sayılar",
  "Rasyonel Sayılarla İşlemler",
  "Oran ve Orantı",
  "Cebirsel İfadeler",
  "Birinci Dereceden Denklemler",
  "Eşitsizlikler",
  "Yansıma Dönüşümü",
  "Üçgenin Yardımcı Elemanları",
  "Dikdörtgenler Prizması: Yüzey Alanı ve Hacim",
  "Daire, Yamuk ve Eşkenar Dörtgende Alan",
  "Veri Analizi",
  "Olasılık",
];

export const GRADE_10_TOPICS = [
  "Dik Üçgende Trigonometrik Oranlar",
  "Sinüs ve Kosinüs Teoremleri",
  "Üçgenin Yardımcı Elemanları ve Alanı",
  "Asal Çarpanlar ve Bölünebilme",
  "EBOB – EKOK",
  "Karesel, Karekök ve Rasyonel Fonksiyonlar",
  "Fonksiyon Dönüşümleri ve Ters Fonksiyon",
  "Sayma, Sıralama ve Seçme",
  "Algoritma ve Akış Şemaları",
  "Doğrunun Analitik İncelenmesi",
  "İki Kategorik Değişkenli Veri Analizi",
];

export const GRADE_11_TOPICS = [
  "Dörtgenler ve Özel Dörtgenler",
  "Çokgenler",
  "Yönlü Açı ve Birim Çember",
  "Trigonometrik Fonksiyonlar",
  "Üstel Fonksiyonlar",
  "Logaritmik Fonksiyonlar",
  "Üstel ve Logaritmik Denklemler",
  "Bileşke Fonksiyonlar",
  "Fonksiyonlarda Dört İşlem",
  "İki Nicel Değişkenli Veri ve Korelasyon",
];

export const GRADE_12_TOPICS = [
  "Üstel ve Logaritmik Fonksiyonlar",
  "Diziler",
  "Toplam – Fark ve İki Kat Açı Formülleri",
  "Trigonometrik Denklemler",
  "Analitik Düzlemde Dönüşümler",
  "Limit ve Süreklilik",
  "Türev ve Uygulamaları",
  "İntegral ve Uygulamaları",
  "Çemberin Analitik İncelenmesi",
];

export const LGS_TOPICS = [
  "Çarpanlar ve Katlar",
  "Üslü İfadeler",
  "Kareköklü İfadeler",
  "Veri Analizi",
  "Basit Olayların Olma Olasılığı",
  "Cebirsel İfadeler ve Özdeşlikler",
  "Doğrusal Denklemler",
  "Eşitsizlikler",
  "Üçgenler",
  "Eşlik ve Benzerlik",
  "Dönüşüm Geometrisi",
  "Geometrik Cisimler",
];

export const AYT_TOPICS = [
  "Fonksiyonlar",
  "Polinomlar",
  "2. Dereceden Denklemler",
  "Parabol",
  "Eşitsizlikler",
  "Permütasyon, Kombinasyon ve Olasılık",
  "Trigonometri",
  "Logaritma",
  "Diziler",
  "Limit ve Süreklilik",
  "Türev",
  "İntegral",
];

export const UNIVERSITY_TOPICS = [
  "Calculus I-II",
  "Lineer Cebir",
  "Diferansiyel Denklemler",
  "Vize ve Final Hazırlığı",
];
