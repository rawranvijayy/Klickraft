export type Plan = {
  name: string;
  price: string;
  unit?: string;
  time?: string;
  blurb: string;
  tag?: string;
  featured?: boolean;
};

/** Names feed the contact form's package picker. */
export const packages: Plan[] = [
  { name: "Landing Page", price: "₹8,000 – 15,000", time: "3 – 5 days", blurb: "One scrolling page, mobile responsive, contact form, WhatsApp button and basic SEO tags." },
  { name: "Basic Website", price: "₹20,000 – 35,000", time: "1 – 2 weeks", blurb: "5–7 pages with custom design, Google Map, WhatsApp CTA, SSL, basic SEO and 1 month support." },
  { name: "Business Website", price: "₹40,000 – 80,000", time: "2 – 4 weeks", featured: true, blurb: "8–15 pages with custom UI/UX, editable content, speed optimisation, technical SEO and analytics." },
  { name: "E-commerce Website", price: "₹75,000 – 2,00,000", time: "4 – 8 weeks", blurb: "Up to 50 products, cart, Razorpay / PayU, order emails, admin panel and 3 months support." },
  { name: "Custom Web App", price: "₹1,50,000+", unit: "quote", time: "6 – 12 weeks+", blurb: "Logins, dashboards, booking systems, CRMs, APIs and custom databases." },
];

export type PriceCard = {
  name: string;
  price: string;
  time: string;
  featured?: boolean;
  features: string[];
};

export const priceCards: PriceCard[] = [
  {
    name: "Basic Website",
    price: "₹20,000 – 35,000",
    time: "1 – 2 weeks",
    features: ["5–7 pages: Home, About, Services, Gallery, Contact", "Custom design, fully responsive", "Contact form, Google Map, WhatsApp button", "SSL setup and basic on-page SEO", "1 month support"],
  },
  {
    name: "Business Website",
    price: "₹40,000 – 80,000",
    time: "2 – 4 weeks",
    featured: true,
    features: ["8–15 pages with custom UI/UX", "Blog or editable content section", "Speed optimisation and technical SEO", "Analytics and lead tracking", "2 months support"],
  },
  {
    name: "E-commerce Website",
    price: "₹75,000 – 2,00,000",
    time: "4 – 8 weeks",
    features: ["Product catalogue, up to 50 products", "Cart and Razorpay / PayU payments", "Order emails and admin panel", "Everything in a Business site, scoped to you", "3 months support"],
  },
];

export const care: Plan[] = [
  { name: "Basic Care", price: "₹1,000 – 1,500", unit: "/ month", blurb: "Hosting checks, backups, security updates and up to 2 small text or image edits a month." },
  { name: "Standard Care", price: "₹2,500 – 4,000", unit: "/ month", featured: true, blurb: "Basic Care plus up to 5 edits a month, speed and uptime monitoring and a monthly report." },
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

export const steps: [string, string, string?][] = [
  ["Enquiry", "Tell us your business type, what the site must do, and a few sites you like."],
  ["Discovery call", "Free, 20–30 minutes. We confirm pages, features, content, budget and deadline."],
  ["Quote and proposal", "Package, add-ons, timeline and total, within 24 hours. Valid for 15 days."],
  ["Confirm and advance", "You approve the quote and pay 50% in advance. Work starts once it arrives.", "50% due now"],
  ["Content collection", "You send your logo, text, photos and domain or hosting details."],
  ["Design mock-up", "We share the homepage design for approval, with up to 2 rounds of changes."],
  ["Development", "Every page is coded and made responsive, forms connected. You get a preview link and 30% is due.", "30% due"],
  ["Testing and review", "You check the site, with up to 2 rounds of corrections. We test speed, mobile and browsers."],
  ["Launch and handover", "The final 20% is paid, the site goes live on your domain and you get credentials and a short how-to guide.", "20% final payment"],
];

export const faq: [string, string][] = [
  ["How long does a website take?", "A landing page takes 3–5 days and a basic website 1–2 weeks. Business sites take 2–4 weeks, online shops 4–8 weeks and custom web apps 6–12 weeks or more. Rush delivery halves the timeline for 25% extra."],
  ["How do payments work?", "50% in advance, 30% when you receive the preview, and 20% before go-live. Projects above ₹1,50,000 can be split 40/20/20/20. We accept UPI, bank transfer (NEFT/IMPS) and cheque. GST at 18% is added where applicable."],
  ["Who owns the website?", "You do. Domain, hosting and any paid plugins are billed at actual cost and owned by you, and the full source code is handed over after the final payment."],
  ["Can I ask for changes?", "Yes: up to 2 rounds on the design mock-up and 2 more during testing. Changes beyond that are charged as add-ons or at ₹500–800 per hour."],
  ["What do I need to give you?", "Your logo, the text and photos you want on the site, and login details for your domain and hosting if you already have them. We can also write content and design a logo as add-ons."],
  ["What happens after launch?", "Every package includes free support for 1 to 3 months. After that you can stay on a Care plan for hosting checks, backups, security updates and edits, from ₹1,000 a month."],
];
