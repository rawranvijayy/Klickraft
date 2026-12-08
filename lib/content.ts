export type Plan = {
  name: string;
  price: string;
  unit?: string;
  time?: string;
  blurb: string;
  tag?: string;
  featured?: boolean;
};

export const packages: Plan[] = [
  { name: "Landing Page", price: "₹8,000 – 15,000", time: "3 – 5 days", blurb: "One scrolling page, mobile responsive, contact form, WhatsApp button and basic SEO tags." },
  { name: "Basic Website", price: "₹20,000 – 35,000", time: "1 – 2 weeks", blurb: "5–7 pages: Home, About, Services, Gallery, Contact. Custom design, Google Map, WhatsApp CTA, SSL, basic SEO and 1 month support." },
  { name: "Business Website", price: "₹40,000 – 80,000", time: "2 – 4 weeks", tag: "Popular", featured: true, blurb: "8–15 pages with custom UI/UX, blog or editable content, speed optimisation, technical SEO, analytics & lead tracking, 2 months support." },
  { name: "E-commerce Website", price: "₹75,000 – 2,00,000", time: "4 – 8 weeks", blurb: "Up to 50 products, cart, Razorpay / PayU, order emails, admin panel and 3 months support." },
  { name: "Custom Web App", price: "₹1,50,000+", unit: "quote", time: "6 – 12 weeks+", blurb: "Logins, dashboards, booking systems, CRMs, APIs and custom databases — scoped per project." },
];

export const care: Plan[] = [
  { name: "Basic Care", price: "₹1,000 – 1,500", unit: "/ month", blurb: "Hosting checks, backups, security updates and up to 2 small text/image edits a month." },
  { name: "Standard Care", price: "₹2,500 – 4,000", unit: "/ month", tag: "Best value", featured: true, blurb: "Basic Care plus up to 5 edits a month, speed & uptime monitoring and a monthly report." },
  { name: "Growth Care", price: "₹5,000 – 10,000", unit: "/ month", blurb: "Standard Care plus new sections or pages, SEO updates and priority support." },
];

export const addons: [string, string][] = [
  ["Extra page (beyond package)", "₹2,000 – 4,000 / page"],
  ["Blog / CMS (you edit content)", "₹8,000 – 15,000"],
  ["Payment gateway integration", "₹5,000 – 10,000"],
  ["Booking / appointment system", "₹10,000 – 25,000"],
  ["Multi-language (e.g. English + Hindi)", "₹5,000 – 15,000"],
  ["Content writing", "₹1,000 – 2,000 / page"],
  ["Logo design", "₹3,000 – 8,000"],
  ["Advanced SEO (sitemap, schema, GMB)", "₹5,000 – 12,000"],
  ["Rush delivery (half the timeline)", "+25% of project"],
  ["Domain & hosting", "At cost · ~₹3–12k / year"],
];

export const steps: [string, string][] = [
  ["Enquiry", "Share your business type, site goal and reference sites you like."],
  ["Discovery call", "Free, 20–30 min. We confirm pages, features, content, budget and deadline."],
  ["Quote & proposal", "Package, add-ons, timeline and total within 24–48 hours. Valid 15 days."],
  ["Confirm & advance", "Approve the quote and pay 50%. Work starts once it's received."],
  ["Content collection", "You send logo, text, photos and domain/hosting details."],
  ["Design mock-up", "Homepage design for approval, with up to 2 rounds of changes."],
  ["Development", "Pages coded, responsive, forms connected. Preview link shared; 30% due."],
  ["Testing & review", "You review (up to 2 rounds). We test speed, mobile and browsers."],
  ["Launch & handover", "Final 20%, site goes live, credentials and how-to guide handed over."],
];
