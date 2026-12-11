"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import CTAButton from "@/components/ui/CTAButton";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { useContent } from "@/components/ui/ContentProvider";

/** Bloco 10 · Perguntas frequentes — título à esquerda e lista entre filetes, na linguagem da referência. */
export default function FAQ() {
  const { faq: content, nav: NAV } = useContent();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="faq" className="bg-gray py-24 md:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading title={content.title} />
          <Reveal delay={0.1} className="mt-10 hidden lg:block">
            <CTAButton label={NAV.cta} whatsapp />
          </Reveal>
        </div>

        <div className="border-t border-[#d6d6d6]">
          {content.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={Math.min(i, 4) * 0.04} y={14}>
                <div className="border-b border-[#d6d6d6]">
                  <h3>
                    <button
                      type="button"
                      id={`faq-b-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-p-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full cursor-pointer items-center gap-5 py-6 text-left"
                    >
                      <span className={`font-heading text-base font-bold tabular-nums ${isOpen ? "text-gold" : "text-ink/35"}`}>{String(i + 1).padStart(2, "0")}</span>
                      <span className={`flex-1 font-heading text-lg font-semibold leading-snug md:text-xl ${isOpen ? "text-navy-800" : "text-ink group-hover:text-navy-600"}`}>{item.q}</span>
                      <span
                        className={`flex h-[2.125rem] w-[2.125rem] shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                          isOpen ? "border-gold bg-gold text-white" : "border-ink text-ink"
                        }`}
                      >
                        <Plus className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} aria-hidden />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-p-${i}`}
                    role="region"
                    aria-labelledby={`faq-b-${i}`}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-7 pl-11 pr-14 text-base leading-relaxed text-muted md:text-[1.0625rem]">{item.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
