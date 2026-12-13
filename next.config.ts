import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // standalone output so the shared eg-apps/frontend Dockerfile can lift .next/standalone
  output: 'standalone',
};

export default nextConfig;
