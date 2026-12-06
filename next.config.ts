import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  async redirects() {
    return [
      { source: "/leaderboard", destination: "/contributors", permanent: true },
      { source: "/ledger", destination: "/contributors", permanent: true },
    ];
  },
};

export default nextConfig;
