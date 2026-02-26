import type { NextConfig } from "next";

// proxyClientMaxBodySize is under experimental in Next.js 16.1.x
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "50mb",
    },
    // Raise the proxy-level body size cap (default is 10 MB).
    // Without this, large PDFs / audio files get silently truncated
    // before the Route Handler can read the full body.
    proxyClientMaxBodySize: "50mb",
  },
};

export default nextConfig;
