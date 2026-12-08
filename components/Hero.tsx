"use client";
import gsap from "gsap";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef } from "react";
import BrandGrid from "./BrandGrid";
import HeroStage from "./HeroStage";

const EASE = [0.22, 1, 0.36, 1] as const;
const HEADLINE = "Look professional online.";

type Stat = { to: number; prefix?: string; suffix?: string; label: string };
const STATS: Stat[] = [
  { to: 8000, prefix: "₹", label: "Starting price" },
  { to: 24, suffix: "h", label: "Quote turnaround" },
  { to: 9, suffix: " steps", label: "From enquiry to launch" },
];

const format = (s: Stat, value: number) => `${s.prefix ?? ""}${Math.round(value).toLocaleString("en-IN")}${s.suffix ?? ""}`;

export default function Hero() {
  const reduce = !!useReducedMotion();
  const scope = useRef<HTMLDivElement>(null);

  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } };
  const word: Variants = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.4 } } }
    : { hidden: { y: "112%" }, show: { y: 0, transition: { duration: 0.9, ease: EASE } } };
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay },
  });

  // GSAP: count the stats up once they have faded in
  useEffect(() => {
    const root = scope.current;
    if (reduce || !root) return;
    const ctx = gsap.context(() => {
      root.querySelectorAll<HTMLElement>("[data-stat]").forEach((el) => {
        const stat = STATS[Number(el.dataset.stat)];
        const counter = { v: 0 };
        el.textContent = format(stat, 0);
        gsap.to(counter, {
          v: stat.to,
          duration: 1.8,
          delay: 0.95,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = format(stat, counter.v);
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section className="hero dark" id="top">
      <div className="aurora" aria-hidden="true"><i /></div>
      <BrandGrid seed={7} />
      <div className="wrap hero-center" ref={scope}>
        <motion.h1 variants={container} initial="hidden" animate="show" aria-label={HEADLINE}>
          {HEADLINE.split(" ").map((w, i) => (
            <span key={i}>
              <span className="hw-mask" aria-hidden="true">
                <motion.span className="hw" variants={word}>{w}</motion.span>
              </span>{" "}
            </span>
          ))}
        </motion.h1>
        <motion.p className="lead" {...rise(0.55)}>
          We don&apos;t just design websites. We make your business easy to find, easy to trust and easy to contact, at a fixed price and with a quote in 24 hours.
        </motion.p>
        <motion.div className="cta" {...rise(0.7)}>
          <Link className="btn btn-lime" href="/contact">Get a free quote</Link>
          <a className="btn btn-ghost hide-sm" href="#process">See how it works</a>
        </motion.div>
        <motion.div className="hero-stats" {...rise(0.85)}>
          {STATS.map((s, i) => (
            <div key={s.label}>
              <strong data-stat={i}>{format(s, s.to)}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
      <HeroStage />
    </section>
  );
}
