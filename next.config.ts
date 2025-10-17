import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // App directory is enabled by default in Next.js 13+
  eslint: {
    // Allow production builds to successfully complete even if ESLint errors are present
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Allow production builds to successfully complete even if type errors are present
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
