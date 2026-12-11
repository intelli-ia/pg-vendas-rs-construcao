"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { useContent } from "@/components/ui/ContentProvider";
import FacadeDrawing from "@/components/ui/FacadeDrawing";
import { WhatsAppIcon } from "@/components/ui/Icons";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { PHOTOS, whatsappUrl } from "@/lib/config";

/**
 * Bloco 11 · CTA final — no formato de "Quer nos enviar uma mensagem?": título à esquerda e
 * cartão branco sobreposto à faixa de imagem. Os campos apenas acrescentam detalhes à mensagem
 * pré-preenchida do WhatsApp ("Olá! Vim pelo site..."); nada é enviado a servidor algum.
 */
export default function FinalCTA() {
  const { finalCta: FINAL_CTA, form, whatsappMessage } = useContent();
  const [city, setCity] = useState("");
  const [work, setWork] = useState("");

  const details = [city.trim() && form.cityDetail.replace("{v}", city.trim()), work.trim() && form.workDetail.replace("{v}", work.trim())].filter(Boolean);
  const message = details.length ? `${whatsappMessage}. ${details.join(" ")}` : whatsappMessage;
  const href = whatsappUrl(message);

  const input =
    "mt-2 h-11 w-full rounded-md border border-[#e0e0e0] bg-white px-4 text-[0.9375rem] text-ink outline-none transition-colors placeholder:text-[#b3b3b3] focus:border-gold";

  return (
    <section id="contato" className="relative isolate overflow-hidden bg-white">
      {/* faixa de imagem que ocupa a metade de baixo */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[15rem] overflow-hidden bg-[#8ea3bd] lg:h-[16rem]">
        {PHOTOS.contact ? (
          <><Image src={PHOTOS.contact} alt="" fill sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-navy-800/45 mix-blend-multiply" /></>
        ) : (
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#3b5f92_0%,#2b4d7c_100%)]">
            <div className="blueprint absolute inset-0 opacity-60" />
            <FacadeDrawing className="absolute inset-0 h-full w-full text-white/[0.3]" />
          </div>
        )}
      </div>

      <div className="shell grid gap-12 pb-16 pt-24 md:pb-[3.75rem] md:pt-[6.5rem] lg:grid-cols-[1fr_40rem] lg:gap-16">
        <div className="lg:pt-4">
          <SectionHeading title={FINAL_CTA.title} />
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted md:text-xl">{FINAL_CTA.text}</p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.open(href, "_blank", "noopener,noreferrer");
            }}
            className="rounded-2xl bg-white px-6 pb-10 pt-10 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.3)] sm:px-9 md:pb-[3.25rem] md:pt-14"
          >
            <label className="block font-heading text-base text-[#3d3d3d]">
              {form.cityLabel}
              <input value={city} onChange={(e) => setCity(e.target.value)} placeholder={form.cityPlaceholder} autoComplete="address-level2" className={input} />
            </label>
            <label className="mt-5 block font-heading text-base text-[#3d3d3d]">
              {form.workLabel}
              <input value={work} onChange={(e) => setWork(e.target.value)} placeholder={form.workPlaceholder} className={input} />
            </label>

            <p className="mt-5 font-heading text-base text-[#3d3d3d]">{form.messageLabel}</p>
            <div className="mt-2 flex gap-3 rounded-md border border-[#e0e0e0] bg-gray/60 p-4 text-[0.9375rem] leading-relaxed text-ink">
              <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#00a884]" />
              <p aria-live="polite">{message}</p>
            </div>

            <button
              type="submit"
              className="group mt-6 flex h-[3.875rem] w-full items-center justify-center gap-2.5 rounded-md bg-gold-light font-heading text-base font-bold uppercase text-navy-950 shadow-[0_14px_30px_-14px_rgba(186,138,28,0.9)] transition-colors hover:bg-gold-soft"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {FINAL_CTA.cta}
              <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" strokeWidth={2.5} aria-hidden />
            </button>
            <a href={href} target="_blank" rel="noopener noreferrer" className="sr-only">
              {FINAL_CTA.cta}
            </a>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
