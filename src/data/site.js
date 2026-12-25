export const SITE_URL = "https://lokasyonmatematik.com";
export const SITE_NAME = "Lokasyon Matematik";

const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Lokasyon Matematik – Ankara'da birebir matematik özel ders",
};

// Her sayfanın arama sonucu ve paylaşım bilgilerini tek yerden üretir
export function pageMetadata({ title, description, path }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "tr_TR",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

// Google'a sayfanın site içindeki yerini bildirir
export function breadcrumbSchema(...items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: SITE_NAME, path: "" }, ...items].map(
      ({ name, path }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
        item: `${SITE_URL}${path}`,
      })
    ),
  };
}
