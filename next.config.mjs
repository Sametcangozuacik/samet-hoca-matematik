const MOVED_TESTS = {
  "lgs/olasilik-50-soru": "grade-8/probability-50-questions",
  "9-sinif/dogrusal-fonksiyonlar-100-soru": "grade-9/linear-functions-100-questions",
  "9-sinif/dogrusal-fonksiyonlar-beceri-temelli-50-soru": "grade-9/linear-functions-skill-based-50-questions",
  "geometri/ozel-ucgenler-70-soru-cozumlu": "geometry/special-triangles-70-questions-solved",
  "12-sinif/logaritma-60-soru": "grade-12/logarithm-60-questions",
  "12-sinif/logaritma-100-soru": "grade-12/logarithm-100-questions",
  "12-sinif/limit-kampi-200-soru": "grade-12/limit-camp-200-questions",
  "12-sinif/limit-ve-sureklilik-250-soru": "grade-12/limit-and-continuity-250-questions",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        // TYT topics now live on the YKS page; avoid duplicate content
        source: "/preparationforuniversity/corecompetency",
        destination: "/universite-hazirlik",
        permanent: true,
      },
      // Old tests that were removed
      {
        source:
          "/testler/:old(5-sinif-oruntuler|6-sinif-bolme-bolunebilme|8-sinif-ebob-ekok|10-sinif-sayma|10-sinif-faktoriyel|tyt-hareket-problemleri).pdf",
        destination: "/testler",
        permanent: false,
      },
      // Previous addresses of the current test PDFs
      ...Object.entries(MOVED_TESTS).map(([from, to]) => ({
        source: `/testler/${from}.pdf`,
        destination: `/tests/${to}.pdf`,
        permanent: true,
      })),
      { source: "/kvkk", destination: "/lighting", permanent: false },
      { source: "/iletisim", destination: "/communication", permanent: false },
      { source: "/ours/achievements", destination: "/ours?tab=achievements", permanent: false },
    ];
  },
};

export default nextConfig;
