import type { NextConfig } from "next";

// Experimental Go routes run only on self-hosted Node/Go; Cloudflare Workers cannot run them.
const goRoutesEnabled = process.env.NEXT_ENABLE_GO_ROUTES === "1";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  ...(goRoutesEnabled ? { experimental: { goRoutes: true } } : {}),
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
