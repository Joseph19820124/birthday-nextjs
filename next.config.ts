import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
  },
  // Uncomment and modify if deploying to a subdirectory
  // basePath: "/birthday-nextjs",
  // assetPrefix: "/birthday-nextjs/",
};

export default nextConfig;
