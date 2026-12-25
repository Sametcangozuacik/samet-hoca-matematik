/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        // TYT konuları artık YKS sayfasında; yinelenen içerik olmasın
        source: "/preparationforuniversity/corecompetency",
        destination: "/universite-hazirlik",
        permanent: true,
      },
      // Kaldırılan eski testler
      {
        source:
          "/testler/:eski(5-sinif-oruntuler|6-sinif-bolme-bolunebilme|8-sinif-ebob-ekok|10-sinif-sayma|10-sinif-faktoriyel|tyt-hareket-problemleri).pdf",
        destination: "/testler",
        permanent: false,
      },
      { source: "/kvkk", destination: "/lighting", permanent: false },
      { source: "/iletisim", destination: "/communication", permanent: false },
      { source: "/ours/achievements", destination: "/ours?tab=achievements", permanent: false },
    ];
  },
};

export default nextConfig;
