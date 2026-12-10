import Reveal from "@/components/ui/Reveal";

type Props = {
  title: { lead: string; highlight: string };
  tone?: "light" | "dark";
  /** "lead-first" = fino + destaque (padrão); "highlight-first" = destaque + fino, como "A EXCELÊNCIA da Datto" */
  order?: "lead-first" | "highlight-first";
  size?: "section" | "display";
  align?: "left" | "center";
  className?: string;
};

/**
 * Título no padrão da referência: caixa alta, parte em Cairo fina (300) e parte em negrito (700)
 * na cor de destaque. Em fundo escuro o destaque fica branco, como em "POR QUE / NOS ESCOLHER?".
 */
export default function SectionHeading({ title, tone = "light", order = "lead-first", size = "section", align = "left", className = "" }: Props) {
  const dark = tone === "dark";
  const lead = <span className="font-light">{title.lead}</span>;
  const strong = <strong className={`font-bold ${dark ? "text-white" : "text-gold"}`}>{title.highlight}</strong>;
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : ""} ${className}`}>
      <h2 className={`${size === "display" ? "type-display" : "type-section"} font-heading uppercase ${dark ? "text-white" : "text-ink"}`}>
        {order === "lead-first" ? (
          <>
            {lead} {strong}
          </>
        ) : (
          <>
            {strong} {lead}
          </>
        )}
      </h2>
    </Reveal>
  );
}