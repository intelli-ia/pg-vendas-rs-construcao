import Image from "next/image";
import simbolo from "../../../public/marca/simbolo.png";
import simboloLight from "../../../public/marca/simbolo-light.png";

/**
 * Símbolo da logo + nome, no arranjo "Datto engenharia" da referência: nome forte + complemento leve.
 * `brand` e `line` vêm do idioma da página (content.brand / content.logoLine).
 */
export default function Logo({ brand, line, tone = "dark", className = "" }: { brand: string; line: string; tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Image src={light ? simboloLight : simbolo} alt="" className="h-9 w-auto sm:h-11" priority />
      <span className={`flex items-baseline gap-2 font-heading leading-none ${light ? "text-white" : "text-navy-800"}`}>
        <span className="text-[1.625rem] font-semibold tracking-tight sm:text-[1.875rem]">
          R<span className="text-gold-light">&amp;</span>S
        </span>
        <span className={`text-[0.9375rem] font-light tracking-[0.08em] sm:text-[1.0625rem] ${light ? "text-white/85" : "text-navy-800/80"}`}>{line.toLowerCase()}</span>
      </span>
      <span className="sr-only">{brand}</span>
    </span>
  );
}

/**
 * Logo completa: símbolo + "R&S" + segunda linha ("GESTÃO E OBRAS" / "GESTIÓN Y OBRAS").
 * O arquivo enviado pelo cliente diz "Construções e Reformas" dentro da imagem, então a logo é montada
 * em SVG: o símbolo original e o texto como texto de verdade, que muda com o idioma.
 */
export function FullLogo({ line, tone = "dark", className = "" }: { line: string; tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  const text = light ? "#ffffff" : "#022648";
  const gold = "#ba8a1c";
  const symbol = light ? simboloLight : simbolo;
  return (
    <svg viewBox="0 0 725 535" role="img" aria-label={`R&S ${line}`} className={className} style={{ fontFamily: "var(--font-logo), Georgia, serif" }}>
      <image href={symbol.src} x="15" y="5" width="694" height="454" />
      <text x="458" y="445" textAnchor="middle" fontSize="88" fontWeight="700" fill={text}>
        R<tspan fill={gold}>&amp;</tspan>S
      </text>
      <text x="6" y="516" fontSize="60" fontWeight="700" fill={text} textLength="713" lengthAdjust="spacing">
        {line.toUpperCase()}
      </text>
    </svg>
  );
}
