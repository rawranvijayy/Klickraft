"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WA_GLYPH, WA_HREF } from "./WhatsApp";

const SHOW_AFTER = 700; // px scrolled, so it never competes with the hero buttons

/** Thumb-zone action bar for phones: appears after the hero, hides near the closing call to action. */
export default function MobileBar() {
  const pathname = usePathname();
  const enabled = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const onScroll = () => setScrolled(window.scrollY > SHOW_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const cta = document.querySelector(".cta-block");
    const io = cta ? new IntersectionObserver(([e]) => setCtaVisible(e.isIntersecting), { threshold: 0.2 }) : null;
    if (cta && io) io.observe(cta);
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, [enabled]);

  const show = enabled && scrolled && !ctaVisible;

  // Lets the floating WhatsApp button step aside while this bar (which has its own) is showing.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-mbar", show);
    return () => document.documentElement.removeAttribute("data-mbar");
  }, [show]);

  if (!enabled) return null;
  return (
    <div className={`mbar${show ? " on" : ""}`} inert={!show}>
      <Link className="btn btn-lime" href="/contact">Get a free quote</Link>
      <a className="mbar-wa" href={WA_HREF} target="_blank" rel="noopener noreferrer" aria-label="Chat with Klickraft on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={WA_GLYPH} fill="currentColor" /></svg>
      </a>
    </div>
  );
}
