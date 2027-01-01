import localFont from "next/font/local";

/** Inter, weights 400 to 600, with only the characters that the page in the demo uses. */
export const frontDeskFont = localFont({
  src: "./front-desk.woff2",
  weight: "400 600",
  variable: "--font-front-desk",
  adjustFontFallback: false,
  fallback: ["Front Desk Fallback", "sans-serif"],
});
