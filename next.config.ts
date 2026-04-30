import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Cloudinary URLs are timing out in the built-in optimizer on this network,
    // so serve remote images directly.
    unoptimized: false,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
