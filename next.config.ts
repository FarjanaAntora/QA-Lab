import type { NextConfig } from "next";

/**
 * Default Next.js config compatible with Vercel zero-config deploy.
 * Hide the local "N" route indicator so it does not cover content in
 * screenshots. Error overlays and terminal logs remain available in dev.
 */
const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      {
        source: "/projects/hppy-ai",
        destination: "/projects/healthscan-test-plan",
        permanent: true,
      },
      {
        source: "/projects/hppy",
        destination: "/projects/healthscan-test-plan",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
