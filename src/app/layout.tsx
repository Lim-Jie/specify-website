import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteUrl } from "@/lib/site";
import { DevelopmentHtml } from "./development-html";
import { hankenGrotesk, jetBrainsMono } from "./fonts";
import "./globals.css";

const description =
  "Collaboratively visualize and specify changes to existing software before implementation.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "Specify: the modern collaborative tool for software development",
  description,
  alternates: siteUrl && { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Specify",
    title: "The modern collaborative tool for software development.",
    description,
    url: siteUrl && "/",
  },
  twitter: { card: "summary" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${hankenGrotesk.variable} ${jetBrainsMono.variable}`}
    >
      <body>
        {children}
        {process.env.NODE_ENV === "development" && <DevelopmentHtml />}
      </body>
    </html>
  );
}
