"use client";
import { useEffect } from "react";

/** Scroll-reveal + cursor-follow card glow. Renders nothing. */
export default function Effects() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".rv").forEach((el, i) => {
      (el as HTMLElement).style.transitionDelay = `${(i % 4) * 60}ms`;
      io.observe(el);
    });

    const glow = (e: PointerEvent) => {
      const c = e.currentTarget as HTMLElement;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--x", `${e.clientX - r.left}px`);
      c.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    const cards = document.querySelectorAll<HTMLElement>(".card");
    cards.forEach((c) => c.addEventListener("pointermove", glow));

    return () => {
      io.disconnect();
      cards.forEach((c) => c.removeEventListener("pointermove", glow));
    };
  }, []);
  return null;
}
