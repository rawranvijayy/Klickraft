"use client";
import gsap from "gsap";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;
const TILT_SPRING = { stiffness: 110, damping: 18, mass: 0.6 };

/** Sample products: [name, weight, price, crop of the shared bakery photo, quantity in cart]. Sample content, not a real client. */
const SAMPLE: [string, string, string, string, number, string?][] = [
  ["Country loaf", "400 g", "₹120", "62% 40%", 0, "/photos/country-loaf.png"],
  ["Milk bread", "350 g", "₹90", "50% 50%", 2, "/photos/milk-bread.png"],
  ["Sourdough", "500 g", "₹180", "50% 58%", 0, "/photos/sourdough.png"],
  ["Rye loaf", "400 g", "₹150", "62% 28%", 0],
  ["Pav, 6 pcs", "240 g", "₹60", "50% 50%", 0, "/photos/pav.png"],
];

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
  </svg>
);
const HeartIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
  </svg>
);
const CartIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 4h2l2.4 11h10.2L20 7H6.2" /><circle cx="9" cy="19.5" r="1.3" /><circle cx="17" cy="19.5" r="1.3" />
  </svg>
);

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
    if (reduce || e.pointerType !== "mouse") return;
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
              <div className="promo">Free delivery on orders above ₹499 · Order before 6 pm for next-morning delivery</div>
              <div className="site-top">
                <b>Fresh Bakes</b>
                <div className="search"><span className="scope">All</span><SearchIcon /><span>Search breads, cakes, cookies</span></div>
                <span className="acct">Account</span>
                <span className="acct"><HeartIcon />Saved</span>
                <span className="cart"><CartIcon /><em>2</em><span>Cart</span></span>
              </div>
              <div className="cats">
                <span className="on">Breads</span><span>Cakes</span><span>Pastries</span><span>Cookies</span><span>Gift boxes</span>
              </div>
              <div className="site-hero">
                <div className="kb" />
                <h4>Baked fresh, every morning.</h4>
                <div className="hero-btns"><u className="shop">Shop now</u><u className="chat-btn">Order on WhatsApp</u></div>
              </div>
              <div className="shop-head"><b>Fresh today</b><span>View all</span></div>
              <div className="site-tiles">
                {SAMPLE.map(([name, weight, price, pos, qty, img], i) => (
                  <figure key={name} className="pcell">
                    <div className="t" style={{ backgroundPosition: pos }}>{img && <Image src={img} alt="" fill sizes="(min-width: 1200px) 210px, 40vw" style={{ objectFit: "cover", objectPosition: pos }} />}{i === 0 && <span className="tag">Baked today</span>}<span className="heart"><HeartIcon /></span></div>
                    <span className="pname"><i className="veg" />{name}</span>
                    <span className="pmeta">{weight}</span>
                    <div className="prow">
                      <b>{price}</b>
                      {qty ? <span className="qty">– {qty} +</span> : <span className="add">Add</span>}
                    </div>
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
