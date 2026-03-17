import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/midnight-muse",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
