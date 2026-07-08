import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-domain.com";
const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Free ATS Resume Checker — Score Your Resume Against Any Job Description",
    template: "%s | ScanPass ATS Checker",
  },
  description:
    "Paste your resume and a job description to get an instant ATS compatibility score, missing keywords, and specific fixes — free, no signup required.",
  keywords: [
    "ats resume checker",
    "free ats resume checker",
    "resume ats score",
    "ats resume scanner free",
    "resume keyword checker",
    "beat applicant tracking system",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "ScanPass",
    title: "Free ATS Resume Checker — Score Your Resume Against Any Job Description",
    description:
      "Instant ATS compatibility score, missing keywords, and specific formatting fixes. Free, no signup required.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free ATS Resume Checker",
    description: "Score your resume against any job description in seconds.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="font-body text-ink antialiased">
        {children}
        {ADSENSE_CLIENT && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
