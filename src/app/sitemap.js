import { PROGRAMS } from "@/data/programs";
import { SITE_URL } from "@/data/site";

// Sayfa içeriği gerçekten değiştiğinde bu tarihi güncelleyin
const LAST_MODIFIED = "2026-12-25";

export default function sitemap() {
  const paths = [
    "",
    ...Object.keys(PROGRAMS).map((slug) => `/${slug}`),
    "/testler",
    "/konu-anlatimi/ebob-ekok",
    "/sss",
    "/ours",
    "/communication",
    "/lighting",
  ];
  return paths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: LAST_MODIFIED,
  }));
}
