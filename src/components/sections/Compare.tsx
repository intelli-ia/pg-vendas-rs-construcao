import { Check, ClipboardCheck, Scale } from "lucide-react";
import CTAButton from "@/components/ui/CTAButton";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Content } from "@/lib/content";

/**
 * Bloco 8 · Comparação de propostas — no formato de "O que as pessoas falam":
 * título e divisória vertical com destaque à direita; abaixo, quadro azul com a lista de verificação.
 */
export default function Compare({ t }: { t: Content }) {
  const COMPARE = t.compare;
  return (
    <section className="bg-gray py-24 md:py-32">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-10">
          <SectionHeading title={COMPARE.title} className="max-w-[36rem] lg:pl-5" />
          <div aria-hidden className="hidden h-[10.625rem] w-px bg-[#c9c9c9] lg:block" />
          <Reveal delay={0.1} className="flex items-start gap-5">
            <span className="flex h-[3.75rem] w-[3.75rem] shrink-0 items-center justify-center rounded-full bg-white text-gold shadow-sm">
              <Scale className="h-6 w-6" aria-hidden />
            </span>
            <p className="max-w-[28rem] text-pretty text-lg leading-relaxed text-muted">{COMPARE.text}</p>
          </Reveal>
        </div>

        {/* quadro de verificação: intro, fechamento e CTA à esquerda; a lista em linhas à direita */}
        <Reveal className="mt-16 md:mt-20">
          <div className="relative isolate overflow-hidden rounded-2xl bg-navy-800 text-white">
            <div aria-hidden className="blueprint absolute inset-0 -z-10 opacity-40" />
            <div aria-hidden className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

            {/* no celular: intro → lista → fechamento; no desktop: intro e fechamento à esquerda, lista à direita */}
            <div className="grid lg:grid-cols-[0.9fr_1.1fr] lg:grid-rows-[auto_1fr]">
              <div className="p-8 pb-2 sm:p-10 sm:pb-2 lg:col-start-1 lg:row-start-1 lg:border-r lg:border-white/10 lg:p-14 lg:pb-0">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-light text-navy-950">
                  <ClipboardCheck className="h-6 w-6" aria-hidden />
                </span>
                <p className="mt-6 font-heading text-2xl font-bold uppercase leading-tight md:text-[1.75rem]">{COMPARE.checklistIntro}</p>
              </div>
              <ul className="divide-y divide-white/10 px-8 py-4 sm:px-10 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:px-14 lg:py-8">
                {COMPARE.checklist.map((c, i) => (
                  <li key={c} className="group flex items-center gap-5 py-6 md:gap-7 md:py-7">
                    <span className="font-heading text-sm font-bold tabular-nums text-gold-soft">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 font-heading text-lg font-semibold leading-snug md:text-[1.375rem]">{c}</span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-light/60 text-gold-light transition-colors duration-300 group-hover:bg-gold-light group-hover:text-navy-950">
                      <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
                    </span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-white/10 p-8 sm:p-10 lg:col-start-1 lg:row-start-2 lg:flex lg:flex-col lg:justify-end lg:border-r lg:border-t-0 lg:p-14 lg:pt-10">
                <p className="max-w-md text-pretty text-lg leading-relaxed text-white/75">{COMPARE.closing}</p>
                <CTAButton label={COMPARE.cta} size="lg" whatsapp className="mt-8 lg:self-start" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
