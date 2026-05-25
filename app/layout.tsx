import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://alphaecons.com";
const title = "AlphaEcons — Singapore's most engaging JC Economics tuition";
const description =
  "H1 & H2 A-Level Economics tuition for JC students in Singapore. Concepts taught intuitively, exam structure mastered methodically.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "AlphaEcons",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "AlphaEcons" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0E2545" },
    { media: "(prefers-color-scheme: dark)", color: "#0A1426" },
  ],
};

const prePaintScript = `
(function () {
  try {
    var saved = localStorage.getItem("alpha-theme");
    var sysDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var dark = saved === "dark" || (saved === null && sysDark);
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    var savedAccent = localStorage.getItem("alpha-accent") || "emerald";
    document.documentElement.setAttribute("data-accent", savedAccent);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const enableAnalytics = process.env.VERCEL === "1";

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: prePaintScript }} />
      </head>
      <body>
        {children}
        {enableAnalytics ? <Analytics /> : null}
      </body>
    </html>
  );
}
