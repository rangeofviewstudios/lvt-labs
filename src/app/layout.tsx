import type { Metadata } from "next";
import { Barlow_Condensed, Syne, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "LVT Labs — Enterprise Digital Transformation",
  description:
    "LVT Labs partners with enterprises to break down data silos, accelerate digital transformation, and convert raw information into measurable competitive advantage. Founded 2009.",
  keywords: [
    "digital transformation",
    "data strategy",
    "enterprise consulting",
    "AI integration",
    "analytics",
    "LVT Labs",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${syne.variable} ${ibmPlexSans.variable} dark`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
