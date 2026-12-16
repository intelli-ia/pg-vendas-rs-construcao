import Link from "next/link";
import type { Locale } from "@/lib/content";

/** Bandeiras em SVG: o Windows não desenha os emojis de bandeira. */
function FlagPY() {
  return (
    <svg viewBox="0 0 20 20" className="h-full w-full" aria-hidden>
      <path fill="#d52b1e" d="M0 0h20v6.67H0z" />
      <path fill="#fff" d="M0 6.67h20v6.66H0z" />
      <path fill="#0038a8" d="M0 13.33h20V20H0z" />
      <circle cx="10" cy="10" r="2.4" fill="none" stroke="#3a7d44" strokeWidth="0.9" />
      <circle cx="10" cy="10" r="0.8" fill="#ffd100" />
    </svg>
  );
}

function FlagBR() {
  return (
    <svg viewBox="0 0 20 20" className="h-full w-full" aria-hidden>
      <path fill="#009739" d="M0 0h20v20H0z" />
      <path fill="#fedd00" d="M10 3.2 18.4 10 10 16.8 1.6 10z" />
      <circle cx="10" cy="10" r="3.5" fill="#012169" />
      <path fill="none" stroke="#fff" strokeWidth="0.7" d="M6.7 9.2c2.400-.5 4.800.2 6.600 1.700" />
    </svg>
  );
}

const OPTIONS = [
  { locale: "es", href: "/", code: "ES", name: "Español (Paraguay)", lang: "es-PY", Flag: FlagPY },
  { locale: "pt", href: "/br", code: "PT", name: "Português (Brasil)", lang: "pt-BR", Flag: FlagBR },
] as const;

/** Chave de idioma do topo: a versão atual fica destacada; a outra é um link para a sua rota. */
export default function LanguageSwitch({ locale }: { locale: Locale }) {
  return (
    <nav aria-label={locale === "es" ? "Idioma" : "Idioma do site"} className="inline-flex shrink-0 gap-1 rounded-full border border-white/20 bg-navy-950/40 p-1 backdrop-blur-md">
      {OPTIONS.map(({ locale: option, href, code, name, lang, Flag }) => {
        const active = option === locale;
        return (
          <Link
            key={option}
            href={href}
            hrefLang={lang}
            title={name}
            aria-label={name}
            aria-current={active ? "page" : undefined}
            className={`flex h-9 items-center gap-2 rounded-full pl-1.5 pr-3.5 font-heading text-xs font-semibold tracking-[0.14em] transition-colors ${
              active ? "bg-white/15 text-white ring-1 ring-inset ring-gold-light/70" : "text-white/60 hover:bg-white/10 hover:text-white"
            }`}
          >
            <span className={`h-6 w-6 overflow-hidden rounded-full ring-1 ring-white/30 transition-opacity ${active ? "" : "opacity-70"}`}>
              <Flag />
            </span>
            {code}
          </Link>
        );
      })}
    </nav>
  );
}
