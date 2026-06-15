import type { Metadata } from "next";
import { Source_Serif_4, Space_Grotesk } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Shahab Kiyani | Software Engineer Portfolio",
  description:
    "Portfolio for Shahab Kiyani, a UMass Honors CS student building full-stack products, AI workflows, and reliable software systems.",
  metadataBase: new URL("https://shahabkiyani.com"),
  openGraph: {
    title: "Shahab Kiyani | Software Engineer Portfolio",
    description:
      "Full-stack, AI, research, and systems work from Shahab Kiyani.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
