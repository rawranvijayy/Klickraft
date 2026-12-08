import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import WhatsApp from "@/components/WhatsApp";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--body", display: "swap" });

export const metadata: Metadata = {
  title: "Klickraft — Look professional online",
  description: "Klickraft gives Indian businesses a professional presence online: fixed prices, a clear nine-step process and a quote in 24–48 hours.",
  icons: { icon: "/brand/favicon.svg", apple: "/brand/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#0b1120", viewportFit: "cover" };

// Reveal styles apply only once script runs, so content is never hidden without JS.
const JS_FLAG = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body>
        {children}
        <WhatsApp />
      </body>
    </html>
  );
}
