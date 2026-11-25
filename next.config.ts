import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
};

export default nextConfig;
