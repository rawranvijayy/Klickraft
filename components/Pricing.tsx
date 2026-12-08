import Link from "next/link";
import { addons, care, priceCards } from "@/lib/content";
import AddonList from "./AddonList";
import { Split, d } from "./Split";

export function Pricing() {
  return (
    <section className="paper" id="pricing">
      <div className="wrap">
        <div className="head">
          <Split text="Website packages with clear prices." />
          <p className="lead" data-reveal style={d(4)}>Pick the closest package and add extras if you need them. Prices are in INR, exclusive of GST.</p>
        </div>
        <div className="price-grid" role="region" aria-label="Website packages, swipe for more" tabIndex={0}>
          {priceCards.map((p, i) => (
            <article key={p.name} className={`pcard${p.featured ? " feat" : ""}`} data-reveal style={d(i * 2)}>
              <header>
                <h3>{p.name}</h3>
                <div className="amount">{p.price}</div>
                <div className="time">Ready in {p.time}</div>
              </header>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link className={`btn ${p.featured ? "btn-blue" : "btn-soft"}`} href="/contact">Get a quote</Link>
            </article>
          ))}
        </div>
        <p className="also" data-reveal style={d(1)}>
          Only need one page? <strong>Landing Page from ₹8,000.</strong> Something custom? <strong>Web apps from ₹1,50,000.</strong>{" "}
          <Link href="/contact">Tell us what you need</Link>.
        </p>
      </div>
    </section>
  );
}

export function Extras() {
  return (
    <section className="white" id="extras">
      <div className="wrap">
        <div className="head">
          <Split text="Add what you need." />
          <p className="lead" data-reveal style={d(3)}>Extras are charged on top of any package, and Care plans start when your free support ends.</p>
        </div>
        <div className="extras">
          <AddonList items={addons} />
          <div className="care" role="region" aria-label="Care plans, swipe for more" tabIndex={0}>
            {care.map((c, i) => (
              <article key={c.name} className={`ccard${c.featured ? " feat" : ""}`} data-reveal style={d(i)}>
                <h3>{c.name}</h3>
                <div className="amount">{c.price} <small>{c.unit}</small></div>
                <p>{c.blurb}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
