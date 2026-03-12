import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Outfit } from "next/font/google";
import "./globals.css";

const displayFont = Outfit({
  subsets: ["latin"],
  weight: ["500", "700", "900"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://spectra.ai"),
  title: {
    default: "Spectra AI | Enterprise AI Operating System",
    template: "%s | Spectra AI",
  },
  description:
    "Spectra unifies agentic reasoning, generative intelligence, predictive analytics, and governed automation for enterprise operations.",
  applicationName: "Spectra AI",
  keywords: [
    "enterprise AI",
    "agentic AI",
    "predictive analytics",
    "governed automation",
    "enterprise copilots",
  ],
  authors: [{ name: "Spectra AI" }],
  creator: "Spectra AI",
  publisher: "Spectra AI",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "https://spectra.ai",
    siteName: "Spectra AI",
    title: "Spectra AI | Enterprise AI Operating System",
    description:
      "Operational AI for critical workflows: agents, generation, prediction, and action on one governed platform.",
    images: [
      {
        url: "/images/hero-dashboard.svg",
        width: 1600,
        height: 1200,
        alt: "Spectra AI command center",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Spectra AI | Enterprise AI Operating System",
    description:
      "Operational AI for critical workflows: agents, generation, prediction, and action on one governed platform.",
    images: ["/images/hero-dashboard.svg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <main id="main-content">{children}</main>
      </body>
    </html>
  );
}
