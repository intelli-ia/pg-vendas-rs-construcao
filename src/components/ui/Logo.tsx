import Image from "next/image";
import { BRAND } from "@/lib/content";
import simbolo from "../../../public/marca/simbolo.png";
import simboloLight from "../../../public/marca/simbolo-light.png";
import logo from "../../../public/marca/logo.png";
import logoLight from "../../../public/marca/logo-light.png";

/** Símbolo da logo + nome, no arranjo "Datto engenharia" da referência: nome forte + complemento leve. */
export default function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Image src={light ? simboloLight : simbolo} alt="" className="h-9 w-auto sm:h-11" priority />
      <span className={`flex items-baseline gap-2 font-heading leading-none ${light ? "text-white" : "text-navy-800"}`}>
        <span className="text-[1.625rem] font-semibold tracking-tight sm:text-[1.875rem]">
          R<span className="text-gold-light">&amp;</span>S
        </span>
        <span className={`text-[0.9375rem] font-light tracking-[0.08em] sm:text-[1.0625rem] ${light ? "text-white/85" : "text-navy-800/80"}`}>gestão e obra</span>
      </span>
      <span className="sr-only">{BRAND}</span>
    </span>
  );
}

/** Logo completa, como o cliente enviou. */
export function FullLogo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  return <Image src={tone === "light" ? logoLight : logo} alt={`Logo ${BRAND}`} className={className} />;
}
