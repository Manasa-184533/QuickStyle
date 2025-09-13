import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
      },
      {
        protocol: "https",
        hostname: "assets-jiocdn.ajio.com",
      },
      {
        protocol: "https",
        hostname: "share.google",
      },
    ],
  },
};

export default nextConfig;
