import Image from "next/image";
import Effects from "@/components/Effects";
import { addons, care, packages, steps, type Plan } from "@/lib/content";

const LOGO = "/brand/logo.svg";

function PlanCard({ p }: { p: Plan }) {
  return (
    <article className={`card rv${p.featured ? " feat" : ""}`}>
      {p.tag && <span className="tag">{p.tag}</span>}
      {p.time && <span className="chip">{p.time}</span>}
      <h3>{p.name}</h3>
      <div className="price">
        {p.price} {p.unit && <small>{p.unit}</small>}
      </div>
      <p>{p.blurb}</p>
    </article>
  );
}

function Head({ eyebrow, title, lead }: { eyebrow: string; title: React.ReactNode; lead: string }) {
  return (
    <div className="sec-head rv">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p className="lead">{lead}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Effects />
      <nav>
        <div className="bar">
          <a href="#top" aria-label="Klickraft home">
            <Image src={LOGO} alt="Klickraft" width={113} height={30} priority unoptimized />
          </a>
          <div className="links">
            <a href="#packages">Packages</a>
            <a href="#addons">Add-ons</a>
            <a href="#process">Process</a>
            <a href="#care">Care plans</a>
          </div>
          <a className="btn btn-primary btn-sm" href="/contact">Get a quote</a>
        </div>
      </nav>

      <main>
        <header className="hero" id="top">
          <div className="aurora"><i /></div>
          <div className="grid" />
          <div className="wrap">
            <h1 className="rv">Click smarter.<br /><span className="accent">Work better.</span></h1>
            <p className="lead rv">Practical digital skills, smarter workflows. We build fast, custom websites for businesses across India — with clear prices and a process you can follow.</p>
            <div className="cta rv">
              <a className="btn btn-lime" href="#packages">See packages</a>
              <a className="btn btn-ghost" href="#process">How it works</a>
            </div>
            <div className="stats rv">
              <div><strong>₹8k</strong><span>Starting price</span></div>
              <div><strong>3 days</strong><span>Fastest launch</span></div>
              <div><strong>9 steps</strong><span>Clear process</span></div>
            </div>
          </div>
        </header>

        <section id="packages">
          <div className="wrap">
            <Head eyebrow="Packages" title="Pick the one closest to your need." lead="Start with a package, then add extras. Final price depends on design complexity, content readiness and integrations. Prices in INR, exclusive of GST." />
            <div className="cards">{packages.map((p) => <PlanCard key={p.name} p={p} />)}</div>
          </div>
        </section>

        <section id="addons">
          <div className="wrap">
            <Head eyebrow="Add-ons" title="Only pay for what you need." lead="Extras are charged on top of any package." />
            <div className="list rv">
              {addons.map(([name, price]) => (
                <div className="row" key={name}><span>{name}</span><span>{price}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section id="process">
          <div className="wrap">
            <Head eyebrow="Process" title="Always know what happens next." lead="Every project follows the same nine steps, so you know what's coming and when payment is due." />
            <ol className="steps">
              {steps.map(([title, text]) => (
                <li className="rv" key={title}><h3>{title}</h3><p>{text}</p></li>
              ))}
            </ol>
            <div className="pay rv" role="img" aria-label="Payment schedule: 50% advance, 30% on preview, 20% at go-live">
              <div>50%<small>Advance</small></div>
              <div>30%<small>On preview</small></div>
              <div>20%<small>Go-live</small></div>
            </div>
            <p className="note rv">Accepted: UPI, NEFT/IMPS, cheque. GST 18% added if applicable. Full source code is handed over after final payment.</p>
          </div>
        </section>

        <section id="care">
          <div className="wrap">
            <Head eyebrow="Care plans" title="Keep it fast, safe and fresh." lead="Optional maintenance that starts after your free support period ends." />
            <div className="cards">{care.map((p) => <PlanCard key={p.name} p={p} />)}</div>
          </div>
        </section>

        <section className="final">
          <div className="wrap">
            <div className="box rv">
              <span className="eyebrow">Let&apos;s build</span>
              <h2>Ready for a site that <span className="accent">just works?</span></h2>
              <p className="lead">Book a free 20–30 minute discovery call. You&apos;ll get a quote within 24–48 hours.</p>
              <a className="btn btn-lime" href="/contact">Start your project</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <Image src={LOGO} alt="Klickraft" width={97} height={26} unoptimized />
          <span>Click smarter. Work better. · All prices in INR, exclusive of GST.</span>
        </div>
      </footer>
    </>
  );
}
