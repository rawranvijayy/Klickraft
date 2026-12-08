import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact — Klickraft",
  description: "Tell us about your project. We reply with a quote within 24–48 hours.",
};

export default function ContactPage() {
  return (
    <>
      <nav>
        <div className="bar">
          <Link href="/" aria-label="Klickraft home">
            <Image src="/brand/logo.svg" alt="Klickraft" width={113} height={30} priority unoptimized />
          </Link>
          <Link className="btn btn-ghost btn-sm" href="/">← Back</Link>
        </div>
      </nav>

      <main className="hero contact">
        <div className="aurora"><i /></div>
        <div className="grid" />
        <div className="wrap contact-wrap">
          <div className="contact-intro">
            <span className="eyebrow">Contact</span>
            <h1>Let&apos;s build your <span className="accent">website.</span></h1>
            <p className="lead">Share a few details and we&apos;ll reply with a quote within 24–48 hours. The discovery call is free.</p>
          </div>
          <div className="form-card"><ContactForm /></div>
        </div>
      </main>
    </>
  );
}
