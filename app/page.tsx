import { Why, Services } from "@/components/Bento";
import { Cta } from "@/components/Closing";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import { Extras, Pricing } from "@/components/Pricing";
import Process from "@/components/Process";

export default function Home() {
  return (
    <>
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
