import { ARTICLES } from "@/data/articles";
import { PROGRAMS } from "@/data/programs";
import { SITE_URL } from "@/data/site";

// Update this date when page content really changes
const LAST_MODIFIED = "2026-12-25";

export default function sitemap() {
  const paths = [
    "",
    ...Object.keys(PROGRAMS).map((slug) => `/${slug}`),
    "/testler",
    ...ARTICLES.map(({ path }) => path),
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
