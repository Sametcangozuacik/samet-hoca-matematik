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
      { source: "/kvkk", destination: "/lighting", permanent: false },
      { source: "/iletisim", destination: "/communication", permanent: false },
      { source: "/ours/achievements", destination: "/ours?tab=achievements", permanent: false },
    ];
  },
};

export default nextConfig;
