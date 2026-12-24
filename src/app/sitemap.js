import { PROGRAMS } from "@/data/programs";

const BASE_URL = "https://lokasyonmatematik.com";

export default function sitemap() {
  const paths = [
    "",
    "/ours",
    "/testler",
    "/sss",
    "/communication",
    ...Object.keys(PROGRAMS).map((slug) => `/${slug}`),
    "/preparationforuniversity/corecompetency",
    "/lighting",
  ];
  return paths.map((path) => ({ url: `${BASE_URL}${path}` }));
}
