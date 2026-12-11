"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import CTAButton from "@/components/ui/CTAButton";
import { useContent } from "@/components/ui/ContentProvider";
import Logo from "@/components/ui/Logo";

/**
 * Navegação da referência: transparente sobre a foto do topo (logo, links ao centro,
 * botão contornado à direita). Ao rolar, ganha fundo azul-marinho.
 */
export default function Header() {
  const { brand, logoLine, nav: NAV, ui } = useContent();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        solid ? "bg-navy-900/95 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.7)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className={`shell flex items-center justify-between gap-6 transition-[height] duration-500 ${scrolled ? "h-[4.5rem]" : "h-[5.25rem] lg:h-[7.75rem]"}`}>
        <a href="#topo" aria-label={`${brand} — ${ui.home}`} onClick={() => setOpen(false)}>
          <Logo brand={brand} line={logoLine} tone="light" />
        </a>

        <nav aria-label={ui.navMain} className="hidden lg:block">
          <ul className="flex items-center gap-12">
            {NAV.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative font-heading text-base font-semibold uppercase text-white transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-gold-light after:transition-all after:duration-300 hover:text-gold-soft hover:after:w-full"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <CTAButton label={NAV.cta} size="sm" whatsapp />
          </span>
          <button
            type="button"
            aria-label={open ? ui.closeMenu : ui.openMenu}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-md border border-white/40 text-white transition-colors hover:border-gold-light lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* menu do celular: sobreposto, para não deslocar a página */}
      <div
        id="menu-mobile"
        inert={!open}
        className={`absolute inset-x-0 top-full grid overflow-hidden bg-navy-900/[0.98] shadow-[0_30px_50px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="min-h-0">
          <nav aria-label={ui.navMenu} className="shell border-t border-white/10 pb-7 pt-3">
            <ul>
              {NAV.links.map((l) => (
                <li key={l.href} className="border-b border-white/10">
                  <a href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-4 font-heading text-lg font-semibold uppercase text-white">
                    {l.label}
                    <span aria-hidden className="text-gold-light">›</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <CTAButton label={NAV.cta} full whatsapp />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
