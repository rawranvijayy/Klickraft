import Image from "next/image";
import Link from "next/link";
import { Split, d } from "./Split";

/** Slim footer row. Lives inside a dark section so there is no seam between content and footer. */
export function FooterBar() {
  return (
    <div className="foot-in">
      <Image src="/brand/logos/svg/klickraft-logo-horizontal-dark-bg.svg" alt="Klickraft" width={97} height={26} unoptimized />
      <p>All prices in INR, exclusive of GST.</p>
      <Link href="/contact">Contact</Link>
    </div>
  );
}

export function Cta() {
  return (
    <section className="dark cta-block">
      <div className="aurora" aria-hidden="true"><i /></div>
      <div className="grid" aria-hidden="true" />
      <div className="wrap">
        <Split as="h2" text="Let's put your business online." />
        <p className="lead" data-reveal style={d(5)}>Book a free 20–30 minute discovery call and get a quote within 24 hours.</p>
        <div className="cta" data-reveal style={d(6)}>
          <Link className="btn btn-lime" href="/contact">Get a free quote</Link>
        </div>
      </div>
      <FooterBar />
    </section>
  );
}
