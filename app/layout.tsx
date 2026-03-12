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
    default: "SPECTRA AI - Enterprise Intelligence Platform",
    template: "%s | SPECTRA AI",
  },
  description: "Unifying agentic reasoning, generative models, and predictive ML into one platform.",
  applicationName: "SPECTRA AI",
  keywords: ["enterprise AI", "agentic AI", "predictive ML", "generative AI", "automation"],
  authors: [{ name: "SPECTRA AI" }],
  creator: "SPECTRA AI",
  publisher: "SPECTRA AI",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "https://spectra.ai",
    siteName: "SPECTRA AI",
    title: "SPECTRA AI - Enterprise Intelligence Platform",
    description: "Unifying agentic reasoning, generative models, and predictive ML into one platform.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SPECTRA AI - Enterprise Intelligence Platform",
    description: "Unifying agentic reasoning, generative models, and predictive ML into one platform.",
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
