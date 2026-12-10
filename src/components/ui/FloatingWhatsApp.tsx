"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WHATSAPP_URL } from "@/lib/config";

/** Atalho do WhatsApp depois da primeira dobra. Some sobre o CTA final e o rodapé. */
export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const hero = document.getElementById("topo");
        const end = document.getElementById("contato");
        if (!hero) return;
        const pastHero = hero.getBoundingClientRect().bottom < 80;
        const atEnd = !!end && end.getBoundingClientRect().top < window.innerHeight * 0.6;
        setVisible(pastHero && !atEnd);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      inert={!visible}
      className={`group fixed bottom-5 right-5 z-40 flex items-center gap-3 transition-all duration-500 sm:bottom-7 sm:right-7 ${visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
    >
      <span className="hidden rounded-[3px] bg-navy-900 px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-[0.12em] text-white shadow-xl transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block md:translate-x-2 md:opacity-0">
        Pedir orçamento
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_16px_34px_-10px_rgba(37,211,102,0.7)] transition-transform duration-300 group-hover:scale-105">
        <span aria-hidden className="ping-soft absolute inset-0 rounded-full bg-whatsapp" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </span>
    </a>
  );
}
