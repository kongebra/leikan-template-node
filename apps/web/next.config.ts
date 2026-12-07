import type { NextConfig } from "next";
import { API_BASE } from "./src/lib/api";

const nextConfig: NextConfig = {
  reactCompiler: true,
  experimental: {
    // Versjonene i templaten styres av fasilitator. Uten dette stopper next dev og next build agenten med oppgraderingspåminnelser midt i workshopen
    agentUpgrade: false,
  },
  // Nettleseren henter bilder som /api/v1/persons/{id}/image fra frontend, så Next sender /api/v1 videre til API-et
  async rewrites() {
    return [{ source: "/api/v1/:path*", destination: `${API_BASE}/api/v1/:path*` }];
  },
};

export default nextConfig;
