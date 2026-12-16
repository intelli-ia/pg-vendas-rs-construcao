import Image from "next/image";
import CTAButton from "@/components/ui/CTAButton";
import FacadeDrawing from "@/components/ui/FacadeDrawing";
import LanguageSwitch from "@/components/ui/LanguageSwitch";
import { PHOTOS } from "@/lib/config";
import type { Content } from "@/lib/content";

/**
 * Bloco 1 · Abertura — composição do topo da referência: imagem em tela cheia,
 * filete vertical com ponto, título grande fino/negrito, botão à esquerda e
 * texto à direita, apoiado em um filete horizontal que corre até a borda.
 */
export default function Hero({ t }: { t: Content }) {
  const { hero: HERO, tagline: TAGLINE } = t;
  return (
    <section id="topo" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-900 text-white">
      {/* fundo */}
      {PHOTOS.hero ? (
        <>
          <Image src={PHOTOS.hero} alt="" fill priority sizes="100vw" className="slow-zoom -z-20 object-cover grayscale-[35%]" />
          {/* tingimento azul da marca, para a foto conversar com a paleta */}
          <div aria-hidden className="absolute inset-0 -z-20 bg-navy-800/55 mix-blend-multiply" />
          <div aria-hidden className="absolute inset-0 -z-20 bg-navy-950/25" />
        </>
      ) : (
        <div aria-hidden className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#3d64a0_0%,#24497e_35%,#123063_68%,#081d3d_100%)]">
          <div className="blueprint absolute inset-0 opacity-60" />
          <FacadeDrawing className="slow-zoom absolute inset-0 h-full w-full text-white/[0.32]" />
        </div>
      )}
      {/* escurecimento para leitura, como na foto da referência */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,10,24,0.82)_0%,rgba(2,10,24,0.45)_55%,rgba(2,10,24,0.15)_100%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-navy-950/80 to-transparent" />

      <div className="shell relative flex flex-1 flex-col justify-end pb-8 pt-24 sm:pb-14 sm:pt-[6.5rem] lg:pb-[clamp(2.5rem,7svh,6rem)] lg:pt-[9.5rem]">
        <div className="relative lg:pl-7">
          {/* filete vertical com ponto, descendo do topo até a altura do título */}
          <div aria-hidden className="absolute bottom-[calc(100%-4.6rem)] left-0 hidden h-[40rem] w-px bg-gradient-to-b from-white/0 via-white/40 to-white/50 lg:block">
            <span className="absolute -bottom-1 left-1/2 h-[9px] w-[9px] -translate-x-1/2 rounded-full bg-white/85" />
          </div>
          {/* idioma: no celular fica acima da assinatura; no desktop, na ponta direita */}
          <div className="rise mb-4 flex flex-col-reverse items-start gap-4 [animation-delay:60ms] sm:flex-row sm:items-center sm:justify-between lg:mb-5">
            <p className="font-heading text-[0.8125rem] font-semibold uppercase tracking-[0.2em] text-gold-soft sm:text-sm">{TAGLINE.join(" · ")}</p>
            <LanguageSwitch locale={t.locale} />
          </div>
          <h1 className="rise type-hero max-w-[54rem] font-heading uppercase [animation-delay:120ms] lg:[font-size:min(3.75rem,max(2.5rem,7.4svh))]">
            <span className="font-light">{HERO.title.lead} </span>
            <strong className="font-semibold">{HERO.title.highlight}</strong>
          </h1>

          <div className="mt-7 grid gap-5 min-[380px]:mt-8 min-[380px]:gap-6 sm:gap-8 lg:mt-[clamp(2rem,5svh,3.75rem)] lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-16">
            <div className="rise order-last flex flex-col gap-4 [animation-delay:280ms] lg:order-first lg:pt-[1.875rem]">
              <CTAButton label={HERO.cta} size="lg" whatsapp className="w-full sm:w-auto sm:self-start" />
              <p className="max-w-md text-sm leading-relaxed text-white/70">{HERO.note}</p>
            </div>

            {/* filete horizontal com ponto + texto */}
            <div className="rise relative [animation-delay:200ms] lg:-mr-[max(2.5rem,calc((100vw-80rem)/2))]">
              <div aria-hidden className="relative mb-6 hidden h-px bg-white/35 lg:block">
                <span className="absolute -top-1 left-0 h-[9px] w-[9px] rounded-full bg-white/85" />
              </div>
              <p className="max-w-[30rem] text-pretty font-heading text-[1.0625rem] font-semibold leading-snug text-white min-[380px]:text-lg sm:text-xl">{HERO.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
