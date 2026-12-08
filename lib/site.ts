/** Public site URL. Set NEXT_PUBLIC_SITE_URL in the host (e.g. Vercel) to the real domain. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://klickraft.com").replace(/\/$/, "");
export const SITE_NAME = "Klickraft";
export const PHONE_E164 = "+918928375489";

export const DESCRIPTION =
  "Klickraft builds fast, hand-coded websites for businesses across India. Fixed prices from ₹8,000, a clear 9-step process and a quote within 24 hours.";

/** Package price ranges in INR (from the rate card), used for Offer structured data. */
export const OFFERS: { name: string; min: number; max?: number }[] = [
  { name: "Landing Page", min: 8000, max: 15000 },
  { name: "Basic Website", min: 20000, max: 35000 },
  { name: "Business Website", min: 40000, max: 80000 },
  { name: "E-commerce Website", min: 75000, max: 200000 },
  { name: "Custom Web Application", min: 150000 },
];
