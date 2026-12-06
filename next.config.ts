import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Canonical URLs have no trailing slash: /admin and /dashboard are the
  // canonical addresses; /admin/ and /dashboard/ must not become separate pages.
  trailingSlash: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "uibjewijsyztyrhrlnkq.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "8mb",
    },
  },
};

export default nextConfig;
