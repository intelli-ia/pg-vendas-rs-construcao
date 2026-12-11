import { MapPin } from "lucide-react";
import { FullLogo } from "@/components/ui/Logo";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Content } from "@/lib/content";

/** Bloco 9 · Quem dirige sua obra — duas colunas como "Sobre a Datto": título e marca à esquerda, texto à direita. */
export default function About({ t }: { t: Content }) {
  const { about: ABOUT, tagline: TAGLINE } = t;
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading title={ABOUT.title} />
          <Reveal delay={0.08} className="mt-10 max-w-[22rem]">
            <FullLogo line={t.logoLine} className="h-auto w-full max-w-[16rem]" />
          </Reveal>
        </div>
        <div>
          {ABOUT.text.map((t, i) => (
            <Reveal key={i} delay={0.08 + i * 0.06}>
              <p className={`max-w-[35rem] text-pretty text-lg leading-relaxed text-muted md:text-xl ${i ? "mt-7" : "lg:pt-1"}`}>{t}</p>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <ul className="mt-10 flex flex-wrap gap-3">
              {TAGLINE.map((t) => (
                <li key={t} className="rounded-md bg-gray px-4 py-2.5 font-heading text-sm font-semibold uppercase text-navy-800">
                  {t}
                </li>
              ))}
              <li className="flex items-center gap-2 rounded-md bg-navy-800 px-4 py-2.5 font-heading text-sm font-semibold uppercase text-white">
                <MapPin className="h-4 w-4 text-gold-light" aria-hidden />
                {t.ui.country}
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
