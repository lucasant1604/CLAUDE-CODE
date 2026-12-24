import { Closing, Footer } from "@/site/closing";
import { Developers } from "@/site/developers";
import { Faq } from "@/site/faq";
import { Header } from "@/site/header";
import { Hero } from "@/site/hero";
import { Pricing } from "@/site/pricing";
import { Products } from "@/site/products";
import { Gain } from "@/site/gain";
import { Structure } from "@/site/structure";
import { Showcase } from "@/site/showcase";
import { Stats } from "@/site/stats";
import { Steps } from "@/site/steps";

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Stats />
        <Gain />
        <Structure />
        <Products />
        <Showcase />
        <Steps />
        <Developers />
        <Pricing />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
