import type { Metadata, Viewport } from "next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Inter, Space_Grotesk } from "next/font/google";
import MobileBar from "@/components/MobileBar";
import WhatsApp from "@/components/WhatsApp";
import { DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Website Development for Indian Businesses | Klickraft", template: "%s | Klickraft" },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    url: "/",
    title: "Website Development for Indian Businesses | Klickraft",
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: "Website Development for Indian Businesses | Klickraft", description: DESCRIPTION, images: ["/opengraph-image"] },
  icons: {
    icon: [
      { url: "/brand/favicon/favicon.svg", type: "image/svg+xml" },
      { url: "/brand/favicon/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/brand/favicon/favicon-180.png",
  },
};

export const viewport: Viewport = { themeColor: "#0b1120", viewportFit: "cover", interactiveWidget: "resizes-content" };

// Reveal styles apply only once script runs, so content is never hidden without JS.
const JS_FLAG = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body>
        {children}
        <WhatsApp />
        <MobileBar />
        <SpeedInsights />
      </body>
    </html>
  );
}
