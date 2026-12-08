"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const DESKTOP_MIN = 901; // keep in sync with the 900px breakpoint in globals.css

/** Hamburger + full-screen menu for small screens. Lives inside the fixed header. */
export default function MobileMenu({ links }: { links: [string, string][] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);

  // Navigating to another page closes the menu.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onResize = () => {
      if (window.innerWidth >= DESKTOP_MIN) setOpen(false);
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  // Sticky vs static: on phones the bar slides away when reading down and returns on scroll up.
  useEffect(() => {
    const header = button.current?.closest("header");
    if (!header) return;
    if (open) {
      header.classList.remove("nav-hide");
      return;
    }
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - last;
      if (window.innerWidth >= DESKTOP_MIN || y < 120 || delta < -8) header.classList.remove("nav-hide");
      else if (delta > 8) header.classList.add("nav-hide");
      if (Math.abs(delta) > 8) last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      header.classList.remove("nav-hide");
    };
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
      </button>
      <div id="mobile-menu" ref={panel} className={`mnav${open ? " open" : ""}`} inert={!open}>
        <nav aria-label="Mobile">
          <ul>
            {links.map(([label, href], i) => (
              <li key={href} style={{ "--i": i } as CSSProperties}>
                <Link href={href} onClick={close}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mnav-foot">
          <Link className="btn btn-lime" href="/contact" onClick={close}>Get a free quote</Link>
          <p>Quote within 24 hours. The discovery call is free.</p>
        </div>
      </div>
    </>
  );
}
