"use client";

import { useEffect, useState } from "react";
import { useContent, useWhatsappUrl } from "@/components/ui/ContentProvider";
import { WhatsAppIcon } from "@/components/ui/Icons";

/**
 * Botão "perseguidor": acompanha a rolagem no canto da tela e abre o WhatsApp com a mensagem pronta.
 * Entra depois da primeira dobra (o topo já tem o próprio botão) e sai quando o CTA final está na tela,
 * para não competir com ele — mesmo comportamento da barra fixa dos outros projetos.
 */
export default function FloatingWhatsApp() {
  const { nav, ui } = useContent();
  const href = useWhatsappUrl();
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
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ui.whatsappAria}
      inert={!visible}
      className={`group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 flex items-center gap-2.5 transition-all duration-500 sm:right-7 sm:gap-3 md:bottom-7 ${visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
    >
      <span className="rounded-[3px] bg-navy-900 px-3.5 py-2.5 font-heading text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-white shadow-xl transition-colors duration-300 group-hover:bg-navy-700 sm:px-4 sm:text-xs">
        {nav.cta}
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_16px_34px_-10px_rgba(37,211,102,0.7)] transition-transform duration-300 group-hover:scale-105">
        <span aria-hidden className="ping-soft absolute inset-0 rounded-full bg-whatsapp" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </span>
    </a>
  );
}
