import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/chat",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
