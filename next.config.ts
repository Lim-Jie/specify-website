import type { NextConfig } from "next";
import {
  PHASE_DEVELOPMENT_SERVER,
  PHASE_PRODUCTION_BUILD,
} from "next/constants";

const DEVELOPMENT_PRODUCT_URL = "http://localhost:3100";
const MISSING_PRODUCT_URL =
  "\nWARNING: PRODUCT_URL is not set. Sign in and Start reviewing your site lead nowhere in this build. Set it to the address of the product and build again.\n";

/** The address in a variable without a slash at its end, or "" when it is not set. */
function readAddress(name: "PRODUCT_URL" | "SITE_URL"): string {
  const value = process.env[name] ?? "";
  if (value && !/^https?:\/\//.test(value)) {
    throw new Error(
      `${name} has to begin with https:// or http://, but it is "${value}".`,
    );
  }
  return value.replace(/\/+$/, "");
}

export default function config(phase: string): NextConfig {
  const productUrl =
    readAddress("PRODUCT_URL") ||
    (phase === PHASE_DEVELOPMENT_SERVER ? DEVELOPMENT_PRODUCT_URL : "");

  return {
    poweredByHeader: false,
    // Its round button covers the corner of the page.
    devIndicators: false,
    // Fixed at build time, so the hourly renewal of the page cannot lose it.
    env: { SITE_URL: readAddress("SITE_URL") },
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
          destination: `${productUrl}/login`,
          permanent: false,
        },
      ];
    },
  };
}
