import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  experimental: {
    // Versjonene i templaten styres av fasilitator. Uten dette stopper next dev og next build agenten med oppgraderingspåminnelser midt i workshopen
    agentUpgrade: false,
  },
};

export default nextConfig;
