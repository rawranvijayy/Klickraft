import Image from "next/image";
import Link from "next/link";
import BrandGrid from "./BrandGrid";
import { Split, d } from "./Split";

/** Slim footer row. Lives inside a dark section so there is no seam between content and footer. */
export function FooterBar() {
  return (
    <div className="foot-in">
      <Image src="/brand/logos/svg/klickraft-logo-horizontal-dark-bg.svg" alt="Klickraft" width={97} height={26} unoptimized />
      <p>All prices in INR, exclusive of GST.</p>
      <span className="foot-links">
        <Link href="/privacy">Privacy</Link>
        <Link href="/contact">Contact</Link>
      </span>
    </div>
  );
}

export function Cta() {
  return (
    <section className="dark cta-block">
      <div className="aurora" aria-hidden="true"><i /></div>
      <BrandGrid seed={21} />
      <div className="wrap">
        <Split as="h2" text="Let's put your business online." />
        <p className="lead" data-reveal style={d(5)}>Tell us what your business does and we will reply with a fixed price within 24 hours. The 20–30 minute discovery call is free.</p>
        <div className="cta" data-reveal style={d(6)}>
          <Link className="btn btn-lime" href="/contact">Get a free quote</Link>
        </div>
      </div>
      <FooterBar />
    </section>
  );
}
