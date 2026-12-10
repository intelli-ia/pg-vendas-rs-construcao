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
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import Header from "@/components/ui/Header";

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <Portfolio />
        <Services />
        <Problem />
        <Method />
        <Process />
        <Manifesto />
        <Compare />
        <About />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
