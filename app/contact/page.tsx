import type { Metadata } from "next";
import { FooterBar } from "@/components/Closing";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import { Split, d } from "@/components/Split";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact — Klickraft",
  description: "Tell us about your project. We reply with a quote within 24–48 hours.",
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="dark contact">
        <div className="aurora" aria-hidden="true"><i /></div>
        <div className="grid" aria-hidden="true" />
        <div className="wrap contact-wrap">
          <div className="contact-intro">
            <Split as="h1" text="Let's talk about your business." />
            <p className="lead" data-reveal style={d(5)}>Share a few details and we&apos;ll reply with a quote within 24–48 hours. The discovery call is free.</p>
          </div>
          <div className="form-card" data-reveal style={d(3)}><ContactForm /></div>
        </div>
        <FooterBar />
      </main>
      <Motion />
    </>
  );
}
