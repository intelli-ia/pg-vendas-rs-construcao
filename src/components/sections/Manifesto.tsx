import Image from "next/image";
import FacadeDrawing from "@/components/ui/FacadeDrawing";
import Reveal from "@/components/ui/Reveal";
import { PHOTOS } from "@/lib/config";
import type { Content } from "@/lib/content";

/**
 * Bloco 7 · Manifesto — faixa de largura total no formato do destaque de projeto da referência:
 * rótulo pequeno e título à esquerda, texto à direita, sobre imagem escurecida.
 */
export default function Manifesto({ t }: { t: Content }) {
  const MANIFESTO = t.manifesto;
  return (
    <section className="relative isolate overflow-hidden bg-[#5f6669] text-white">
      {PHOTOS.manifesto ? (
        <Image src={PHOTOS.manifesto} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      ) : (
        <div aria-hidden className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#59626a_0%,#3f4a55_45%,#26313d_100%)]">
          <div className="blueprint absolute inset-0 opacity-50" />
          <FacadeDrawing className="absolute inset-0 h-full w-full text-white/[0.2]" />
        </div>
      )}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(2,10,24,0.78)_0%,rgba(2,10,24,0.45)_50%,rgba(2,10,24,0.6)_100%)]" />

      <div className="shell flex min-h-[40rem] flex-col justify-between gap-16 py-16 md:min-h-[46rem] md:py-[4.25rem]">
        <div className="grid gap-8 lg:grid-cols-[1fr_25rem] lg:gap-16">
          <Reveal>
            <p className="font-heading text-[0.9375rem] font-bold text-white">{MANIFESTO.eyebrow}</p>
            <h2 className="type-section mt-5 max-w-[36rem] font-heading uppercase">
              <span className="font-light">{MANIFESTO.title.lead} </span>
              <span className="font-light">{MANIFESTO.title.highlight}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-pretty font-heading text-lg font-semibold leading-snug text-white lg:pt-6">{MANIFESTO.text}</p>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <div className="flex items-center gap-4">
            <span className="h-[9px] w-[9px] rounded-full bg-white/85" />
            <span className="h-px flex-1 bg-white/35" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
