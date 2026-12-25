import { inter, jakarta, kanit, poppins } from "./fonts";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import FixedIcons from "@/components/FixedIcons/FixedIcons";
import AdsTracking from "@/components/adsTracking/adsTracking";
import { SITE_URL, pageMetadata } from "@/data/site";
import styles from "./globals.module.scss";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    title: "Ankara Matematik Özel Ders | LGS, YKS, KPSS | Lokasyon Matematik",
    description:
      "Ankara’da yüz yüze, Türkiye genelinde online birebir matematik özel ders. LGS, TYT-AYT, KPSS ve okula takviye. Ücretsiz 20 dakikalık tanışma dersi.",
    path: "./",
  }),
  keywords: [
    "matematik özel ders",
    "Ankara özel ders",
    "LGS",
    "AYT",
    "TYT",
    "KPSS",
    "birebir ders",
    "özel matematik dersi",
  ],
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "QAtb7knyIzq3uGuvSkZebkQhMNgZj7OB4pFaq3E7bgI",
  },
  icons: {
    icon: { url: "/header/sametmathsicon.svg", type: "image/svg+xml" },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={`${styles.root} ${jakarta.variable} ${kanit.variable} ${poppins.variable}`}>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Lokasyon Matematik",
              url: "https://lokasyonmatematik.com",
              logo: "https://lokasyonmatematik.com/footer/sametmathsicon.png",
              description:
                "Ankara’da birebir matematik özel dersiyle başarıya ulaşın. TYT, AYT, LGS ve KPSS için deneyimli öğretmenlerle özel ders fırsatı.",
              "@id": "https://lokasyonmatematik.com/#organization",
              founder: {
                "@type": "Person",
                name: "Samet Hoca",
                jobTitle: "Matematik özel ders eğitmeni",
                alumniOf: "Gazi Üniversitesi",
              },
              priceRange: "1.000 TL – 2.000 TL",
              telephone: "+905073195505",
              email: "lokasyonmatematik@gmail.com",
              image: "https://lokasyonmatematik.com/og-image.png",
              areaServed: [
                { "@type": "City", name: "Ankara" },
                { "@type": "Country", name: "Türkiye" },
              ],
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                ],
                opens: "09:00",
                closes: "20:00",
              },
              sameAs: [
                "https://www.instagram.com/lokasyonmatematik",
                "https://www.youtube.com/@lokasyonmatematik",
                "https://twitter.com/lokasyonmat",
              ],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Ankara",
                addressCountry: "TR",
              },
            }),
          }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <FixedIcons />
        <AdsTracking />
      </body>
    </html>
  );
}