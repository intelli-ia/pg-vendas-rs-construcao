import About from "@/components/sections/About";
import Compare from "@/components/sections/Compare";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Manifesto from "@/components/sections/Manifesto";
import Method from "@/components/sections/Method";
import Portfolio from "@/components/sections/Portfolio";
import Problem from "@/components/sections/Problem";
import Process from "@/components/sections/Process";
import Services from "@/components/sections/Services";
import { ContentProvider } from "@/components/ui/ContentProvider";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import Header from "@/components/ui/Header";
import type { Content } from "@/lib/content";

/** A página inteira, no idioma de `content`. Usada por "/" (espanhol) e "/br" (português). */
export default function LandingPage({ content: t }: { content: Content }) {
  return (
    <ContentProvider content={t}>
      <Header />
      <main className="overflow-x-clip">
        <Hero t={t} />
        <Portfolio t={t} />
        <Services t={t} />
        <Problem t={t} />
        <Method />
        <Process t={t} />
        <Manifesto t={t} />
        <Compare t={t} />
        <About t={t} />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer t={t} />
      <FloatingWhatsApp />
    </ContentProvider>
  );
}
