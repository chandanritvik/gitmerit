import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/leaderboard", destination: "/contributors", permanent: true },
      { source: "/ledger", destination: "/contributors", permanent: true },
    ];
  },
};

export default nextConfig;
