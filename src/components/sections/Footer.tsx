import { MapPin } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Icons";
import Logo from "@/components/ui/Logo";
import WaveLines from "@/components/ui/WaveLines";
import { INSTAGRAM_URL, LEGAL_INFO, PRIVACY_URL, WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/config";
import type { Content } from "@/lib/content";

/** Rodapé em quatro colunas sobre fundo escuro com linhas, como na referência. Itens vazios em config não aparecem. */
export default function Footer({ t }: { t: Content }) {
  const { about: ABOUT, brand: BRAND, nav: NAV, services: SERVICES, ui } = t;
  const f = ui.footer;
  const contacts = [
    { label: f.whatsapp, detail: WHATSAPP_DISPLAY, href: whatsappUrl(t.whatsappMessage), Icon: WhatsAppIcon },
    ...(INSTAGRAM_URL ? [{ label: f.instagram, detail: "", href: INSTAGRAM_URL, Icon: InstagramIcon }] : []),
  ];
  const col = "font-heading text-2xl font-semibold text-white";
  const link = "text-[0.9375rem] leading-snug text-white/75 transition-colors hover:text-white";
  return (
    <footer className="relative isolate overflow-hidden bg-[#070a17] pt-20 text-white md:pt-[8.5rem]">
      <WaveLines className="absolute -left-1/4 bottom-0 -z-10 h-full w-[150%] text-[#24345e]/50" count={40} />
      <div className="shell">
        <div className="grid gap-12 pb-16 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.75fr_0.85fr_1fr] lg:gap-10 lg:pb-[6.5rem]">
          <div>
            <Logo brand={BRAND} line={t.logoLine} tone="light" />
            <p className="mt-9 max-w-[20rem] text-[0.9375rem] leading-snug text-white/90">{ABOUT.text[1]}</p>
            <ul className="mt-7 flex flex-wrap gap-6">
              {contacts.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-[0.9375rem] text-white transition-colors hover:text-gold-soft">
                    <Icon className="h-5 w-5 text-gold-light" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label={f.institutional}>
            <p className={col}>{f.institutional}</p>
            <ul className="mt-8 space-y-5">
              {NAV.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={link}>
                    {l.label}
                  </a>
                </li>
              ))}
              {PRIVACY_URL && (
                <li>
                  <a href={PRIVACY_URL} className={link}>
                    {f.privacy}
                  </a>
                </li>
              )}
            </ul>
          </nav>

          <div>
            <p className={col}>{f.services}</p>
            <ul className="mt-8 space-y-5">
              {SERVICES.items.map((s) => (
                <li key={s.title}>
                  <a href="#servicos" className={link}>
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={col}>{f.contact}</p>
            <ul className="mt-8 space-y-5">
              {contacts.map(({ label, detail, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-3 ${link}`}>
                    <Icon className="h-5 w-5 shrink-0 text-gold-light" />
                    {detail ? `${label} · ${detail}` : label}
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-3 text-[0.9375rem] leading-snug text-white/75">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" aria-hidden />
                {LEGAL_INFO || ui.country}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-7 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {BRAND}. {f.rights}
          </p>
          <p>{t.tagline.join(" · ")}</p>
        </div>
      </div>
    </footer>
  );
}
