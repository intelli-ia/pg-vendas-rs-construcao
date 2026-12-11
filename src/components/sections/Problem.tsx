import { AlertTriangle, Check, Lock } from "lucide-react";
import PhotoSlot from "@/components/ui/PhotoSlot";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import WaveLines from "@/components/ui/WaveLines";
import { PHOTOS } from "@/lib/config";
import type { Content } from "@/lib/content";

/** Estado de cada etapa nos cartões flutuantes (ilustram "um atraso na alvenaria trava a elétrica"). Os nomes vêm de content.problem.stages. */
const STAGE_STATES = ["ok", "late", "blocked", "blocked"] as const;

function StageDot({ state }: { state: (typeof STAGE_STATES)[number] }) {
  const map = {
    ok: { cls: "bg-navy-800 text-white", Icon: Check },
    late: { cls: "bg-[#e0583f] text-white", Icon: AlertTriangle },
    blocked: { cls: "bg-[#e9ecf2] text-navy-800/50", Icon: Lock },
  }[state];
  return (
    <span className={`flex h-8 w-8 items-center justify-center rounded-full ring-2 ring-white ${map.cls}`}>
      <map.Icon className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
    </span>
  );
}

function Bars({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 20 16" className="h-4 w-5" aria-hidden>
      <rect x="1" y="9" width="4" height="7" rx="1" fill={color} opacity="0.45" />
      <rect x="8" y="5" width="4" height="11" rx="1" fill={color} opacity="0.7" />
      <rect x="15" y="0" width="4" height="16" rx="1" fill={color} />
    </svg>
  );
}

/** Bloco 4 · Identificação / problema — no formato de "Por que nos escolher?" da referência. */
export default function Problem({ t }: { t: Content }) {
  const PROBLEM = t.problem;
  return (
    <section className="bg-deep relative isolate overflow-hidden py-24 text-white md:py-[8.5rem]">
      <WaveLines className="absolute inset-x-0 top-0 -z-10 h-[70%] w-full text-[#2a4f8a]/40" />

      <div className="shell grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <div>
          <SectionHeading title={PROBLEM.title} tone="dark" />

          {/* marcadores ligados por filete, o segundo recuado */}
          <div className="relative mt-14 md:mt-[5.5rem]">
            <span aria-hidden className="absolute left-0 top-3 hidden h-[calc(100%-1.5rem)] w-px bg-white/30 sm:block" />
            <Reveal className="relative flex gap-4 sm:pl-6">
              <span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-white sm:absolute sm:-left-[3.5px] sm:mt-0 sm:top-2" />
              <p className="max-w-[26rem] text-pretty text-[1.0625rem] leading-relaxed text-white/90">{PROBLEM.text[0]}</p>
            </Reveal>
            <Reveal delay={0.08} className="relative mt-10 flex gap-4 sm:ml-0 sm:pl-[4.5rem]">
              <span aria-hidden className="absolute left-0 top-3 hidden h-px w-10 bg-white/30 sm:block" />
              <span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-white sm:absolute sm:left-[3.25rem] sm:mt-0 sm:top-2" />
              <p className="max-w-[26rem] text-pretty text-[1.0625rem] leading-relaxed text-white/90">{PROBLEM.text[1]}</p>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="mt-12 sm:pl-[4.5rem]">
            <p className="max-w-[26rem] rounded-md border-l-2 border-gold-light bg-white/[0.04] py-4 pl-5 pr-4 font-heading text-lg font-semibold leading-snug text-white">
              {PROBLEM.closing}
            </p>
          </Reveal>
        </div>

        {/* imagem em moldura azul com cartões brancos flutuando por cima */}
        <Reveal delay={0.1} className="relative lg:pt-10">
          <div className="relative ml-auto w-full max-w-[33rem]">
            <div className="absolute inset-0 bottom-[12%] left-[10%] rounded-md bg-navy-600/70">
              <span aria-hidden className="absolute right-5 top-4 flex gap-1.5">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="h-1.5 w-1.5 rounded-full bg-white" />
                ))}
              </span>
            </div>
            <div className="relative pr-[10%] pt-[13%]">
              <PhotoSlot src={PHOTOS.problem} kind="fachada" alt={PROBLEM.photoAlt} className="aspect-[47/53] rounded-sm" />
            </div>
          </div>

          {/* cartão 1 */}
          <div className="absolute left-0 top-[38%] w-[17rem] rounded-md bg-white p-6 text-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] sm:w-[21rem] lg:-left-[1.75rem]">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-heading text-2xl font-semibold leading-none text-navy-800">{PROBLEM.cardLate.title}</p>
                <p className="mt-1.5 text-[0.9375rem] text-muted">{PROBLEM.cardLate.text}</p>
              </div>
              <Bars color="#e0583f" />
            </div>
            <div className="my-4 h-[3px] rounded-full bg-[#eef1f6]" />
            <div className="flex -space-x-1.5">
              {STAGE_STATES.map((state, i) => (
                <StageDot key={PROBLEM.stages[i]} state={state} />
              ))}
            </div>
          </div>

          {/* cartão 2 */}
          <div className="absolute -bottom-6 right-4 w-[16rem] rounded-md bg-white p-6 text-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] sm:right-[22%] sm:w-[21rem] lg:-bottom-10">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-heading text-2xl font-semibold leading-none text-navy-800">{PROBLEM.cardBlocked.title}</p>
                <p className="mt-1.5 text-[0.9375rem] text-muted">{PROBLEM.cardBlocked.text}</p>
              </div>
              <Bars color="#9aa6b8" />
            </div>
            <div className="my-4 h-[3px] rounded-full bg-[#eef1f6]" />
            <div className="flex items-center gap-2 text-sm text-muted">
              <Lock className="h-4 w-4 text-navy-800/50" aria-hidden />
              {PROBLEM.cardBlocked.note}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
