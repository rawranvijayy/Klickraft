import type { Metadata } from "next";
import BrandGrid from "@/components/BrandGrid";
import { FooterBar } from "@/components/Closing";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import { Split, d } from "@/components/Split";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Get a Website Quote",
  description: "Tell us about your website project. Klickraft replies with a fixed-price quote within 24 hours. The 20–30 minute discovery call is free.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Klickraft",
    url: "/contact",
    title: "Get a Website Quote | Klickraft",
    description: "Tell us about your website project. Klickraft replies with a fixed-price quote within 24 hours.",
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image", title: "Get a Website Quote | Klickraft", images: ["/opengraph-image"] },
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="dark contact">
        <div className="aurora" aria-hidden="true"><i /></div>
        <BrandGrid seed={13} />
        <div className="wrap contact-wrap">
          <div className="contact-intro">
            <Split as="h1" text="Let's talk about your business." />
            <p className="lead" data-reveal style={d(5)}>Share a few details and we&apos;ll reply with a quote within 24 hours. The discovery call is free.</p>
          </div>
          <div className="form-card" data-reveal style={d(3)}><ContactForm /></div>
        </div>
        <FooterBar />
      </main>
      <Motion />
    </>
  );
}
