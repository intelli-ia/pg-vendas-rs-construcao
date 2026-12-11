import CTAButton from "@/components/ui/CTAButton";
import PortfolioMosaic from "@/components/ui/PortfolioMosaic";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Content } from "@/lib/content";

/**
 * Bloco 2 · Portfólio — no formato de "Sobre a Datto": título à esquerda com link,
 * texto à direita e, abaixo, o mosaico das obras entregues.
 */
export default function Portfolio({ t }: { t: Content }) {
  const PORTFOLIO = t.portfolio;
  return (
    <section id="obras" className="bg-gray pb-24 pt-20 md:pb-32 md:pt-36">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading title={PORTFOLIO.title} />
            <Reveal delay={0.08} className="mt-8">
              <CTAButton label={PORTFOLIO.cta} size="lg" whatsapp />
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[35rem] text-pretty text-lg leading-relaxed text-muted md:text-xl lg:pt-1">{PORTFOLIO.text}</p>
          </Reveal>
        </div>

        <div className="mt-14 md:mt-20">
          <PortfolioMosaic obras={t.obras} />
        </div>
      </div>
    </section>
  );
}
