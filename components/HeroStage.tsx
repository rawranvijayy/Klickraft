"use client";
import gsap from "gsap";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, type PointerEvent } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;
const TILT_SPRING = { stiffness: 110, damping: 18, mass: 0.6 };

/** Sample product tiles: [name, price, crop of the shared bakery photo]. Sample content, not a real client. */
const SAMPLE: [string, string, string][] = [
  ["Country loaf", "₹120", "30% 20%"],
  ["Milk bread", "₹90", "42% 52%"],
  ["Sourdough", "₹180", "40% 82%"],
  ["Rye loaf", "₹150", "62% 28%"],
];

type Card = { cls: string; mark: string; bg: string; title: string; text: string; depth: number; logo?: boolean };

/** Google "G" mark, shown only to say a business can be found on Google. */
function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true" focusable="false">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

/** Floating UI notes that show what a site does for the owner. Illustrative, not real activity. */
const CARDS: Card[] = [
  { cls: "fa", mark: "W", bg: "#15803d", title: "New enquiry", text: "Hi, are you open on Sunday?", depth: -90 },
  { cls: "fb", mark: "₹", bg: "#2563eb", title: "Order paid", text: "₹1,499 via UPI", depth: -140 },
  { cls: "fcd", mark: "G", bg: "#f1f3f8", logo: true, title: "Found on Google", text: "Fresh Bakes · Open now", depth: -60 },
];

function Floater({ card, index, reduce }: { card: Card; index: number; reduce: boolean }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, reduce ? 0 : card.depth]);
  return (
    <motion.div className={`fwrap ${card.cls}`} style={{ y }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: reduce ? 0 : 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 150, damping: 16, delay: 1.1 + index * 0.18 }}
      >
        <div className="fc">
          <span className="ic" style={{ background: card.bg, color: "#fff" }}>{card.logo ? <GoogleG /> : card.mark}</span>
          <span className="tx">
            <b>{card.title}</b>
            <span>{card.text}</span>
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function HeroStage() {
  const reduce = !!useReducedMotion();
  const scope = useRef<HTMLDivElement>(null);

  // Framer: pointer tilt (spring-smoothed) and scroll parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), TILT_SPRING);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), TILT_SPRING);
  const { scrollY } = useScroll();
  const lift = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -70]);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  // GSAP: slow photo zoom and idle float for the cards
  useEffect(() => {
    const root = scope.current;
    if (reduce || !root) return;
    const ctx = gsap.context(() => {
      gsap.to(root.querySelectorAll(".kb"), { scale: 1.12, duration: 14, ease: "sine.inOut", yoyo: true, repeat: -1 });
      root.querySelectorAll<HTMLElement>(".fc").forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 ? -12 : 12,
          rotation: i % 2 ? 1.2 : -1.2,
          duration: 2.8 + i * 0.5,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: 1.4 + i * 0.2,
        });
      });
    }, root);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <motion.div
      className="stage"
      aria-hidden="true"
      data-ui
      initial={{ opacity: 0, y: reduce ? 0 : 70 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, ease: EASE, delay: 0.45 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="stage-in" ref={scope}>
        <motion.div style={{ y: lift }}>
          <motion.div className="tilt" style={reduce ? undefined : { rotateX, rotateY }}>
            <div className="win">
              <div className="bar">
                <span className="dots"><i /><i /><i /></span>
                <span className="url">freshbakes.in</span>
              </div>
              <div className="site-nav">
                <b>Fresh Bakes</b>
                <span>Menu</span>
                <span>About</span>
                <span>Contact</span>
                <i>Order</i>
              </div>
              <div className="site-hero">
                <div className="kb" />
                <h4>Baked fresh, every morning.</h4>
                <u>Order on WhatsApp</u>
              </div>
              <div className="site-tiles">
                {SAMPLE.map(([name, price, pos]) => (
                  <figure key={name}>
                    <div className="t" style={{ backgroundPosition: pos }} />
                    <figcaption><span>{name}</span><b>{price}</b></figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
        {CARDS.map((c, i) => (
          <Floater key={c.title} card={c} index={i} reduce={reduce} />
        ))}
      </div>
    </motion.div>
  );
}
