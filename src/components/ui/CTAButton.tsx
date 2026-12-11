"use client";

import { ChevronRight } from "lucide-react";
import { useWhatsappUrl } from "@/components/ui/ContentProvider";
import { WhatsAppIcon } from "@/components/ui/Icons";

type Props = {
  label: string;
  href?: string;
  variant?: "gold" | "outline" | "navy";
  size?: "sm" | "default" | "lg";
  whatsapp?: boolean;
  full?: boolean;
  className?: string;
};

/** medidas do botão da referência: 16px, negrito, caixa alta, raio 6px, 14px × 80px */
const sizes = {
  sm: "h-[2.375rem] gap-2 px-[1.375rem] text-[0.9375rem]",
  default: "h-12 gap-2.5 px-8 text-[0.9375rem] sm:text-base",
  lg: "h-[3.25rem] gap-2.5 px-8 text-[0.9375rem] sm:h-14 sm:px-14 sm:text-base",
};

const variants = {
  // texto azul-marinho sobre dourado (branco não atinge contraste AA)
  gold: "bg-gold-light font-bold uppercase text-navy-950 hover:bg-gold-soft shadow-[0_14px_30px_-14px_rgba(186,138,28,0.9)]",
  outline: "border border-white/90 font-normal text-white hover:bg-white hover:text-navy-900",
  navy: "bg-navy-800 font-bold uppercase text-white hover:bg-navy-700 shadow-[0_14px_30px_-14px_rgba(2,18,42,0.8)]",
};

/** Botão retangular da referência. Todos levam ao WhatsApp com a mensagem pré-preenchida. */
export default function CTAButton({
  label,
  href,
  variant = "gold",
  size = "default",
  whatsapp = false,
  full = false,
  className = "",
}: Props) {
  const whatsappHref = useWhatsappUrl();
  const url = href ?? whatsappHref;
  const external = /^https?:/.test(url);
  return (
    <a
      href={url}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center justify-center rounded-md font-heading leading-none transition-all duration-300 ${variants[variant]} ${sizes[size]} ${full ? "w-full" : ""} ${className}`}
    >
      {whatsapp && <WhatsAppIcon className="h-[1.2em] w-[1.2em] shrink-0" />}
      <span className="pt-px text-center">{label}</span>
      <ChevronRight className="h-[1.1em] w-[1.1em] shrink-0 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.5} aria-hidden />
    </a>
  );
}
