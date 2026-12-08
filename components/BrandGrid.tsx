"use client";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

/** Grid cell size. Must match `background-size` of `.bp-lines` in globals.css (4.5rem). */
const CELL_REM = 4.5;
const TRAIL = 6;
const SIDE_BAND = 0.3; // outer 30% each side holds cells, so the middle stays calm behind text

type Rect = { c: number; r: number; w: number };
type Layout = { cell: number; blue: Rect[]; lime: Rect[] };

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const overlaps = (a: Rect, b: Rect) => a.r === b.r && a.c < b.c + b.w + 1 && b.c < a.c + a.w + 1;

/** Deterministic pattern for a given size: filled cells and lime-outline spots, kept to the side bands. */
function buildLayout(width: number, height: number, seed: number): Layout {
  const cell = CELL_REM * parseFloat(getComputedStyle(document.documentElement).fontSize);
  const cols = Math.floor(width / cell);
  const rows = Math.floor(height / cell);
  const left = Math.floor(cols * SIDE_BAND);
  const right = Math.ceil(cols * (1 - SIDE_BAND));
  const rnd = mulberry32(seed);
  const taken: Rect[] = [];

  const place = (): Rect | null => {
    for (let i = 0; i < 300; i++) {
      const w = rnd() < 0.5 ? 1 : 2;
      const c = Math.floor(rnd() * Math.max(1, cols - w + 1));
      const r = 1 + Math.floor(rnd() * Math.max(1, rows - 2));
      const inside = c + w <= left || c >= right;
      const rect = { c, r, w };
      if (inside && c + w <= cols && !taken.some((t) => overlaps(rect, t))) {
        taken.push(rect);
        return rect;
      }
    }
    return null;
  };

  const count = Math.min(9, Math.max(4, Math.round((cols * rows) / 45)));
  const blue = Array.from({ length: count }, place).filter((x): x is Rect => x !== null);
  const lime = Array.from({ length: 5 }, place).filter((x): x is Rect => x !== null);
  return { cell, blue, lime };
}

/** Brand pattern: grid lines, a few filled cells, one lime-outlined cell that hops, and a cursor trail. */
export default function BrandGrid({ seed = 1 }: { seed?: number }) {
  const root = useRef<HTMLDivElement>(null);
  const limeEl = useRef<HTMLElement>(null);
  const trail = useRef<(HTMLElement | null)[]>([]);
  const [layout, setLayout] = useState<Layout | null>(null);

  // Build (and rebuild on resize) the pattern for this container's size.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let timer = 0;
    const build = () => setLayout(buildLayout(el.clientWidth, el.clientHeight, seed));
    build();
    const ro = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(build, 150);
    });
    ro.observe(el);
    return () => {
      window.clearTimeout(timer);
      ro.disconnect();
    };
  }, [seed]);

  // Motion: cells breathe, the lime cell hops, the pointer lights cells up.
  useEffect(() => {
    const el = root.current;
    if (!el || !layout) return;
    const { cell, lime } = layout;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const limeNode = limeEl.current;
    if (!limeNode || lime.length === 0) return;

    const place = (p: Rect) => gsap.set(limeNode, { x: p.c * cell, y: p.r * cell, width: p.w * cell, height: cell });
    place(lime[0]);
    gsap.set(limeNode, { opacity: 1 });
    if (reduce) return;

    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>(".bp-cell").forEach((node, i) => {
        gsap.to(node, { opacity: 0.12, duration: 2.2 + (i % 4) * 0.6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.3 });
      });
      const tl = gsap.timeline({ repeat: -1, delay: 1.5 });
      lime.forEach((_, i) => {
        tl.to(limeNode, { opacity: 0, duration: 0.3 }).add(() => place(lime[(i + 1) % lime.length])).to(limeNode, { opacity: 1, duration: 0.3 }).to({}, { duration: 2.4 });
      });
    }, el);

    const host = el.parentElement;
    let last = "";
    let next = 0;
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const c = Math.floor((e.clientX - rect.left) / cell);
      const r = Math.floor((e.clientY - rect.top) / cell);
      const key = `${c}:${r}`;
      if (key === last || r < 0 || c < 0) return;
      last = key;
      const node = trail.current[next++ % TRAIL];
      if (node) {
        gsap.killTweensOf(node);
        gsap.set(node, { x: c * cell, y: r * cell, opacity: 1 });
        gsap.to(node, { opacity: 0, duration: 1.2, ease: "power2.out" });
      }
    };
    if (fine && host) host.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      ctx.revert();
      if (host) host.removeEventListener("pointermove", onMove);
    };
  }, [layout]);

  return (
    <div className="bp" ref={root} aria-hidden="true">
      <div className="bp-lines" />
      {layout?.blue.map((b, i) => (
        <i key={i} className="bp-cell" style={{ left: b.c * layout.cell, top: b.r * layout.cell, width: b.w * layout.cell, height: layout.cell }} />
      ))}
      <i className="bp-lime" ref={limeEl} />
      {Array.from({ length: TRAIL }, (_, i) => (
        <i key={i} className="bp-trail" ref={(n) => { trail.current[i] = n; }} />
      ))}
    </div>
  );
}
