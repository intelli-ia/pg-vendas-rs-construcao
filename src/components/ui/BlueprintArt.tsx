/**
 * Desenhos técnicos em traço (planta, fachada, vista de cozinha...).
 * Ocupam o lugar das fotos enquanto as imagens reais das obras não chegam,
 * e servem de textura nas seções escuras. Traço = currentColor; destaque = dourado.
 */

export type ArtKind = "planta" | "fachada" | "loja" | "revestimento" | "cozinha" | "banho";

const GOLD = "var(--color-gold-light)";

function Dim({ x1, y1, x2, y2, label, vertical = false }: { x1: number; y1: number; x2: number; y2: number; label: string; vertical?: boolean }) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g strokeWidth={0.8} opacity={0.75}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      {vertical ? (
        <>
          <line x1={x1 - 4} y1={y1 + 4} x2={x1 + 4} y2={y1 - 4} />
          <line x1={x2 - 4} y1={y2 + 4} x2={x2 + 4} y2={y2 - 4} />
          <text x={mx - 6} y={my} fontSize={8} fill="currentColor" stroke="none" transform={`rotate(-90 ${mx - 6} ${my})`} textAnchor="middle" letterSpacing={1}>
            {label}
          </text>
        </>
      ) : (
        <>
          <line x1={x1 - 4} y1={y1 + 4} x2={x1 + 4} y2={y1 - 4} />
          <line x1={x2 - 4} y1={y2 + 4} x2={x2 + 4} y2={y2 - 4} />
          <text x={mx} y={my - 5} fontSize={8} fill="currentColor" stroke="none" textAnchor="middle" letterSpacing={1}>
            {label}
          </text>
        </>
      )}
    </g>
  );
}

function Label({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text x={x} y={y} fontSize={7.5} fill="currentColor" stroke="none" textAnchor="middle" letterSpacing={1.6} opacity={0.7}>
      {children}
    </text>
  );
}

const arts: Record<ArtKind, React.ReactNode> = {
  planta: (
    <g>
      <Dim x1={40} y1={24} x2={360} y2={24} label="8,40" />
      <Dim x1={378} y1={40} x2={378} y2={260} label="6,20" vertical />
      <rect x={40} y={40} width={320} height={220} strokeWidth={3} />
      <rect x={46} y={46} width={308} height={208} strokeWidth={0.8} opacity={0.6} />
      {/* paredes internas */}
      <path d="M200 46 V118 M200 146 V180 M46 180 H120 M148 180 H254 M282 180 H354 M290 46 V180" strokeWidth={2.2} />
      {/* portas */}
      <path d="M200 118 A28 28 0 0 1 228 146" strokeWidth={0.8} />
      <path d="M120 180 A28 28 0 0 0 148 208" strokeWidth={0.8} />
      <path d="M254 180 A28 28 0 0 1 282 208" strokeWidth={0.8} />
      {/* janelas */}
      <path d="M90 40 H150 M90 37 H150 M90 43 H150" strokeWidth={0.8} />
      <path d="M240 260 H320 M240 257 H320 M240 263 H320" strokeWidth={0.8} />
      {/* bancada e mesa */}
      <rect x={210} y={52} width={74} height={18} strokeWidth={0.8} />
      <circle cx={105} cy={115} r={22} strokeWidth={0.8} />
      <rect x={70} y={205} width={70} height={40} rx={4} strokeWidth={0.8} />
      <rect x={300} y={52} width={48} height={60} strokeWidth={1} stroke={GOLD} fill={GOLD} fillOpacity={0.14} />
      <path d="M300 52 L348 112 M348 52 L300 112" strokeWidth={0.5} stroke={GOLD} opacity={0.7} />
      <Label x={120} y={160}>SALA</Label>
      <Label x={245} y={110}>COZINHA</Label>
      <Label x={84} y={198}>QUARTO</Label>
      <Label x={322} y={140}>BANHO</Label>
      <Label x={265} y={228}>SUÍTE</Label>
    </g>
  ),
  fachada: (
    <g>
      <line x1={20} y1={252} x2={380} y2={252} strokeWidth={2.4} />
      <path d="M20 258 H380" strokeWidth={0.6} strokeDasharray="4 4" opacity={0.6} />
      <path d="M62 142 L200 66 L338 142" stroke={GOLD} strokeWidth={3} />
      <rect x={82} y={140} width={236} height={112} strokeWidth={2} />
      <rect x={180} y={188} width={40} height={64} strokeWidth={1.4} />
      <circle cx={212} cy={222} r={2} fill="currentColor" stroke="none" />
      {[104, 246].map((x) => (
        <g key={x} strokeWidth={1.2}>
          <rect x={x} y={164} width={52} height={44} />
          <line x1={x + 26} y1={164} x2={x + 26} y2={208} />
          <line x1={x} y1={186} x2={x + 52} y2={186} strokeWidth={0.6} />
          <line x1={x - 4} y1={212} x2={x + 56} y2={212} strokeWidth={1.6} />
        </g>
      ))}
      <rect x={262} y={84} width={18} height={40} strokeWidth={1.2} />
      <Dim x1={82} y1={274} x2={318} y2={274} label="11,80" />
      <Dim x1={356} y1={66} x2={356} y2={252} label="7,50" vertical />
      <g strokeWidth={0.7} opacity={0.6}>
        <path d="M30 252 V230 M24 236 L30 230 L36 236" />
        <path d="M36 140 H60" strokeDasharray="3 3" />
      </g>
      <text x={40} y={134} fontSize={7.5} fill="currentColor" stroke="none" opacity={0.7} letterSpacing={1}>
        +3,20
      </text>
    </g>
  ),
  loja: (
    <g>
      <line x1={20} y1={252} x2={380} y2={252} strokeWidth={2.4} />
      <rect x={50} y={54} width={300} height={198} strokeWidth={2} />
      <rect x={50} y={54} width={300} height={30} strokeWidth={1.4} />
      <text x={200} y={74} fontSize={11} fill={GOLD} stroke="none" textAnchor="middle" letterSpacing={6} fontWeight={700}>
        LOJA
      </text>
      {/* toldo */}
      <path d="M50 84 L62 104 H338 L350 84" strokeWidth={1.4} />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={74 + i * 23} y1={84} x2={76 + i * 23} y2={104} strokeWidth={0.6} opacity={0.6} />
      ))}
      {/* vitrine */}
      <rect x={68} y={120} width={176} height={132} strokeWidth={1.4} />
      <line x1={156} y1={120} x2={156} y2={252} strokeWidth={0.8} />
      <path d="M86 140 L120 106 M96 166 L146 116 M180 150 L222 108" strokeWidth={0.6} opacity={0.5} transform="translate(0 30)" />
      <rect x={86} y={214} width={46} height={38} strokeWidth={0.8} />
      <rect x={176} y={196} width={50} height={56} strokeWidth={0.8} />
      {/* porta */}
      <rect x={262} y={120} width={70} height={132} strokeWidth={1.4} />
      <line x1={297} y1={120} x2={297} y2={252} strokeWidth={0.8} />
      <line x1={290} y1={180} x2={290} y2={200} stroke={GOLD} strokeWidth={2} />
      <line x1={304} y1={180} x2={304} y2={200} stroke={GOLD} strokeWidth={2} />
      <Dim x1={50} y1={274} x2={350} y2={274} label="6,00" />
    </g>
  ),
  revestimento: (
    <g>
      <rect x={40} y={30} width={320} height={230} strokeWidth={1.6} />
      {Array.from({ length: 9 }).map((_, r) => (
        <g key={r}>
          <line x1={40} y1={30 + r * 25.5} x2={360} y2={30 + r * 25.5} strokeWidth={0.7} opacity={0.65} />
          {Array.from({ length: 6 }).map((_, c) => {
            const x = 40 + c * 64 + (r % 2 ? 32 : 0);
            return x > 40 && x < 360 ? <line key={c} x1={x} y1={30 + r * 25.5} x2={x} y2={55.5 + r * 25.5} strokeWidth={0.7} opacity={0.65} /> : null;
          })}
        </g>
      ))}
      <rect x={136} y={106.5} width={64} height={25.5} fill={GOLD} fillOpacity={0.28} stroke={GOLD} strokeWidth={1.2} />
      <rect x={232} y={157.5} width={64} height={25.5} fill={GOLD} fillOpacity={0.18} stroke={GOLD} strokeWidth={1.2} />
      {/* nível */}
      <rect x={70} y={210} width={170} height={14} rx={2} strokeWidth={1.4} />
      <rect x={146} y={213} width={18} height={8} rx={4} stroke={GOLD} strokeWidth={1.2} />
      <line x1={155} y1={213} x2={155} y2={221} stroke={GOLD} strokeWidth={0.8} />
      <Dim x1={40} y1={14} x2={104} y2={14} label="60" />
      <Dim x1={378} y1={30} x2={378} y2={55.5} label="25" vertical />
    </g>
  ),
  cozinha: (
    <g>
      <line x1={20} y1={252} x2={380} y2={252} strokeWidth={2.4} />
      {/* armários superiores */}
      <rect x={40} y={46} width={120} height={70} strokeWidth={1.4} />
      <rect x={240} y={46} width={120} height={70} strokeWidth={1.4} />
      <path d="M100 46 V116 M300 46 V116" strokeWidth={0.8} />
      <path d="M92 104 V112 M108 104 V112 M292 104 V112 M308 104 V112" strokeWidth={1.4} />
      {/* coifa */}
      <path d="M172 46 H228 V82 L246 112 H154 L172 82 Z" strokeWidth={1.4} />
      {/* revestimento de parede */}
      <g strokeWidth={0.5} opacity={0.55}>
        {[128, 140, 152].map((y) => (
          <line key={y} x1={40} y1={y} x2={360} y2={y} />
        ))}
      </g>
      {/* bancada */}
      <rect x={36} y={162} width={328} height={8} strokeWidth={1.6} stroke={GOLD} />
      <rect x={40} y={170} width={320} height={82} strokeWidth={1.4} />
      {[104, 168, 232, 296].map((x) => (
        <line key={x} x1={x} y1={170} x2={x} y2={252} strokeWidth={0.9} />
      ))}
      <path d="M48 200 H96 M112 200 H160 M240 200 H288 M304 200 H352" strokeWidth={0.8} opacity={0.7} />
      {/* cuba e cooktop */}
      <path d="M262 162 V156 H302 V162" strokeWidth={1.2} />
      <path d="M282 156 V140 Q282 134 290 134" strokeWidth={1.2} />
      <g strokeWidth={0.9}>
        <circle cx={184} cy={159} r={3} />
        <circle cx={216} cy={159} r={3} />
      </g>
      <rect x={176} y={180} width={48} height={60} strokeWidth={0.9} />
      <Dim x1={40} y1={274} x2={360} y2={274} label="3,20" />
    </g>
  ),
  banho: (
    <g>
      <line x1={20} y1={252} x2={380} y2={252} strokeWidth={2.4} />
      <g strokeWidth={0.5} opacity={0.5}>
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1={40} y1={40 + i * 28} x2={360} y2={40 + i * 28} />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={i} x1={40 + i * 53} y1={40} x2={40 + i * 53} y2={252} />
        ))}
      </g>
      {/* box */}
      <rect x={246} y={56} width={4} height={196} strokeWidth={1.2} />
      <path d="M268 84 L330 146 M268 120 L320 172" strokeWidth={0.6} opacity={0.6} />
      <path d="M318 56 V78 H300" strokeWidth={1.4} />
      <rect x={292} y={76} width={16} height={6} rx={2} stroke={GOLD} strokeWidth={1.2} />
      {/* espelho e bancada */}
      <rect x={70} y={62} width={120} height={76} rx={4} strokeWidth={1.6} />
      <path d="M86 120 L120 86 M100 128 L144 84" strokeWidth={0.6} opacity={0.5} />
      <rect x={58} y={170} width={144} height={8} strokeWidth={1.6} stroke={GOLD} />
      <rect x={66} y={178} width={128} height={44} strokeWidth={1.4} />
      <line x1={130} y1={178} x2={130} y2={222} strokeWidth={0.9} />
      <path d="M118 170 V160 Q118 154 126 154 H134" strokeWidth={1.2} />
      <Dim x1={40} y1={274} x2={360} y2={274} label="2,80" />
    </g>
  ),
};

export default function BlueprintArt({
  kind,
  className = "",
  animate = false,
  mono = false,
}: {
  kind: ArtKind;
  className?: string;
  animate?: boolean;
  /** true = destaques dourados no mesmo tom do traço (para fundos decorativos) */
  mono?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 400 290"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${animate ? "draw" : ""} ${className}`}
      aria-hidden
      style={{ fontFamily: "var(--font-heading)", ...(mono ? ({ "--color-gold-light": "currentColor" } as React.CSSProperties) : {}) }}
    >
      {arts[kind]}
    </svg>
  );
}

/** Fachada técnica grande de dois prédios (o motivo da logo), para fundos escuros. */
export function TowerElevation({ className = "" }: { className?: string }) {
  const floors = 11;
  return (
    <svg viewBox="0 0 560 720" fill="none" stroke="currentColor" strokeLinecap="round" className={className} aria-hidden style={{ fontFamily: "var(--font-heading)" }}>
      {/* torre alta */}
      <g strokeWidth={1.4}>
        <path d="M120 680 V96 L230 40 V680" />
        <path d="M240 680 V40 L330 96 V680" />
        {Array.from({ length: floors }).map((_, i) => {
          const y = 140 + i * 50;
          return <path key={i} d={`M240 ${y} L330 ${y + 34}`} strokeWidth={1} opacity={0.8} />;
        })}
        {/* torre baixa */}
        <path d="M350 680 V270 L410 232 V680" />
        <path d="M420 680 V232 L470 266 V680" />
        {Array.from({ length: 7 }).map((_, i) => {
          const y = 300 + i * 52;
          return <path key={i} d={`M420 ${y} L470 ${y + 24}`} strokeWidth={1} opacity={0.8} />;
        })}
      </g>
      {/* telhado dourado da marca */}
      <path d="M40 700 Q300 610 440 520 Q500 600 560 680" strokeWidth={3} />
      {/* cotas e níveis */}
      <g strokeWidth={0.8} opacity={0.7}>
        <line x1={70} y1={40} x2={70} y2={680} />
        {Array.from({ length: 6 }).map((_, i) => {
          const y = 680 - i * 120;
          return (
            <g key={i}>
              <line x1={62} y1={y} x2={78} y2={y} />
              <text x={56} y={y + 3} fontSize={10} textAnchor="end" fill="currentColor" stroke="none" letterSpacing={1}>
                {`+${(i * 3.6).toFixed(2).replace(".", ",")}`}
              </text>
            </g>
          );
        })}
        <line x1={120} y1={20} x2={330} y2={20} />
        <line x1={116} y1={24} x2={124} y2={16} />
        <line x1={326} y1={24} x2={334} y2={16} />
        <text x={225} y={14} fontSize={10} textAnchor="middle" fill="currentColor" stroke="none" letterSpacing={2}>
          18,40
        </text>
      </g>
      <line x1={20} y1={680} x2={540} y2={680} strokeWidth={2} />
    </svg>
  );
}
