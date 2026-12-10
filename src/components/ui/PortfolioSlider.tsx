"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PhotoSlot from "@/components/ui/PhotoSlot";
import { OBRAS } from "@/lib/config";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Imagem larga com canto inferior esquerdo chanfrado e dois quadrados dourados
 * (a moldura da foto do "Sobre" da referência), passando as obras entregues.
 */
export default function PortfolioSlider() {
  const [index, setIndex] = useState(0);
  const total = OBRAS.length;
  const go = useCallback((d: number) => setIndex((i) => (i + d + total) % total), [total]);
  const touch = useRef<number | null>(null);

  // troca automática lenta, pausada quando a aba não está visível
  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") go(1);
    }, 6000);
    return () => window.clearInterval(id);
  }, [go, index]);

  const obra = OBRAS[index];

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Obras entregues"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div className="chamfer-bl relative aspect-[4/5] overflow-hidden rounded-xl bg-navy-850 [--cut:4.5rem] sm:aspect-[16/9] md:[--cut:10rem] lg:aspect-[1288/580]">
        {OBRAS.map((o, i) => (
          <div
            key={i}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-[opacity,transform] duration-[1.1s] ease-[cubic-bezier(0.16,1,0.3,1)] ${i === index ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`}
          >
            <PhotoSlot src={o.src} alt={`${o.tag}: ${o.title}`} kind={o.kind} className="absolute inset-0" sizes="(min-width: 1280px) 1280px, 100vw" priority={i === 0} />
          </div>
        ))}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/35 to-transparent sm:from-navy-950/80 sm:via-navy-950/10" />

        {/* legenda + controles */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-6 pb-8 pl-[4.5rem] sm:flex-row sm:items-end sm:justify-between md:p-10 md:pl-[12rem] md:pr-[8.5rem]">
          <div aria-live="polite">
            <p className="font-heading text-sm font-bold text-white">
              {pad(index + 1)} <span className="font-normal text-white/60">- {pad(total)}</span>
            </p>
            <p className="mt-2 font-heading text-[1.75rem] font-light uppercase leading-none text-white md:text-[2.75rem]">
              {obra.title} <strong className="font-bold">· {obra.tag}</strong>
            </p>
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="Obra anterior" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/80 text-white transition-colors hover:bg-white hover:text-navy-900">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Próxima obra" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/80 text-white transition-colors hover:bg-white hover:text-navy-900">
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* quadrados dourados da moldura */}
      <span aria-hidden className="pointer-events-none absolute bottom-[1.6rem] left-[1.6rem] hidden h-16 w-16 bg-gold/85 md:block md:bottom-[4.75rem] md:left-[3.75rem] md:h-[8.125rem] md:w-[8.125rem]" />
      <span aria-hidden className="pointer-events-none absolute -bottom-6 -right-3 h-16 w-16 bg-gold md:-bottom-[1.625rem] md:-right-[2.6rem] md:h-[8.125rem] md:w-[8.125rem]" />
    </div>
  );
}
