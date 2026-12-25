import React from "react";
import Link from "next/link";
import JsonLd from "@/components/jsonLd/jsonLd";
import { SITE_NAME, SITE_URL, breadcrumbSchema, pageMetadata } from "@/data/site";
import styles from "@/components/programPage/programPage.module.scss";

const PATH = "/konu-anlatimi/ebob-ekok";
const TITLE = "EBOB – EKOK Nasıl Bulunur? Konu Anlatımı ve Örnekler";
const DESCRIPTION =
  "EBOB ve EKOK nedir, nasıl bulunur, problemde hangisi kullanılır? Çözümlü örnekler ve ücretsiz PDF testle 8. sınıf EBOB-EKOK konu anlatımı.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  inLanguage: "tr",
  image: `${SITE_URL}/og-image.png`,
  datePublished: "2026-12-25",
  mainEntityOfPage: `${SITE_URL}${PATH}`,
  author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  publisher: { "@id": `${SITE_URL}/#organization` },
};

// [24, 36, bölen, ortak mı?]
const STEPS = [
  [24, 36, 2, true],
  [12, 18, 2, true],
  [6, 9, 2, false],
  [3, 9, 3, true],
  [1, 3, 3, false],
];

export default function EbobEkok() {
  return (
    <div className={styles.page}>
      <JsonLd data={articleSchema} />
      <JsonLd
        data={breadcrumbSchema(
          { name: "Ücretsiz Testler", path: "/testler" },
          { name: "EBOB – EKOK", path: PATH }
        )}
      />

      <header className={styles.header}>
        <span className={styles.level}>8. Sınıf · LGS</span>
        <h1>EBOB – EKOK Nasıl Bulunur?</h1>
        <p>
          EBOB, sayıların ortak bölenlerinin en büyüğüdür. EKOK ise ortak katlarının en
          küçüğüdür. İkisi de aynı bölme tablosundan bulunur.
        </p>
      </header>

      <article className={styles.article}>
        <h2>EBOB nedir?</h2>
        <p>
          EBOB, “en büyük ortak bölen” demektir. 24’ün bölenleri 1, 2, 3, 4, 6, 8, 12, 24;
          36’nın bölenleri 1, 2, 3, 4, 6, 9, 12, 18, 36’dır. İkisinde de bulunan en büyük sayı
          12 olduğu için <strong>EBOB(24, 36) = 12</strong> olur.
        </p>

        <h2>EKOK nedir?</h2>
        <p>
          EKOK, “en küçük ortak kat” demektir. 24’ün katları 24, 48, 72, 96…; 36’nın katları
          36, 72, 108… şeklinde gider. İlk ortak kat 72 olduğu için{" "}
          <strong>EKOK(24, 36) = 72</strong> olur.
        </p>

        <h2>Bölme tablosuyla EBOB ve EKOK bulma</h2>
        <ol>
          <li>Sayıları yan yana yazın ve en küçük asal sayıdan başlayarak bölün.</li>
          <li>Bölünmeyen sayıyı alt satıra aynen indirin.</li>
          <li>İki sayıyı birden bölen asalları işaretleyin.</li>
          <li>İşaretlilerin çarpımı EBOB’u, bütün asalların çarpımı EKOK’u verir.</li>
        </ol>
        <table>
          <thead>
            <tr>
              <th scope="col">1. sayı</th>
              <th scope="col">2. sayı</th>
              <th scope="col">Bölen</th>
            </tr>
          </thead>
          <tbody>
            {STEPS.map(([a, b, divisor, common]) => (
              <tr key={`${a}-${b}`}>
                <td>{a}</td>
                <td>{b}</td>
                <td>{common ? <strong>{divisor} ✓</strong> : divisor}</td>
              </tr>
            ))}
            <tr>
              <td>1</td>
              <td>1</td>
              <td>–</td>
            </tr>
          </tbody>
        </table>
        <p>
          EBOB = 2 × 2 × 3 = <strong>12</strong>, EKOK = 2 × 2 × 2 × 3 × 3 ={" "}
          <strong>72</strong>.
        </p>
        <p>
          <strong>Sağlama:</strong> İki sayının çarpımı, EBOB ile EKOK’un çarpımına eşittir. 24 ×
          36 = 864 ve 12 × 72 = 864. Bu kural yalnızca iki sayı için geçerlidir.
        </p>

        <h2>Problemde EBOB mu, EKOK mu?</h2>
        <ul>
          <li>
            <strong>EBOB:</strong> Bütün, eşit parçalara ayrılıyorsa. Örneğin şişeleme, kumaş
            kesme, tarla çevresine ağaç dikme.
          </li>
          <li>
            <strong>EKOK:</strong> Parçalar birleşiyor ya da olaylar yeniden aynı ana denk
            geliyorsa. Örneğin nöbet, zil, tur atma, küp oluşturma.
          </li>
        </ul>

        <h2>Çözümlü örnekler</h2>
        <div className={styles.example}>
          <h3>Örnek 1: Ağaç dikme</h3>
          <p>
            Kenarları 48 m ve 60 m olan dikdörtgen bir bahçenin çevresine, köşelere de gelecek
            şekilde eşit aralıklarla en az kaç fidan dikilir?
          </p>
          <p>
            Fidan sayısı en az olsun diye aralık en büyük seçilir: EBOB(48, 60) = 12 m. Çevre 2 ×
            (48 + 60) = 216 m olduğundan 216 ÷ 12 = <strong>18 fidan</strong> gerekir.
          </p>
        </div>
        <div className={styles.example}>
          <h3>Örnek 2: Birlikte nöbet</h3>
          <p>
            Biri 6, diğeri 8 günde bir nöbet tutan iki kişi bugün birlikte nöbetçidir. En az kaç
            gün sonra yine birlikte nöbet tutarlar?
          </p>
          <p>
            EKOK(6, 8) = 24 olduğundan <strong>24 gün sonra</strong>.
          </p>
        </div>
        <div className={styles.example}>
          <h3>Örnek 3: Kalanlı sayma</h3>
          <p>
            Bir kutudaki bilyeler 4’er, 5’er ve 6’şar sayıldığında her seferinde 3 bilye artıyor.
            Kutuda en az kaç bilye vardır? (Bilye sayısı 3’ten fazladır.)
          </p>
          <p>
            EKOK(4, 5, 6) = 60. Her seferinde 3 arttığı için 60 + 3 = <strong>63 bilye</strong>.
          </p>
        </div>

        <h2>Sık yapılan hatalar</h2>
        <ul>
          <li>Tabloda işaretsiz asalları da EBOB’a katmak.</li>
          <li>Ağaç sorularında çevre yerine yalnızca iki kenarı toplamak.</li>
          <li>Kalanlı sorularda EKOK’u bulup kalanı eklemeyi unutmak.</li>
        </ul>

        <h2>Şimdi sıra sende</h2>
        <p>
          Konuyu pekiştirmek için{" "}
          <a href="/testler/8-sinif-ebob-ekok.pdf" download>
            8. sınıf EBOB – EKOK testini PDF olarak indirebilirsin
          </a>
          . Diğer sınıfların testleri <Link href="/testler">ücretsiz testler</Link> sayfasında.
        </p>
        <div className={styles.actions}>
          <a
            href={`https://wa.me/905073195505?text=${encodeURIComponent(
              "Merhaba, EBOB-EKOK konusunda çözemediğim bir soru var."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primary}
          >
            WhatsApp’tan Soru Sor
          </a>
          <Link href="/ortaokul" className={styles.secondary}>
            LGS Matematik Özel Ders
          </Link>
        </div>
      </article>
    </div>
  );
}
