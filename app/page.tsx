import { Why, Services } from "@/components/Bento";
import { Cta } from "@/components/Closing";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import { Extras, Pricing } from "@/components/Pricing";
import Process from "@/components/Process";
import { faq } from "@/lib/content";
import { DESCRIPTION, OFFERS, PHONE_E164, SITE_NAME, SITE_URL } from "@/lib/site";

const business = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/favicon/favicon-512.png`,
  image: `${SITE_URL}/opengraph-image`,
  description: DESCRIPTION,
  telephone: PHONE_E164,
  areaServed: { "@type": "Country", name: "India" },
  currenciesAccepted: "INR",
  paymentAccepted: "UPI, Bank transfer, Cheque",
  makesOffer: OFFERS.map((o) => ({
    "@type": "Offer",
    name: o.name,
    priceCurrency: "INR",
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "INR",
      minPrice: o.min,
      ...(o.max ? { maxPrice: o.max } : {}),
    },
  })),
};

// Matches the visible FAQ section one-to-one.
const faqPage = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(business) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqPage) }} />
      <Nav />
      <main>
        <Hero />
        <Why />
        <Services />
        <Pricing />
        <Process />
        <Extras />
        <Faq />
        <Cta />
      </main>
      <Motion />
    </>
  );
}
