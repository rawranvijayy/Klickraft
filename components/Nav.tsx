import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./MobileMenu";

const links: [string, string][] = [
  ["Why us", "/#why"],
  ["Services", "/#services"],
  ["Pricing", "/#pricing"],
  ["Process", "/#process"],
  ["FAQ", "/#faq"],
];

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav-in">
        <Link href="/" aria-label="Klickraft home">
          <Image src="/brand/logos/svg/klickraft-logo-horizontal-dark-bg.svg" alt="Klickraft" width={113} height={30} priority unoptimized />
        </Link>
        <nav className="links" aria-label="Main">
          {links.map(([label, href]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>
        <Link className="btn btn-lime btn-sm" href="/contact">Get a free quote</Link>
        <MobileMenu links={links} />
      </div>
    </header>
  );
}
