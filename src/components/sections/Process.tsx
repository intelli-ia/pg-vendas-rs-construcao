import { ChevronRight } from "lucide-react";
import CTAButton from "@/components/ui/CTAButton";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Content } from "@/lib/content";

/** Bloco 6 · Como funciona — grade de blocos cinza, como "Alguns clientes que confiam em nosso trabalho". */
export default function Process({ t }: { t: Content }) {
  const PROCESS = t.process;
  return (
    <section id="processo" className="bg-white pb-24 pt-8 md:pb-32 md:pt-12">
      <div className="shell">
        <SectionHeading title={PROCESS.title} className="max-w-[40rem]" />

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-5">
          {PROCESS.steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06} className="h-full">
              <li className="relative flex h-full flex-col bg-gray px-6 pb-8 pt-7">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-[2.5rem] font-medium leading-none text-gold">{String(i + 1).padStart(2, "0")}</span>
                  {i < PROCESS.steps.length - 1 && <ChevronRight className="hidden h-5 w-5 text-navy-800/30 lg:block" aria-hidden />}
                </div>
                <h3 className="mt-6 font-heading text-xl font-bold uppercase leading-tight text-navy-800">{s.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-12 flex justify-center md:mt-16">
          <CTAButton label={PROCESS.cta} size="lg" whatsapp />
        </Reveal>
      </div>
    </section>
  );
}
