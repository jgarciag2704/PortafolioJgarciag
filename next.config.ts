import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  experimental: {
    // Helps with HMR stability in some environments
    serverComponentsHmrCache: true,
  }
};

export default nextConfig;
