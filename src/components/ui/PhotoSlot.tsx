import Image from "next/image";
import BlueprintArt, { type ArtKind } from "@/components/ui/BlueprintArt";

/**
 * Espaço de foto. Com `src`, mostra a foto real; sem ela, um painel de prancheta
 * com o desenho técnico correspondente, na identidade da marca.
 */
export default function PhotoSlot({
  src,
  alt,
  kind,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  className = "",
  priority = false,
}: {
  src?: string;
  alt: string;
  kind: ArtKind;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  // posicionamento vem de quem usa (ex.: "absolute inset-0"); sem isso, relativo
  const pos = /\b(absolute|fixed)\b/.test(className) ? "" : "relative";
  if (src) {
    return (
      <div className={`${pos} overflow-hidden bg-navy-850 ${className}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
      </div>
    );
  }
  return (
    <div role="img" aria-label={alt} className={`${pos} overflow-hidden bg-navy-850 ${className}`}>
      <div aria-hidden className="blueprint absolute inset-0" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(80%_70%_at_30%_20%,rgba(42,82,135,0.55),transparent_70%)]" />
      <div className="absolute inset-0 flex items-center justify-center p-[9%]">
        <BlueprintArt kind={kind} className="h-full w-full text-white/55 transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
      </div>
    </div>
  );
}
