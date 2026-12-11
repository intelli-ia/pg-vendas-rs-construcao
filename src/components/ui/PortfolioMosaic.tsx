import PhotoSlot from "@/components/ui/PhotoSlot";
import Reveal from "@/components/ui/Reveal";
import { OBRAS } from "@/lib/config";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Obras entregues em mosaico: uma foto grande e as demais em tamanhos variados.
 * No computador a legenda sobe ao passar o mouse; no celular (sem hover) fica sempre visível.
 * O texto alternativo de cada foto já traz título e tipo da obra para leitores de tela.
 *
 * Grade de 4 colunas no desktop:
 *   [ 0 0 | 1 1 ]
 *   [ 0 0 | 2 3 ]
 *   [ 4 4 | 5 5 ]
 */
const LAYOUT = [
  "col-span-2 aspect-[4/3] md:aspect-auto md:col-span-2 md:row-span-2",
  "col-span-2 aspect-[16/9] md:aspect-auto md:col-span-2",
  "aspect-square md:aspect-auto",
  "aspect-square md:aspect-auto",
  "col-span-2 aspect-[16/9] md:aspect-auto md:col-span-2",
  "col-span-2 aspect-[16/9] md:aspect-auto md:col-span-2",
];

export default function PortfolioMosaic({ obras }: { obras: { title: string; tag: string }[] }) {
  return (
    <div className="relative isolate">
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-[repeat(3,minmax(0,15.5rem))] md:gap-4 xl:grid-rows-[repeat(3,minmax(0,17.5rem))]">
        {OBRAS.map((photo, i) => {
          const o = { ...photo, ...obras[i] };
          const big = i === 0;
          return (
            <li key={o.title} className={`${LAYOUT[i]} relative`}>
              <Reveal delay={i * 0.06} className="h-full">
              <div
                className={`group relative h-full overflow-hidden bg-navy-850 ${
                  big ? "chamfer-bl rounded-xl [--cut:3.5rem] md:[--cut:6.5rem]" : "rounded-xl"
                }`}
              >
                <PhotoSlot
                  src={o.src}
                  alt={`${o.tag}: ${o.title}`}
                  kind={o.kind}
                  className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  sizes={big ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                  priority={big}
                />
                {/* escurecimento: leve no celular, mais forte quando a legenda aparece no desktop */}
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent transition-opacity duration-500 [@media(hover:hover)]:opacity-40 [@media(hover:hover)]:group-hover:opacity-100"
                />

                <div
                  className={`absolute inset-x-0 bottom-0 p-4 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:p-6 [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 ${
                    big ? "pl-14 md:pl-28" : ""
                  }`}
                >
                  <p className="font-heading text-xs font-bold text-gold-soft md:text-sm">
                    {pad(i + 1)} <span className="font-normal text-white/60">- {pad(OBRAS.length)}</span>
                  </p>
                  <p className={`mt-1 font-heading font-light uppercase leading-none text-white ${big ? "text-2xl md:text-[2.5rem]" : i === 2 || i === 3 ? "text-[0.9375rem] md:text-2xl" : "text-lg md:text-2xl"}`}>
                    {o.title} <strong className="font-bold">· {o.tag}</strong>
                  </p>
                </div>

                {/* número fixo no canto enquanto a legenda está escondida (só em telas com mouse) */}
                <span className="absolute right-3 top-3 rounded-md bg-navy-950/55 px-2 py-1 font-heading text-xs font-bold text-white backdrop-blur-sm transition-opacity duration-300 md:right-4 md:top-4 [@media(hover:hover)]:group-hover:opacity-0 [@media(hover:none)]:hidden">
                  {pad(i + 1)}
                </span>
              </div>
              </Reveal>
            </li>
          );
        })}
      </ul>

      {/* quadrado dourado da moldura, preso ao canto do mosaico */}
      <span aria-hidden className="pointer-events-none absolute -bottom-5 -right-3 -z-10 h-16 w-16 bg-gold md:-bottom-[1.625rem] md:-right-[2.6rem] md:h-[8.125rem] md:w-[8.125rem]" />
    </div>
  );
}
