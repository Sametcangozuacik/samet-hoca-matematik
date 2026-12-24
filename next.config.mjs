/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/kvkk", destination: "/lighting", permanent: false },
      { source: "/iletisim", destination: "/communication", permanent: false },
      { source: "/ours/achievements", destination: "/ours?tab=achievements", permanent: false },
    ];
  },
};

export default nextConfig;
