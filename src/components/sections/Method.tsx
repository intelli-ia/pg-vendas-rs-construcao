"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import CTAButton from "@/components/ui/CTAButton";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { useContent } from "@/components/ui/ContentProvider";

/** recuo que alinha o primeiro cartão ao container (mesmos respiros do .shell); a fileira sangra à direita */
const EDGE =
  "px-6 scroll-pl-6 md:px-10 md:scroll-pl-10 xl:px-[max(2.5rem,calc((100%-80rem)/2))] xl:scroll-pl-[max(2.5rem,calc((100%-80rem)/2))]";

/** Bloco 5 · Mecanismo — no formato de "Nossos valores": título, setas, filete e cartões numerados. */
export default function Method() {
  const { method: METHOD, ui } = useContent();
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 340) + 12), behavior: "smooth" });
  };

  return (
    <section className="overflow-hidden bg-white pb-24 pt-20 md:pb-28 md:pt-28">
      <div className="shell">
        <div className="flex items-end justify-between gap-8">
          <SectionHeading title={METHOD.title} className="max-w-[46rem]" />
          <div className="hidden shrink-0 gap-4 pb-2 pr-[4.5rem] md:flex xl:hidden">
            <button type="button" onClick={() => scroll(-1)} aria-label={ui.prev} className="flex h-[2.125rem] w-[2.125rem] items-center justify-center rounded-full border border-ink text-ink transition-colors hover:border-gold hover:bg-gold hover:text-white">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label={ui.next} className="flex h-[2.125rem] w-[2.125rem] items-center justify-center rounded-full border border-ink text-ink transition-colors hover:border-gold hover:bg-gold hover:text-white">
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="mt-14 h-px bg-line md:mt-[7.5rem]" />
      </div>

      <div
        ref={track}
        className={`no-scrollbar mt-16 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4 ${EDGE}`}
      >
        {METHOD.items.map((m, i) => (
          <Reveal key={m.title} delay={i * 0.07} className="snap-start">
            <article data-card className="relative h-full w-[19rem] shrink-0 sm:w-[21.25rem] xl:w-[calc((min(100vw,85rem)-5rem-2.25rem)/4)]">
              {/* borda de 1px acompanhando o chanfro */}
              <div className="chamfer h-full rounded-3xl bg-line p-px [--cut:2.75rem]">
                <div className="chamfer flex h-full min-h-[21rem] flex-col rounded-[calc(1.5rem-1px)] bg-white px-6 pb-8 pt-12 [--cut:2.7rem]">
                  <span className="font-heading text-[4rem] font-medium leading-none text-ink">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-9 font-heading text-[1.75rem] leading-tight text-ink">{m.title}</h3>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-[#777]">{m.text}</p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="shell mt-8 flex justify-center gap-4 md:hidden">
        <button type="button" onClick={() => scroll(-1)} aria-label={ui.prev} className="flex h-[2.125rem] w-[2.125rem] items-center justify-center rounded-full border border-ink">
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label={ui.next} className="flex h-[2.125rem] w-[2.125rem] items-center justify-center rounded-full border border-ink">
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <Reveal className="shell mt-12 flex justify-center md:mt-16">
        <CTAButton label={METHOD.cta} size="lg" whatsapp />
      </Reveal>
    </section>
  );
}
