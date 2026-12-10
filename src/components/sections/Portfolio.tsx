import { WhatsAppIcon } from "@/components/ui/Icons";
import PortfolioMosaic from "@/components/ui/PortfolioMosaic";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { WHATSAPP_URL } from "@/lib/config";
import { PORTFOLIO } from "@/lib/content";

/**
 * Bloco 2 · Portfólio — no formato de "Sobre a Datto": título à esquerda com link,
 * texto à direita e, abaixo, o mosaico das obras entregues.
 */
export default function Portfolio() {
  return (
    <section id="obras" className="bg-gray pb-24 pt-20 md:pb-32 md:pt-36">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading title={PORTFOLIO.title} />
            <Reveal delay={0.08}>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-3 font-heading text-base font-semibold text-[#413e52]"
              >
                <WhatsAppIcon className="h-7 w-7 text-gold" />
                <span className="underline decoration-1 underline-offset-4 transition-colors group-hover:text-gold">{PORTFOLIO.cta}</span>
              </a>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[35rem] text-pretty text-lg leading-relaxed text-muted md:text-xl lg:pt-1">{PORTFOLIO.text}</p>
          </Reveal>
        </div>

        <div className="mt-14 md:mt-20">
          <PortfolioMosaic />
        </div>
      </div>
    </section>
  );
}
