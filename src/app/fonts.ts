import localFont from "next/font/local";

export const hankenGrotesk = localFont({
  src: "../../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-hanken-grotesk",
  adjustFontFallback: false,
  fallback: ["Page Fallback", "system-ui", "sans-serif"],
});

// Only the code sample and two drawings use it, so it loads when they need it.
export const jetBrainsMono = localFont({
  src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-jetbrains-mono",
  preload: false,
  adjustFontFallback: false,
  fallback: ["ui-monospace", "Menlo", "monospace"],
});
