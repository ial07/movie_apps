import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    reactStrictMode: true,
  experimental: {
    optimizeCss: true,
  },
   images: {
   remotePatterns: [
      {
        protocol: 'https',
        hostname: 'image.tmdb.org',
        port: '',
        pathname: '/t/p/**',
      },
    ],
  }
};

export default nextConfig;
