"use client";
import { useEffect } from "react";

const TRIGGER = 0.65; // fraction of viewport height where the timeline "reads"

/** Scroll reveal for [data-reveal] and progress for the process timeline. Renders nothing. */
export default function Motion() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    const tl = document.querySelector<HTMLElement>(".tl");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!tl) return;
      const vh = window.innerHeight;
      const r = tl.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * TRIGGER - r.top) / r.height));
      tl.style.setProperty("--p", String(p));
      tl.querySelectorAll("li").forEach((li) => li.classList.toggle("on", li.getBoundingClientRect().top < vh * TRIGGER));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
