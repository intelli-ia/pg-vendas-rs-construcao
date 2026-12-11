import PhotoSlot from "@/components/ui/PhotoSlot";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ArtKind } from "@/components/ui/BlueprintArt";
import { SERVICE_PHOTOS } from "@/lib/config";
import type { Content } from "@/lib/content";

const arts: ArtKind[] = ["planta", "revestimento", "loja", "fachada"];

/** "Reformas residenciais" → REFORMAS (negrito) + RESIDENCIAIS (fino), como "ASSESSORIA e CONSULTORIA" */
function CardTitle({ text }: { text: string }) {
  const [first, ...rest] = text.split(" ");
  return (
    <>
      <strong className="font-bold">{first}</strong> <span className="font-light">{rest.join(" ")}</span>
    </>
  );
}

/** Bloco 3 · Serviços — no formato de "A excelência da Datto": filetes, título grande e cartões com foto. */
export default function Services({ t }: { t: Content }) {
  const SERVICES = t.services;
  return (
    <section id="servicos" className="bg-white py-20 md:py-28">
      <div className="shell">
        <div className="h-px bg-line" />
        <div className="py-16 md:py-[6.5rem]">
          <SectionHeading title={SERVICES.title} size="display" />
        </div>
        <div className="h-px bg-line" />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {SERVICES.items.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07} className="h-full">
              <article className="group flex h-full flex-col rounded-lg border border-line bg-gray p-6">
                <div className="chamfer-br relative aspect-[340/310] overflow-hidden rounded-lg [--cut:3.75rem]">
                  <PhotoSlot src={SERVICE_PHOTOS[i]} kind={arts[i]} alt={s.title} className="absolute inset-0" sizes="(min-width: 1024px) 25vw, 50vw" />
                </div>
                <h3 className="mt-9 text-balance text-center font-heading text-[1.75rem] uppercase leading-[1.15] text-navy-800 xl:text-[2rem]">
                  <CardTitle text={s.title} />
                </h3>
                <p className="mt-4 text-center text-base leading-[1.4] text-muted">{s.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
