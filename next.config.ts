import type { NextConfig } from "next";
import {
  PHASE_DEVELOPMENT_SERVER,
  PHASE_PRODUCTION_BUILD,
} from "next/constants";

const DEVELOPMENT_PRODUCT_URL = "http://localhost:3100";
const MISSING_PRODUCT_URL =
  "\nWARNING: PRODUCT_URL is not set. Sign in and Start reviewing your site lead nowhere in this build. Set it to the address of the product and build again.\n";

export default function config(phase: string): NextConfig {
  const productUrl =
    process.env.PRODUCT_URL ||
    (phase === PHASE_DEVELOPMENT_SERVER ? DEVELOPMENT_PRODUCT_URL : undefined);

  return {
    poweredByHeader: false,
    // Keeps `next dev` from writing an AGENTS.md into the repository.
    agentRules: false,
    experimental: { agentUpgrade: false },
    turbopack: {
      rules: { "*.css": { loaders: ["@tailwindcss/turbopack"] } },
    },
    redirects: async () => {
      if (!productUrl) {
        if (phase === PHASE_PRODUCTION_BUILD) console.warn(MISSING_PRODUCT_URL);
        return [];
      }
      return [
        {
          source: "/login",
          destination: new URL("/login", productUrl).href,
          permanent: false,
        },
      ];
    },
  };
}
