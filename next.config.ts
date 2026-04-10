import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Reduces duplicate auth effects in dev that fight over the GoTrue storage lock
  reactStrictMode: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.product-motion.com",
        pathname: "/images/**",
      },
    ],
  },
};

export default nextConfig;
